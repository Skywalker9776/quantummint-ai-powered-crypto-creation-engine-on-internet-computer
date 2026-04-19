import OrderedMap "mo:base/OrderedMap";
import Iter "mo:base/Iter";
import Text "mo:base/Text";
import Nat "mo:base/Nat";
import Array "mo:base/Array";
import Principal "mo:base/Principal";
import Debug "mo:base/Debug";
import Stripe "stripe/stripe";
import OutCall "http-outcalls/outcall";
import Blob "mo:base/Blob";
import Time "mo:base/Time";
import Int "mo:base/Int";
import Nat8 "mo:base/Nat8";
import AccessControl "authorization/access-control";
import Migration "migration";

(with migration = Migration.run)
actor QuantumMint {
  // Initialize Access Control
  let accessControlState = AccessControl.initState();

  // Access Control Functions
  public shared ({ caller }) func initializeAccessControl() : async () {
    AccessControl.initialize(accessControlState, caller);
  };

  public query ({ caller }) func getCallerUserRole() : async AccessControl.UserRole {
    AccessControl.getUserRole(accessControlState, caller);
  };

  public shared ({ caller }) func assignCallerUserRole(user : Principal, role : AccessControl.UserRole) : async () {
    AccessControl.assignRole(accessControlState, caller, user, role);
  };

  public query ({ caller }) func isCallerAdmin() : async Bool {
    AccessControl.isAdmin(accessControlState, caller);
  };

  // User Profile Types
  public type UserProfile = {
    name : Text;
    referralCount : Nat;
    rewardHistory : [Text];
    referralLink : Text;
    icpWalletAddress : Text;
    balance : Nat;
    isPremium : Bool;
    isPublic : Bool;
  };

  transient let principalMap = OrderedMap.Make<Principal>(Principal.compare);
  var userProfiles = principalMap.empty<UserProfile>();

  transient let textMap = OrderedMap.Make<Text>(Text.compare);

  // User Profile Management Functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Debug.trap("Unauthorized: Only users can access profiles");
    };
    principalMap.get(userProfiles, caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    // Public profiles can be viewed by anyone (including guests)
    // Private profiles can only be viewed by owner or admin
    let targetProfile = principalMap.get(userProfiles, user);
    switch (targetProfile) {
      case (null) { null };
      case (?profile) {
        // Allow access if: caller is owner, caller is admin, or profile is public
        if (caller == user or AccessControl.isAdmin(accessControlState, caller) or profile.isPublic) {
          ?profile;
        } else {
          Debug.trap("Unauthorized: Can only view your own profile or public profiles");
        };
      };
    };
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Debug.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles := principalMap.put(userProfiles, caller, profile);
  };

  // Project Data Types
  public type Whitepaper = {
    id : Text;
    projectName : Text;
    tokenSymbol : Text;
    purpose : Text;
    utility : Text;
    roadmap : Text;
    teamDetails : Text;
    content : Text;
    owner : Text;
    isPremium : Bool;
  };

  public type Tokenomics = {
    id : Text;
    projectName : Text;
    totalSupply : Nat;
    decimals : Nat;
    burnPercentage : Nat;
    distribution : Text;
    owner : Text;
  };

  public type Roadmap = {
    id : Text;
    projectName : Text;
    phases : [Text];
    timeline : Text;
    milestones : Text;
    owner : Text;
  };

  public type MemeCoin = {
    id : Text;
    theme : Text;
    style : Text;
    suggestedName : Text;
    logoSvg : Text;
    owner : Text;
  };

  public type WhitepaperValidation = {
    id : Text;
    projectName : Text;
    whitepaperContent : Text;
    riskScore : Nat;
    suggestions : Text;
    rewrittenSections : Text;
    reportPdf : Text;
    owner : Text;
    isPremium : Bool;
  };

  public type TokenIdea = {
    id : Text;
    concept : Text;
    tokenName : Text;
    logoSvg : Text;
    preliminaryTokenomics : Text;
    roadmapOutline : Text;
    whitepaperContent : Text;
    bundleZip : Text;
    owner : Text;
  };

  // New AI Module Types
  public type AiModule = {
    id : Text;
    name : Text;
    description : Text;
    icon : Text;
    isPremium : Bool;
    isActive : Bool;
    createdAt : Nat;
    updatedAt : Nat;
  };

  public type AiModuleResult = {
    id : Text;
    moduleId : Text;
    input : Text;
    output : Text;
    status : Text;
    createdAt : Nat;
    updatedAt : Nat;
    owner : Text;
  };

  // Storage Maps
  var whitepapers = textMap.empty<Whitepaper>();
  var tokenomics = textMap.empty<Tokenomics>();
  var roadmaps = textMap.empty<Roadmap>();
  var memeCoins = textMap.empty<MemeCoin>();
  var whitepaperValidations = textMap.empty<WhitepaperValidation>();
  var tokenIdeas = textMap.empty<TokenIdea>();
  var aiModules = textMap.empty<AiModule>();
  var aiModuleResults = textMap.empty<AiModuleResult>();
  var projectCounter : Nat = 0;

  // Rate limiting storage for guests
  var guestCreationCounts = textMap.empty<Nat>();
  let MAX_GUEST_CREATIONS : Nat = 5;

  private func checkGuestRateLimit(caller : Principal) {
    let role = AccessControl.getUserRole(accessControlState, caller);
    switch (role) {
      case (#guest) {
        let callerText = Principal.toText(caller);
        let count = switch (textMap.get(guestCreationCounts, callerText)) {
          case (null) { 0 };
          case (?c) { c };
        };
        if (count >= MAX_GUEST_CREATIONS) {
          Debug.trap("Rate limit exceeded: Guests can only create " # Nat.toText(MAX_GUEST_CREATIONS) # " items. Please sign in for unlimited access.");
        };
        guestCreationCounts := textMap.put(guestCreationCounts, callerText, count + 1);
      };
      case (_) {
        // Users and admins have no rate limits
      };
    };
  };

  // AI Module Functions
  public shared ({ caller }) func createAiModule(
    name : Text,
    description : Text,
    icon : Text,
    isPremium : Bool,
    isActive : Bool,
  ) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Debug.trap("Unauthorized: Only admins can create AI modules");
    };

    if (name == "" or description == "" or icon == "") {
      Debug.trap("Invalid input: Name, description, and icon are required");
    };

    let id = "aimodule-" # Nat.toText(projectCounter);
    let timestamp = Nat.max(0, projectCounter);
    let aiModule : AiModule = {
      id;
      name;
      description;
      icon;
      isPremium;
      isActive;
      createdAt = timestamp;
      updatedAt = timestamp;
    };

    aiModules := textMap.put(aiModules, id, aiModule);
    projectCounter += 1;
    id;
  };

  // Public query - anyone can view AI modules
  public query func getAiModule(id : Text) : async ?AiModule {
    textMap.get(aiModules, id);
  };

  // Public query - anyone can view all AI modules
  public query func getAllAiModules() : async [AiModule] {
    Iter.toArray(textMap.vals(aiModules));
  };

  public shared ({ caller }) func updateAiModule(
    id : Text,
    name : Text,
    description : Text,
    icon : Text,
    isPremium : Bool,
    isActive : Bool,
  ) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Debug.trap("Unauthorized: Only admins can update AI modules");
    };

    switch (textMap.get(aiModules, id)) {
      case (null) {
        Debug.trap("AI module not found");
      };
      case (?aiModule) {
        let updatedModule = {
          id;
          name;
          description;
          icon;
          isPremium;
          isActive;
          createdAt = aiModule.createdAt;
          updatedAt = Nat.max(0, projectCounter);
        };
        aiModules := textMap.put(aiModules, id, updatedModule);
      };
    };
  };

  public shared ({ caller }) func deleteAiModule(id : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Debug.trap("Unauthorized: Only admins can delete AI modules");
    };
    aiModules := textMap.delete(aiModules, id);
  };

  // AI Module Result Functions
  public shared ({ caller }) func createAiModuleResult(
    moduleId : Text,
    input : Text,
    output : Text,
    status : Text,
  ) : async Text {
    // Apply rate limiting for guests to prevent spam
    checkGuestRateLimit(caller);

    if (moduleId == "" or input == "" or output == "" or status == "") {
      Debug.trap("Invalid input: Module ID, input, output, and status are required");
    };

    let id = "aimoduleresult-" # Nat.toText(projectCounter);
    let timestamp = Nat.max(0, projectCounter);
    let aiModuleResult : AiModuleResult = {
      id;
      moduleId;
      input;
      output;
      status;
      createdAt = timestamp;
      updatedAt = timestamp;
      owner = Principal.toText(caller);
    };

    aiModuleResults := textMap.put(aiModuleResults, id, aiModuleResult);
    projectCounter += 1;
    id;
  };

  // Public query - anyone can view AI module results
  public query func getAiModuleResult(id : Text) : async ?AiModuleResult {
    textMap.get(aiModuleResults, id);
  };

  // Public query - anyone can view all AI module results
  public query func getAllAiModuleResults() : async [AiModuleResult] {
    Iter.toArray(textMap.vals(aiModuleResults));
  };

  public shared ({ caller }) func deleteAiModuleResult(id : Text) : async () {
    switch (textMap.get(aiModuleResults, id)) {
      case (null) {
        Debug.trap("AI module result not found");
      };
      case (?aiModuleResult) {
        // Only owner or admin can delete
        if (aiModuleResult.owner != Principal.toText(caller) and not AccessControl.isAdmin(accessControlState, caller)) {
          Debug.trap("Unauthorized: Can only delete your own AI module results");
        };
        aiModuleResults := textMap.delete(aiModuleResults, id);
      };
    };
  };

  // Whitepaper Functions - Public creation with rate limiting for guests
  public shared ({ caller }) func createWhitepaper(
    projectName : Text,
    tokenSymbol : Text,
    purpose : Text,
    utility : Text,
    roadmap : Text,
    teamDetails : Text,
    content : Text,
    isPremium : Bool,
  ) : async Text {
    // Apply rate limiting for guests to prevent spam
    checkGuestRateLimit(caller);

    // Validate input
    if (projectName == "" or tokenSymbol == "" or content == "") {
      Debug.trap("Invalid input: Project name, token symbol, and content are required");
    };

    let id = "whitepaper-" # Nat.toText(projectCounter);
    let whitepaper : Whitepaper = {
      id;
      projectName;
      tokenSymbol;
      purpose;
      utility;
      roadmap;
      teamDetails;
      content;
      owner = Principal.toText(caller);
      isPremium;
    };

    whitepapers := textMap.put(whitepapers, id, whitepaper);
    projectCounter += 1;
    id;
  };

  // Public query - anyone can view whitepapers
  public query func getWhitepaper(id : Text) : async ?Whitepaper {
    textMap.get(whitepapers, id);
  };

  // Public query - anyone can view all whitepapers
  public query func getAllWhitepapers() : async [Whitepaper] {
    Iter.toArray(textMap.vals(whitepapers));
  };

  // User or admin can delete their own whitepaper
  public shared ({ caller }) func deleteWhitepaper(id : Text) : async () {
    switch (textMap.get(whitepapers, id)) {
      case (null) {
        Debug.trap("Whitepaper not found");
      };
      case (?whitepaper) {
        // Only owner or admin can delete
        if (whitepaper.owner != Principal.toText(caller) and not AccessControl.isAdmin(accessControlState, caller)) {
          Debug.trap("Unauthorized: Can only delete your own whitepapers");
        };
        whitepapers := textMap.delete(whitepapers, id);
      };
    };
  };

  // Whitepaper Validation Functions - Public creation with rate limiting for guests
  public shared ({ caller }) func createWhitepaperValidation(
    projectName : Text,
    whitepaperContent : Text,
    riskScore : Nat,
    suggestions : Text,
    rewrittenSections : Text,
    reportPdf : Text,
    isPremium : Bool,
  ) : async Text {
    // Apply rate limiting for guests to prevent spam
    checkGuestRateLimit(caller);

    // Validate input
    if (projectName == "" or whitepaperContent == "") {
      Debug.trap("Invalid input: Project name and whitepaper content are required");
    };

    if (riskScore > 100) {
      Debug.trap("Invalid input: Risk score must be between 0 and 100");
    };

    let id = "validation-" # Nat.toText(projectCounter);
    let validation : WhitepaperValidation = {
      id;
      projectName;
      whitepaperContent;
      riskScore;
      suggestions;
      rewrittenSections;
      reportPdf;
      owner = Principal.toText(caller);
      isPremium;
    };

    whitepaperValidations := textMap.put(whitepaperValidations, id, validation);
    projectCounter += 1;
    id;
  };

  // Public query - anyone can view validations
  public query func getWhitepaperValidation(id : Text) : async ?WhitepaperValidation {
    textMap.get(whitepaperValidations, id);
  };

  // Public query - anyone can view all validations
  public query func getAllWhitepaperValidations() : async [WhitepaperValidation] {
    Iter.toArray(textMap.vals(whitepaperValidations));
  };

  // User or admin can delete their own validation
  public shared ({ caller }) func deleteWhitepaperValidation(id : Text) : async () {
    switch (textMap.get(whitepaperValidations, id)) {
      case (null) {
        Debug.trap("Validation not found");
      };
      case (?validation) {
        // Only owner or admin can delete
        if (validation.owner != Principal.toText(caller) and not AccessControl.isAdmin(accessControlState, caller)) {
          Debug.trap("Unauthorized: Can only delete your own validations");
        };
        whitepaperValidations := textMap.delete(whitepaperValidations, id);
      };
    };
  };

  // Token Idea Functions - Public creation with rate limiting for guests
  public shared ({ caller }) func createTokenIdea(
    concept : Text,
    tokenName : Text,
    logoSvg : Text,
    preliminaryTokenomics : Text,
    roadmapOutline : Text,
    whitepaperContent : Text,
    bundleZip : Text,
  ) : async Text {
    // Apply rate limiting for guests to prevent spam
    checkGuestRateLimit(caller);

    // Validate input
    if (concept == "" or tokenName == "") {
      Debug.trap("Invalid input: Concept and token name are required");
    };

    let id = "tokenidea-" # Nat.toText(projectCounter);
    let tokenIdea : TokenIdea = {
      id;
      concept;
      tokenName;
      logoSvg;
      preliminaryTokenomics;
      roadmapOutline;
      whitepaperContent;
      bundleZip;
      owner = Principal.toText(caller);
    };

    tokenIdeas := textMap.put(tokenIdeas, id, tokenIdea);
    projectCounter += 1;
    id;
  };

  // Public query - anyone can view token ideas
  public query func getTokenIdea(id : Text) : async ?TokenIdea {
    textMap.get(tokenIdeas, id);
  };

  // Public query - anyone can view all token ideas
  public query func getAllTokenIdeas() : async [TokenIdea] {
    Iter.toArray(textMap.vals(tokenIdeas));
  };

  // User or admin can delete their own token idea
  public shared ({ caller }) func deleteTokenIdea(id : Text) : async () {
    switch (textMap.get(tokenIdeas, id)) {
      case (null) {
        Debug.trap("Token idea not found");
      };
      case (?tokenIdea) {
        // Only owner or admin can delete
        if (tokenIdea.owner != Principal.toText(caller) and not AccessControl.isAdmin(accessControlState, caller)) {
          Debug.trap("Unauthorized: Can only delete your own token ideas");
        };
        tokenIdeas := textMap.delete(tokenIdeas, id);
      };
    };
  };

  // Tokenomics Functions - Public creation with rate limiting for guests
  public shared ({ caller }) func createTokenomics(
    projectName : Text,
    totalSupply : Nat,
    decimals : Nat,
    burnPercentage : Nat,
    distribution : Text,
  ) : async Text {
    // Apply rate limiting for guests to prevent spam
    checkGuestRateLimit(caller);

    // Validate input
    if (projectName == "" or totalSupply == 0) {
      Debug.trap("Invalid input: Project name and total supply are required");
    };

    if (burnPercentage > 100) {
      Debug.trap("Invalid input: Burn percentage must be between 0 and 100");
    };

    let id = "tokenomics-" # Nat.toText(projectCounter);
    let tokenomicsData : Tokenomics = {
      id;
      projectName;
      totalSupply;
      decimals;
      burnPercentage;
      distribution;
      owner = Principal.toText(caller);
    };

    tokenomics := textMap.put(tokenomics, id, tokenomicsData);
    projectCounter += 1;
    id;
  };

  // Public query - anyone can view tokenomics
  public query func getTokenomics(id : Text) : async ?Tokenomics {
    textMap.get(tokenomics, id);
  };

  // Public query - anyone can view all tokenomics
  public query func getAllTokenomics() : async [Tokenomics] {
    Iter.toArray(textMap.vals(tokenomics));
  };

  // User or admin can delete their own tokenomics
  public shared ({ caller }) func deleteTokenomics(id : Text) : async () {
    switch (textMap.get(tokenomics, id)) {
      case (null) {
        Debug.trap("Tokenomics not found");
      };
      case (?tokenomicsData) {
        // Only owner or admin can delete
        if (tokenomicsData.owner != Principal.toText(caller) and not AccessControl.isAdmin(accessControlState, caller)) {
          Debug.trap("Unauthorized: Can only delete your own tokenomics");
        };
        tokenomics := textMap.delete(tokenomics, id);
      };
    };
  };

  // Roadmap Functions - Public creation with rate limiting for guests
  public shared ({ caller }) func createRoadmap(
    projectName : Text,
    phases : [Text],
    timeline : Text,
    milestones : Text,
  ) : async Text {
    // Apply rate limiting for guests to prevent spam
    checkGuestRateLimit(caller);

    // Validate input
    if (projectName == "" or phases.size() == 0) {
      Debug.trap("Invalid input: Project name and phases are required");
    };

    let id = "roadmap-" # Nat.toText(projectCounter);
    let roadmapData : Roadmap = {
      id;
      projectName;
      phases;
      timeline;
      milestones;
      owner = Principal.toText(caller);
    };

    roadmaps := textMap.put(roadmaps, id, roadmapData);
    projectCounter += 1;
    id;
  };

  // Public query - anyone can view roadmaps
  public query func getRoadmap(id : Text) : async ?Roadmap {
    textMap.get(roadmaps, id);
  };

  // Public query - anyone can view all roadmaps
  public query func getAllRoadmaps() : async [Roadmap] {
    Iter.toArray(textMap.vals(roadmaps));
  };

  // User or admin can delete their own roadmap
  public shared ({ caller }) func deleteRoadmap(id : Text) : async () {
    switch (textMap.get(roadmaps, id)) {
      case (null) {
        Debug.trap("Roadmap not found");
      };
      case (?roadmapData) {
        // Only owner or admin can delete
        if (roadmapData.owner != Principal.toText(caller) and not AccessControl.isAdmin(accessControlState, caller)) {
          Debug.trap("Unauthorized: Can only delete your own roadmaps");
        };
        roadmaps := textMap.delete(roadmaps, id);
      };
    };
  };

  // Meme Coin Functions - Public creation with rate limiting for guests
  public shared ({ caller }) func createMemeCoin(
    theme : Text,
    style : Text,
    suggestedName : Text,
    logoSvg : Text,
  ) : async Text {
    // Apply rate limiting for guests to prevent spam
    checkGuestRateLimit(caller);

    // Validate input
    if (theme == "" or suggestedName == "") {
      Debug.trap("Invalid input: Theme and suggested name are required");
    };

    let id = "memecoin-" # Nat.toText(projectCounter);
    let memeCoinData : MemeCoin = {
      id;
      theme;
      style;
      suggestedName;
      logoSvg;
      owner = Principal.toText(caller);
    };

    memeCoins := textMap.put(memeCoins, id, memeCoinData);
    projectCounter += 1;
    id;
  };

  // Public query - anyone can view logos
  public query func getMemeCoin(id : Text) : async ?MemeCoin {
    textMap.get(memeCoins, id);
  };

  // Public query - anyone can view all logos
  public query func getAllMemeCoins() : async [MemeCoin] {
    Iter.toArray(textMap.vals(memeCoins));
  };

  // User or admin can delete their own logo
  public shared ({ caller }) func deleteMemeCoin(id : Text) : async () {
    switch (textMap.get(memeCoins, id)) {
      case (null) {
        Debug.trap("Meme coin not found");
      };
      case (?memeCoinData) {
        // Only owner or admin can delete
        if (memeCoinData.owner != Principal.toText(caller) and not AccessControl.isAdmin(accessControlState, caller)) {
          Debug.trap("Unauthorized: Can only delete your own meme coins");
        };
        memeCoins := textMap.delete(memeCoins, id);
      };
    };
  };

  // Project Counter - Public query
  public query func getProjectCounter() : async Nat {
    projectCounter;
  };

  // Referral System
  public type Referral = {
    referrer : Text;
    referee : Text;
    timestamp : Nat;
    reward : Text;
  };

  var referrals = textMap.empty<Referral>();

  // Record referral - Requires user authentication to prevent abuse
  public shared ({ caller }) func recordReferral(referrerPrincipal : Text, reward : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Debug.trap("Unauthorized: Only users can record referrals");
    };

    // Prevent self-referral
    if (referrerPrincipal == Principal.toText(caller)) {
      Debug.trap("Invalid referral: Cannot refer yourself");
    };

    // Check if caller has already been referred
    for ((_, existingReferral) in textMap.entries(referrals)) {
      if (existingReferral.referee == Principal.toText(caller)) {
        Debug.trap("Invalid referral: User has already been referred");
      };
    };

    // Get referrer profile using Principal
    let referrerPrincipalObj = Principal.fromText(referrerPrincipal);
    
    // Verify referrer exists
    switch (principalMap.get(userProfiles, referrerPrincipalObj)) {
      case (null) {
        Debug.trap("Referrer not found");
      };
      case (?referrerProfile) {
        let id = "referral-" # Nat.toText(projectCounter);
        let referral : Referral = {
          referrer = referrerPrincipal;
          referee = Principal.toText(caller);
          timestamp = Nat.max(0, projectCounter);
          reward;
        };

        referrals := textMap.put(referrals, id, referral);

        let updatedProfile = {
          name = referrerProfile.name;
          referralCount = referrerProfile.referralCount + 1;
          rewardHistory = Array.append(referrerProfile.rewardHistory, [reward]);
          referralLink = referrerProfile.referralLink;
          icpWalletAddress = referrerProfile.icpWalletAddress;
          balance = referrerProfile.balance;
          isPremium = referrerProfile.isPremium;
          isPublic = referrerProfile.isPublic;
        };
        userProfiles := principalMap.put(userProfiles, referrerPrincipalObj, updatedProfile);

        projectCounter += 1;
      };
    };
  };

  // Public query - referral info is public
  public query func getReferrerInfo(username : Text) : async ?{ name : Text; referralLink : Text } {
    for ((principal, profile) in principalMap.entries(userProfiles)) {
      if (profile.name == username or Principal.toText(principal) == username) {
        return ?{ name = profile.name; referralLink = profile.referralLink };
      };
    };
    null;
  };

  // User can view their own referrals, admin can view all
  public query ({ caller }) func getReferrals() : async [Referral] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Debug.trap("Unauthorized: Only users can view referrals");
    };

    let callerText = Principal.toText(caller);
    let isAdmin = AccessControl.isAdmin(accessControlState, caller);

    let userReferrals = Array.filter<Referral>(
      Iter.toArray(textMap.vals(referrals)),
      func(r : Referral) : Bool {
        isAdmin or r.referrer == callerText
      },
    );
    userReferrals;
  };

  // Payment Routing
  public type Payment = {
    id : Text;
    amount : Nat;
    sender : Text;
    timestamp : Nat;
    wallet1 : Text;
    wallet2 : Text;
    transactionHash : Text;
  };

  var payments = textMap.empty<Payment>();

  // Record payment - Requires user authentication and validates ownership
  public shared ({ caller }) func recordPayment(amount : Nat, transactionHash : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Debug.trap("Unauthorized: Only users can record payments");
    };

    if (amount == 0) {
      Debug.trap("Invalid payment: Amount must be greater than 0");
    };

    if (transactionHash == "") {
      Debug.trap("Invalid payment: Transaction hash is required");
    };

    // Check for duplicate transaction hash
    for ((_, payment) in textMap.entries(payments)) {
      if (payment.transactionHash == transactionHash) {
        Debug.trap("Invalid payment: Transaction hash already exists");
      };
    };

    // Payment is recorded for the caller only (ownership enforced)
    let id = "payment-" # Nat.toText(projectCounter);
    let payment : Payment = {
      id;
      amount;
      sender = Principal.toText(caller);
      timestamp = Nat.max(0, projectCounter);
      wallet1 = "06c47d7b5d8e0abe4847ccb5bb15b393d16e57d814a4f976349f4e27552e8c03";
      wallet2 = "6d5274751496adead1cc2babdae66afaa832ca3dec917573f43c3d2359fbb4c3";
      transactionHash;
    };

    payments := textMap.put(payments, id, payment);
    projectCounter += 1;
  };

  // User can view their own payments, admin can view all
  public query ({ caller }) func getPayments() : async [Payment] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Debug.trap("Unauthorized: Only users can view payments");
    };

    let callerText = Principal.toText(caller);
    let isAdmin = AccessControl.isAdmin(accessControlState, caller);

    let userPayments = Array.filter<Payment>(
      Iter.toArray(textMap.vals(payments)),
      func(p : Payment) : Bool {
        isAdmin or p.sender == callerText
      },
    );
    userPayments;
  };

  // Admin Dashboard - Admin only
  public query ({ caller }) func getAdminDashboard() : async {
    totalReferrals : Nat;
    totalPayments : Nat;
    totalProjects : Nat;
  } {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Debug.trap("Unauthorized: Only admins can access the dashboard");
    };

    {
      totalReferrals = textMap.size(referrals);
      totalPayments = textMap.size(payments);
      totalProjects = projectCounter;
    };
  };

  // Stripe Integration
  var stripeConfiguration : ?Stripe.StripeConfiguration = null;

  // Public query - anyone can check if Stripe is configured
  public query func isStripeConfigured() : async Bool {
    stripeConfiguration != null;
  };

  // Admin only - configure Stripe
  public shared ({ caller }) func setStripeConfiguration(config : Stripe.StripeConfiguration) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Debug.trap("Unauthorized: Only admins can configure Stripe");
    };
    stripeConfiguration := ?config;
  };

  private func getStripeConfiguration() : Stripe.StripeConfiguration {
    switch (stripeConfiguration) {
      case null Debug.trap("Stripe not configured");
      case (?value) value;
    };
  };

  // Public function - anyone can check session status
  public shared func getStripeSessionStatus(sessionId : Text) : async Stripe.StripeSessionStatus {
    await Stripe.getSessionStatus(getStripeConfiguration(), sessionId, transform);
  };

  // User only - create checkout session
  public shared ({ caller }) func createCheckoutSession(items : [Stripe.ShoppingItem], successUrl : Text, cancelUrl : Text) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Debug.trap("Unauthorized: Only users can create checkout sessions");
    };
    await Stripe.createCheckoutSession(getStripeConfiguration(), caller, items, successUrl, cancelUrl, transform);
  };

  public query func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  // Public query - official referral link
  public query func getOfficialReferralLink() : async Text {
    "https://quantummint.app/referral/official";
  };

  // Public query - official deposit addresses
  public query func getOfficialDepositAddresses() : async {
    wallet1 : Text;
    wallet2 : Text;
  } {
    {
      wallet1 = "06c47d7b5d8e0abe4847ccb5bb15b393d16e57d814a4f976349f4e27552e8c03";
      wallet2 = "6d5274751496adead1cc2babdae66afaa832ca3dec917573f43c3d2359fbb4c3";
    };
  };

  // ICP Ledger Integration
  public type Transaction = {
    id : Text;
    from : Text;
    to : Text;
    amount : Nat;
    timestamp : Nat;
    status : Text;
    transactionHash : Text;
  };

  var transactions = textMap.empty<Transaction>();

  // Record transaction - Requires user authentication and validates ownership
  public shared ({ caller }) func recordTransaction(from : Text, to : Text, amount : Nat, status : Text, transactionHash : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Debug.trap("Unauthorized: Only users can record transactions");
    };

    if (amount == 0) {
      Debug.trap("Invalid transaction: Amount must be greater than 0");
    };

    if (transactionHash == "") {
      Debug.trap("Invalid transaction: Transaction hash is required");
    };

    // Check for duplicate transaction hash
    for ((_, transaction) in textMap.entries(transactions)) {
      if (transaction.transactionHash == transactionHash) {
        Debug.trap("Invalid transaction: Transaction hash already exists");
      };
    };

    // Verify caller owns the 'from' account
    let callerAccountId = generateAccountIdentifier(Principal.toText(caller));
    if (from != callerAccountId) {
      Debug.trap("Unauthorized: Can only record transactions from your own account");
    };

    let id = "transaction-" # Nat.toText(projectCounter);
    let transaction : Transaction = {
      id;
      from;
      to;
      amount;
      timestamp = Nat.max(0, projectCounter);
      status;
      transactionHash;
    };

    transactions := textMap.put(transactions, id, transaction);
    projectCounter += 1;
  };

  // User can view their own transactions, admin can view all
  public query ({ caller }) func getTransactions() : async [Transaction] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Debug.trap("Unauthorized: Only users can view transactions");
    };

    let callerAccountId = generateAccountIdentifier(Principal.toText(caller));
    let isAdmin = AccessControl.isAdmin(accessControlState, caller);

    let userTransactions = Array.filter<Transaction>(
      Iter.toArray(textMap.vals(transactions)),
      func(t : Transaction) : Bool {
        isAdmin or t.from == callerAccountId or t.to == callerAccountId
      },
    );
    userTransactions;
  };

  // Generate ICP account identifier for any principal
  func generateAccountIdentifier(principal : Text) : Text {
    let principalBytes = Blob.toArray(Principal.toBlob(Principal.fromText(principal)));
    let subaccountBytes = Array.tabulate<Nat8>(32, func(_ : Nat) : Nat8 { 0 });

    let domainSeparator : [Nat8] = [0x0A];
    let accountIdText : [Nat8] = [0x61, 0x63, 0x63, 0x6F, 0x75, 0x6E, 0x74, 0x2D, 0x69, 0x64];

    let dataToHash = Array.flatten<Nat8>([
      domainSeparator,
      accountIdText,
      principalBytes,
      subaccountBytes,
    ]);

    let hash = dataToHash;
    let checksumBytes = hash;

    let accountIdBytes = Array.append<Nat8>(checksumBytes, hash);

    let hexChars = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "a", "b", "c", "d", "e", "f"];
    var hexString = "";
    for (byte in accountIdBytes.vals()) {
      let highNibble = Nat8.toNat(byte) / 16;
      let lowNibble = Nat8.toNat(byte) % 16;
      hexString := hexString # hexChars[highNibble] # hexChars[lowNibble];
    };

    hexString;
  };

  // Get ICP balance for any account
  func getIcpBalance(accountIdentifier : Text) : Nat {
    // In production, this should query the ICP ledger canister
    // For now, return simulated balance
    100000000;
  };

  // User only - withdraw ICP with ownership validation
  public shared ({ caller }) func withdrawIcp(toAccountIdentifier : Text, amount : Nat) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Debug.trap("Unauthorized: Only users can withdraw ICP");
    };

    if (amount == 0) {
      Debug.trap("Invalid withdrawal: Amount must be greater than 0");
    };

    if (toAccountIdentifier == "") {
      Debug.trap("Invalid withdrawal: Account identifier is required");
    };

    // Validate account identifier format (64 hex characters)
    if (toAccountIdentifier.size() != 64) {
      Debug.trap("Invalid withdrawal: Account identifier must be 64 characters");
    };

    // Verify caller has sufficient balance
    let callerAccountId = generateAccountIdentifier(Principal.toText(caller));
    let balance = getIcpBalance(callerAccountId);
    if (balance < amount) {
      Debug.trap("Insufficient balance");
    };

    // In production, initiate transfer on ICP ledger canister
    let transactionHash = "simulated-transaction-hash-" # Nat.toText(Int.abs(Time.now()));
    transactionHash;
  };

  // User can view their own transaction history, admin can view any
  public query ({ caller }) func getTransactionHistory(accountIdentifier : Text) : async [Transaction] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Debug.trap("Unauthorized: Only users can view transaction history");
    };

    let callerAccountId = generateAccountIdentifier(Principal.toText(caller));
    let isAdmin = AccessControl.isAdmin(accessControlState, caller);

    // Users can only view their own transaction history, admins can view any
    if (accountIdentifier != callerAccountId and not isAdmin) {
      Debug.trap("Unauthorized: Can only view your own transaction history");
    };

    let accountTransactions = Array.filter<Transaction>(
      Iter.toArray(textMap.vals(transactions)),
      func(t : Transaction) : Bool { t.from == accountIdentifier or t.to == accountIdentifier },
    );
    accountTransactions;
  };

  // Admin only - reset guest rate limits
  public shared ({ caller }) func resetGuestRateLimits() : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Debug.trap("Unauthorized: Only admins can reset guest rate limits");
    };
    guestCreationCounts := textMap.empty<Nat>();
  };
};
