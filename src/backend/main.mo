import Map "mo:core/Map";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Array "mo:core/Array";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Blob "mo:core/Blob";
import Time "mo:core/Time";
import Int "mo:core/Int";
import Nat8 "mo:core/Nat8";
import Float "mo:core/Float";
import Migration "migration";

(with migration = Migration.run)
actor QuantumMint {

  // ===================== ACCESS CONTROL =====================

  type UserRole = { #admin; #user; #guest };

  let accessControlState = {
    var adminAssigned = false;
    userRoles = Map.empty<Principal, UserRole>();
  };

  func getUserRole(caller : Principal) : UserRole {
    switch (accessControlState.userRoles.get(caller)) {
      case (?role) { role };
      case null {
        if (not accessControlState.adminAssigned) {
          accessControlState.adminAssigned := true;
          accessControlState.userRoles.add(caller, #admin);
          #admin;
        } else {
          #guest;
        };
      };
    };
  };

  func isAdmin(caller : Principal) : Bool {
    getUserRole(caller) == #admin;
  };

  func hasPermission(caller : Principal, required : UserRole) : Bool {
    let role = getUserRole(caller);
    switch (required) {
      case (#admin) { role == #admin };
      case (#user) { role == #admin or role == #user };
      case (#guest) { true };
    };
  };

  public shared ({ caller }) func initializeAccessControl() : async () {
    if (not accessControlState.adminAssigned) {
      accessControlState.adminAssigned := true;
      accessControlState.userRoles.add(caller, #admin);
    };
  };

  public query ({ caller }) func getCallerUserRole() : async UserRole {
    getUserRole(caller);
  };

  public shared ({ caller }) func assignCallerUserRole(user : Principal, role : UserRole) : async () {
    if (not isAdmin(caller)) {
      Runtime.trap("Unauthorized: Only admins can assign roles");
    };
    accessControlState.userRoles.add(user, role);
  };

  public query ({ caller }) func isCallerAdmin() : async Bool {
    isAdmin(caller);
  };

  // ===================== USER PROFILES =====================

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

  var userProfiles = Map.empty<Principal, UserProfile>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not hasPermission(caller, #user)) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    let targetProfile = userProfiles.get(user);
    switch (targetProfile) {
      case null { null };
      case (?profile) {
        if (caller == user or isAdmin(caller) or profile.isPublic) {
          ?profile;
        } else {
          Runtime.trap("Unauthorized: Can only view your own profile or public profiles");
        };
      };
    };
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not hasPermission(caller, #user)) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // ===================== PROJECT TYPES =====================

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

  // ===================== STORAGE =====================

  var whitepapers = Map.empty<Text, Whitepaper>();
  var tokenomics = Map.empty<Text, Tokenomics>();
  var roadmaps = Map.empty<Text, Roadmap>();
  var memeCoins = Map.empty<Text, MemeCoin>();
  var whitepaperValidations = Map.empty<Text, WhitepaperValidation>();
  var tokenIdeas = Map.empty<Text, TokenIdea>();
  var projectCounter : Nat = 0;

  var guestCreationCounts = Map.empty<Text, Nat>();
  let MAX_GUEST_CREATIONS : Nat = 5;

  private func checkGuestRateLimit(caller : Principal) {
    let role = getUserRole(caller);
    switch (role) {
      case (#guest) {
        let callerText = caller.toText();
        let count = switch (guestCreationCounts.get(callerText)) {
          case null { 0 };
          case (?c) { c };
        };
        if (count >= MAX_GUEST_CREATIONS) {
          Runtime.trap("Rate limit exceeded: Guests can only create " # MAX_GUEST_CREATIONS.toText() # " items. Please sign in for unlimited access.");
        };
        guestCreationCounts.add(callerText, count + 1);
      };
      case (_) {};
    };
  };

  // ===================== WHITEPAPER =====================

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
    checkGuestRateLimit(caller);
    if (projectName == "" or tokenSymbol == "" or content == "") {
      Runtime.trap("Invalid input: Project name, token symbol, and content are required");
    };
    let id = "whitepaper-" # projectCounter.toText();
    let whitepaper : Whitepaper = {
      id; projectName; tokenSymbol; purpose; utility; roadmap; teamDetails; content;
      owner = caller.toText(); isPremium;
    };
    whitepapers.add(id, whitepaper);
    projectCounter += 1;
    id;
  };

  public query func getWhitepaper(id : Text) : async ?Whitepaper {
    whitepapers.get(id);
  };

  public query func getAllWhitepapers() : async [Whitepaper] {
    whitepapers.values().toArray();
  };

  public shared ({ caller }) func deleteWhitepaper(id : Text) : async () {
    switch (whitepapers.get(id)) {
      case null { Runtime.trap("Whitepaper not found") };
      case (?whitepaper) {
        if (whitepaper.owner != caller.toText() and not isAdmin(caller)) {
          Runtime.trap("Unauthorized: Can only delete your own whitepapers");
        };
        whitepapers.remove(id);
      };
    };
  };

  // ===================== WHITEPAPER VALIDATION =====================

  public shared ({ caller }) func createWhitepaperValidation(
    projectName : Text,
    whitepaperContent : Text,
    riskScore : Nat,
    suggestions : Text,
    rewrittenSections : Text,
    reportPdf : Text,
    isPremium : Bool,
  ) : async Text {
    checkGuestRateLimit(caller);
    if (projectName == "" or whitepaperContent == "") {
      Runtime.trap("Invalid input: Project name and whitepaper content are required");
    };
    if (riskScore > 100) {
      Runtime.trap("Invalid input: Risk score must be between 0 and 100");
    };
    let id = "validation-" # projectCounter.toText();
    let validation : WhitepaperValidation = {
      id; projectName; whitepaperContent; riskScore; suggestions;
      rewrittenSections; reportPdf; owner = caller.toText(); isPremium;
    };
    whitepaperValidations.add(id, validation);
    projectCounter += 1;
    id;
  };

  public query func getWhitepaperValidation(id : Text) : async ?WhitepaperValidation {
    whitepaperValidations.get(id);
  };

  public query func getAllWhitepaperValidations() : async [WhitepaperValidation] {
    whitepaperValidations.values().toArray();
  };

  public shared ({ caller }) func deleteWhitepaperValidation(id : Text) : async () {
    switch (whitepaperValidations.get(id)) {
      case null { Runtime.trap("Validation not found") };
      case (?validation) {
        if (validation.owner != caller.toText() and not isAdmin(caller)) {
          Runtime.trap("Unauthorized: Can only delete your own validations");
        };
        whitepaperValidations.remove(id);
      };
    };
  };

  // ===================== TOKEN IDEA =====================

  public shared ({ caller }) func createTokenIdea(
    concept : Text,
    tokenName : Text,
    logoSvg : Text,
    preliminaryTokenomics : Text,
    roadmapOutline : Text,
    whitepaperContent : Text,
    bundleZip : Text,
  ) : async Text {
    checkGuestRateLimit(caller);
    if (concept == "" or tokenName == "") {
      Runtime.trap("Invalid input: Concept and token name are required");
    };
    let id = "tokenidea-" # projectCounter.toText();
    let idea : TokenIdea = {
      id; concept; tokenName; logoSvg; preliminaryTokenomics;
      roadmapOutline; whitepaperContent; bundleZip; owner = caller.toText();
    };
    tokenIdeas.add(id, idea);
    projectCounter += 1;
    id;
  };

  public query func getTokenIdea(id : Text) : async ?TokenIdea {
    tokenIdeas.get(id);
  };

  public query func getAllTokenIdeas() : async [TokenIdea] {
    tokenIdeas.values().toArray();
  };

  public shared ({ caller }) func deleteTokenIdea(id : Text) : async () {
    switch (tokenIdeas.get(id)) {
      case null { Runtime.trap("Token idea not found") };
      case (?idea) {
        if (idea.owner != caller.toText() and not isAdmin(caller)) {
          Runtime.trap("Unauthorized: Can only delete your own token ideas");
        };
        tokenIdeas.remove(id);
      };
    };
  };

  // ===================== TOKENOMICS =====================

  public shared ({ caller }) func createTokenomics(
    projectName : Text,
    totalSupply : Nat,
    decimals : Nat,
    burnPercentage : Nat,
    distribution : Text,
  ) : async Text {
    checkGuestRateLimit(caller);
    if (projectName == "" or totalSupply == 0) {
      Runtime.trap("Invalid input: Project name and total supply are required");
    };
    if (burnPercentage > 100) {
      Runtime.trap("Invalid input: Burn percentage must be between 0 and 100");
    };
    let id = "tokenomics-" # projectCounter.toText();
    let data : Tokenomics = {
      id; projectName; totalSupply; decimals; burnPercentage;
      distribution; owner = caller.toText();
    };
    tokenomics.add(id, data);
    projectCounter += 1;
    id;
  };

  public query func getTokenomics(id : Text) : async ?Tokenomics {
    tokenomics.get(id);
  };

  public query func getAllTokenomics() : async [Tokenomics] {
    tokenomics.values().toArray();
  };

  public shared ({ caller }) func deleteTokenomics(id : Text) : async () {
    switch (tokenomics.get(id)) {
      case null { Runtime.trap("Tokenomics not found") };
      case (?data) {
        if (data.owner != caller.toText() and not isAdmin(caller)) {
          Runtime.trap("Unauthorized: Can only delete your own tokenomics");
        };
        tokenomics.remove(id);
      };
    };
  };

  // ===================== ROADMAP =====================

  public shared ({ caller }) func createRoadmap(
    projectName : Text,
    phases : [Text],
    timeline : Text,
    milestones : Text,
  ) : async Text {
    checkGuestRateLimit(caller);
    if (projectName == "" or phases.size() == 0) {
      Runtime.trap("Invalid input: Project name and phases are required");
    };
    let id = "roadmap-" # projectCounter.toText();
    let data : Roadmap = {
      id; projectName; phases; timeline; milestones; owner = caller.toText();
    };
    roadmaps.add(id, data);
    projectCounter += 1;
    id;
  };

  public query func getRoadmap(id : Text) : async ?Roadmap {
    roadmaps.get(id);
  };

  public query func getAllRoadmaps() : async [Roadmap] {
    roadmaps.values().toArray();
  };

  public shared ({ caller }) func deleteRoadmap(id : Text) : async () {
    switch (roadmaps.get(id)) {
      case null { Runtime.trap("Roadmap not found") };
      case (?data) {
        if (data.owner != caller.toText() and not isAdmin(caller)) {
          Runtime.trap("Unauthorized: Can only delete your own roadmaps");
        };
        roadmaps.remove(id);
      };
    };
  };

  // ===================== MEME COIN =====================

  public shared ({ caller }) func createMemeCoin(
    theme : Text,
    style : Text,
    suggestedName : Text,
    logoSvg : Text,
  ) : async Text {
    checkGuestRateLimit(caller);
    if (theme == "" or suggestedName == "") {
      Runtime.trap("Invalid input: Theme and suggested name are required");
    };
    let id = "memecoin-" # projectCounter.toText();
    let data : MemeCoin = {
      id; theme; style; suggestedName; logoSvg; owner = caller.toText();
    };
    memeCoins.add(id, data);
    projectCounter += 1;
    id;
  };

  public query func getMemeCoin(id : Text) : async ?MemeCoin {
    memeCoins.get(id);
  };

  public query func getAllMemeCoins() : async [MemeCoin] {
    memeCoins.values().toArray();
  };

  public shared ({ caller }) func deleteMemeCoin(id : Text) : async () {
    switch (memeCoins.get(id)) {
      case null { Runtime.trap("Meme coin not found") };
      case (?data) {
        if (data.owner != caller.toText() and not isAdmin(caller)) {
          Runtime.trap("Unauthorized: Can only delete your own meme coins");
        };
        memeCoins.remove(id);
      };
    };
  };

  public query func getProjectCounter() : async Nat {
    projectCounter;
  };

  // ===================== REFERRAL =====================

  public type Referral = {
    referrer : Text;
    referee : Text;
    timestamp : Nat;
    reward : Text;
  };

  var referrals = Map.empty<Text, Referral>();

  public shared ({ caller }) func recordReferral(referrerPrincipal : Text, reward : Text) : async () {
    if (not hasPermission(caller, #user)) {
      Runtime.trap("Unauthorized: Only users can record referrals");
    };
    if (referrerPrincipal == caller.toText()) {
      Runtime.trap("Invalid referral: Cannot refer yourself");
    };
    for ((_, existing) in referrals.entries()) {
      if (existing.referee == caller.toText()) {
        Runtime.trap("Invalid referral: User has already been referred");
      };
    };
    let referrerPrincipalObj = Principal.fromText(referrerPrincipal);
    switch (userProfiles.get(referrerPrincipalObj)) {
      case null { Runtime.trap("Referrer not found") };
      case (?referrerProfile) {
        let id = "referral-" # projectCounter.toText();
        let referral : Referral = {
          referrer = referrerPrincipal;
          referee = caller.toText();
          timestamp = projectCounter;
          reward;
        };
        referrals.add(id, referral);
        let updatedProfile = {
          referrerProfile with
          referralCount = referrerProfile.referralCount + 1;
          rewardHistory = referrerProfile.rewardHistory.concat([reward]);
        };
        userProfiles.add(referrerPrincipalObj, updatedProfile);
        projectCounter += 1;
      };
    };
  };

  public query func getReferrerInfo(username : Text) : async ?{ name : Text; referralLink : Text } {
    for ((principal, profile) in userProfiles.entries()) {
      if (profile.name == username or principal.toText() == username) {
        return ?{ name = profile.name; referralLink = profile.referralLink };
      };
    };
    null;
  };

  public query ({ caller }) func getReferrals() : async [Referral] {
    if (not hasPermission(caller, #user)) {
      Runtime.trap("Unauthorized: Only users can view referrals");
    };
    let callerText = caller.toText();
    let admin = isAdmin(caller);
    referrals.values().filter(func(r) { admin or r.referrer == callerText }).toArray();
  };

  // ===================== PAYMENTS =====================

  public type Payment = {
    id : Text;
    amount : Nat;
    sender : Text;
    timestamp : Nat;
    wallet1 : Text;
    wallet2 : Text;
    transactionHash : Text;
  };

  var payments = Map.empty<Text, Payment>();

  public shared ({ caller }) func recordPayment(amount : Nat, transactionHash : Text) : async () {
    if (not hasPermission(caller, #user)) {
      Runtime.trap("Unauthorized: Only users can record payments");
    };
    if (amount == 0) { Runtime.trap("Invalid payment: Amount must be greater than 0") };
    if (transactionHash == "") { Runtime.trap("Invalid payment: Transaction hash is required") };
    for ((_, p) in payments.entries()) {
      if (p.transactionHash == transactionHash) {
        Runtime.trap("Invalid payment: Transaction hash already exists");
      };
    };
    let id = "payment-" # projectCounter.toText();
    let payment : Payment = {
      id; amount; sender = caller.toText(); timestamp = projectCounter;
      wallet1 = "06c47d7b5d8e0abe4847ccb5bb15b393d16e57d814a4f976349f4e27552e8c03";
      wallet2 = "6d5274751496adead1cc2babdae66afaa832ca3dec917573f43c3d2359fbb4c3";
      transactionHash;
    };
    payments.add(id, payment);
    projectCounter += 1;
  };

  public query ({ caller }) func getPayments() : async [Payment] {
    if (not hasPermission(caller, #user)) {
      Runtime.trap("Unauthorized: Only users can view payments");
    };
    let callerText = caller.toText();
    let admin = isAdmin(caller);
    payments.values().filter(func(p) { admin or p.sender == callerText }).toArray();
  };

  public query ({ caller }) func getAdminDashboard() : async {
    totalReferrals : Nat;
    totalPayments : Nat;
    totalProjects : Nat;
  } {
    if (not hasPermission(caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can access the dashboard");
    };
    {
      totalReferrals = referrals.size();
      totalPayments = payments.size();
      totalProjects = projectCounter;
    };
  };

  // ===================== STRIPE (stub) =====================

  public type StripeConfiguration = {
    secretKey : Text;
    allowedCountries : [Text];
  };

  public type ShoppingItem = {
    currency : Text;
    productName : Text;
    productDescription : Text;
    priceInCents : Nat;
    quantity : Nat;
  };

  public type StripeSessionStatus = {
    #failed : { error : Text };
    #completed : { response : Text; userPrincipal : ?Text };
  };

  var stripeConfiguration : ?StripeConfiguration = null;

  public query func isStripeConfigured() : async Bool {
    stripeConfiguration != null;
  };

  public shared ({ caller }) func setStripeConfiguration(config : StripeConfiguration) : async () {
    if (not hasPermission(caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can configure Stripe");
    };
    stripeConfiguration := ?config;
  };

  public shared func getStripeSessionStatus(_sessionId : Text) : async StripeSessionStatus {
    #failed { error = "Stripe integration not available in this deployment" };
  };

  public shared ({ caller }) func createCheckoutSession(_items : [ShoppingItem], _successUrl : Text, _cancelUrl : Text) : async Text {
    if (not hasPermission(caller, #user)) {
      Runtime.trap("Unauthorized: Only users can create checkout sessions");
    };
    Runtime.trap("Stripe integration not available in this deployment");
  };

  // ===================== PUBLIC LINKS =====================

  public query func getOfficialReferralLink() : async Text {
    "https://quantummint.app/referral/official";
  };

  public query func getOfficialDepositAddresses() : async { wallet1 : Text; wallet2 : Text } {
    {
      wallet1 = "06c47d7b5d8e0abe4847ccb5bb15b393d16e57d814a4f976349f4e27552e8c03";
      wallet2 = "6d5274751496adead1cc2babdae66afaa832ca3dec917573f43c3d2359fbb4c3";
    };
  };

  // ===================== ICP TRANSACTIONS =====================

  public type Transaction = {
    id : Text;
    from : Text;
    to : Text;
    amount : Nat;
    timestamp : Nat;
    status : Text;
    transactionHash : Text;
  };

  var transactions = Map.empty<Text, Transaction>();

  func generateAccountIdentifier(principal : Text) : Text {
    let principalBytes = Principal.fromText(principal).toBlob().toArray();
    let subaccountBytes = Array.tabulate(32, func(_ : Nat) : Nat8 { 0 });
    let domainSeparator : [Nat8] = [0x0A];
    let accountIdText : [Nat8] = [0x61, 0x63, 0x63, 0x6F, 0x75, 0x6E, 0x74, 0x2D, 0x69, 0x64];
    let dataToHash = [domainSeparator, accountIdText, principalBytes, subaccountBytes].flatten();
    let accountIdBytes = dataToHash.concat(dataToHash);
    let hexChars = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "a", "b", "c", "d", "e", "f"];
    var hexString = "";
    for (byte in accountIdBytes.values()) {
      let highNibble = byte.toNat() / 16;
      let lowNibble = byte.toNat() % 16;
      hexString := hexString # hexChars[highNibble] # hexChars[lowNibble];
    };
    hexString;
  };

  func getIcpBalance(_accountIdentifier : Text) : Nat {
    100000000;
  };

  public shared ({ caller }) func recordTransaction(from : Text, to : Text, amount : Nat, status : Text, transactionHash : Text) : async () {
    if (not hasPermission(caller, #user)) {
      Runtime.trap("Unauthorized: Only users can record transactions");
    };
    if (amount == 0) { Runtime.trap("Invalid transaction: Amount must be greater than 0") };
    if (transactionHash == "") { Runtime.trap("Invalid transaction: Transaction hash is required") };
    for ((_, t) in transactions.entries()) {
      if (t.transactionHash == transactionHash) {
        Runtime.trap("Invalid transaction: Transaction hash already exists");
      };
    };
    let callerAccountId = generateAccountIdentifier(caller.toText());
    if (from != callerAccountId) {
      Runtime.trap("Unauthorized: Can only record transactions from your own account");
    };
    let id = "transaction-" # projectCounter.toText();
    let transaction : Transaction = {
      id; from; to; amount; timestamp = projectCounter; status; transactionHash;
    };
    transactions.add(id, transaction);
    projectCounter += 1;
  };

  public query ({ caller }) func getTransactions() : async [Transaction] {
    if (not hasPermission(caller, #user)) {
      Runtime.trap("Unauthorized: Only users can view transactions");
    };
    let callerAccountId = generateAccountIdentifier(caller.toText());
    let admin = isAdmin(caller);
    transactions.values().filter(func(t) {
      admin or t.from == callerAccountId or t.to == callerAccountId
    }).toArray();
  };

  public shared ({ caller }) func withdrawIcp(toAccountIdentifier : Text, amount : Nat) : async Text {
    if (not hasPermission(caller, #user)) {
      Runtime.trap("Unauthorized: Only users can withdraw ICP");
    };
    if (amount == 0) { Runtime.trap("Invalid withdrawal: Amount must be greater than 0") };
    if (toAccountIdentifier == "") { Runtime.trap("Invalid withdrawal: Account identifier is required") };
    if (toAccountIdentifier.size() != 64) {
      Runtime.trap("Invalid withdrawal: Account identifier must be 64 characters");
    };
    let callerAccountId = generateAccountIdentifier(caller.toText());
    let balance = getIcpBalance(callerAccountId);
    if (balance < amount) { Runtime.trap("Insufficient balance") };
    "simulated-transaction-hash-" # Time.now().toText();
  };

  public query ({ caller }) func getTransactionHistory(accountIdentifier : Text) : async [Transaction] {
    if (not hasPermission(caller, #user)) {
      Runtime.trap("Unauthorized: Only users can view transaction history");
    };
    let callerAccountId = generateAccountIdentifier(caller.toText());
    let admin = isAdmin(caller);
    if (accountIdentifier != callerAccountId and not admin) {
      Runtime.trap("Unauthorized: Can only view your own transaction history");
    };
    transactions.values().filter(func(t) {
      t.from == accountIdentifier or t.to == accountIdentifier
    }).toArray();
  };

  public shared ({ caller }) func resetGuestRateLimits() : async () {
    if (not hasPermission(caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can reset guest rate limits");
    };
    guestCreationCounts.clear();
  };

  // ===================== TOKEN ECONOMY SIMULATOR =====================

  public type SimulationPoint = {
    month : Nat;
    price : Float;
    holders : Nat;
    liquidityPool : Float;
    marketCap : Float;
  };

  public type TokenSimulation = {
    id : Text;
    userId : Principal;
    tokenName : Text;
    totalSupply : Nat;
    initialPrice : Float;
    burnRate : Float;
    stakingRate : Float;
    liquidityPercent : Float;
    projections : [SimulationPoint];
    createdAt : Int;
  };

  public type SimulationParams = {
    tokenName : Text;
    totalSupply : Nat;
    initialPrice : Float;
    burnRate : Float;
    stakingRate : Float;
    liquidityPercent : Float;
  };

  var tokenSimulations = Map.empty<Text, TokenSimulation>();

  func generateSimulationPoints(params : SimulationParams) : [SimulationPoint] {
    let supplyFloat = params.totalSupply.toInt().toFloat();
    let burnEffect = 1.0 + (params.burnRate / 100.0) * 0.5;
    let stakingEffect = 1.0 + (params.stakingRate / 100.0) * 0.3;
    let baseLiquidity = params.initialPrice * (params.liquidityPercent / 100.0) * supplyFloat;
    Array.tabulate<SimulationPoint>(60, func(i : Nat) : SimulationPoint {
      let month = i + 1;
      let mf = month.toInt().toFloat();
      let growthFactor = if (month % 6 == 0) { 1.15 } else if (month % 3 == 0) { 1.05 } else { 0.98 };
      // Compound price over months
      let compoundFactor = Float.pow(burnEffect * stakingEffect * growthFactor, mf);
      let price = params.initialPrice * compoundFactor;
      let holders = 100 + month * 47 + month * month / 10;
      let liquidityPool = baseLiquidity * Float.pow(1.0 + params.stakingRate / 1000.0, mf);
      let marketCap = price * supplyFloat;
      { month; price; holders; liquidityPool; marketCap };
    });
  };

  public shared ({ caller }) func createTokenSimulation(params : SimulationParams) : async { #ok : TokenSimulation; #err : Text } {
    checkGuestRateLimit(caller);
    if (params.tokenName == "") { return #err("Token name is required") };
    if (params.totalSupply == 0) { return #err("Total supply must be greater than 0") };
    if (params.burnRate < 0.0 or params.burnRate > 100.0) { return #err("Burn rate must be between 0 and 100") };
    if (params.stakingRate < 0.0 or params.stakingRate > 100.0) { return #err("Staking rate must be between 0 and 100") };
    if (params.liquidityPercent < 0.0 or params.liquidityPercent > 100.0) { return #err("Liquidity percent must be between 0 and 100") };
    let id = "sim-" # Time.now().toText() # "-" # projectCounter.toText();
    let projections = generateSimulationPoints(params);
    let sim : TokenSimulation = {
      id; userId = caller; tokenName = params.tokenName;
      totalSupply = params.totalSupply; initialPrice = params.initialPrice;
      burnRate = params.burnRate; stakingRate = params.stakingRate;
      liquidityPercent = params.liquidityPercent; projections;
      createdAt = Time.now();
    };
    tokenSimulations.add(id, sim);
    projectCounter += 1;
    #ok(sim);
  };

  public query func getTokenSimulation(id : Text) : async ?TokenSimulation {
    tokenSimulations.get(id);
  };

  public query func getAllTokenSimulations() : async [TokenSimulation] {
    tokenSimulations.values().toArray();
  };

  public shared ({ caller }) func deleteTokenSimulation(id : Text) : async { #ok : (); #err : Text } {
    switch (tokenSimulations.get(id)) {
      case null { #err("Token simulation not found") };
      case (?sim) {
        if (sim.userId != caller and not isAdmin(caller)) {
          return #err("Unauthorized: Can only delete your own simulations");
        };
        tokenSimulations.remove(id);
        #ok(());
      };
    };
  };

  // ===================== DAO ARCHITECTURE =====================

  public type DaoRole = {
    name : Text;
    permissions : [Text];
    votingWeight : Nat;
  };

  public type DaoArchitecture = {
    id : Text;
    userId : Principal;
    projectName : Text;
    governanceModel : Text;
    votingMechanism : Text;
    quorumThreshold : Nat;
    treasuryLogic : Text;
    smartContractPolicies : [Text];
    roles : [DaoRole];
    createdAt : Int;
  };

  public type DaoArchitectureParams = {
    projectName : Text;
    governanceModel : Text;
    votingMechanism : Text;
    quorumThreshold : Nat;
    treasuryLogic : Text;
    smartContractPolicies : [Text];
    roles : [DaoRole];
  };

  var daoArchitectures = Map.empty<Text, DaoArchitecture>();

  public shared ({ caller }) func createDaoArchitecture(params : DaoArchitectureParams) : async { #ok : DaoArchitecture; #err : Text } {
    checkGuestRateLimit(caller);
    if (params.projectName == "") { return #err("Project name is required") };
    if (params.governanceModel == "") { return #err("Governance model is required") };
    if (params.quorumThreshold > 100) { return #err("Quorum threshold must be between 0 and 100") };
    let id = "dao-" # Time.now().toText() # "-" # projectCounter.toText();
    let dao : DaoArchitecture = {
      id; userId = caller; projectName = params.projectName;
      governanceModel = params.governanceModel; votingMechanism = params.votingMechanism;
      quorumThreshold = params.quorumThreshold; treasuryLogic = params.treasuryLogic;
      smartContractPolicies = params.smartContractPolicies; roles = params.roles;
      createdAt = Time.now();
    };
    daoArchitectures.add(id, dao);
    projectCounter += 1;
    #ok(dao);
  };

  public query func getDaoArchitecture(id : Text) : async ?DaoArchitecture {
    daoArchitectures.get(id);
  };

  public query func getAllDaoArchitectures() : async [DaoArchitecture] {
    daoArchitectures.values().toArray();
  };

  public shared ({ caller }) func deleteDaoArchitecture(id : Text) : async { #ok : (); #err : Text } {
    switch (daoArchitectures.get(id)) {
      case null { #err("DAO architecture not found") };
      case (?dao) {
        if (dao.userId != caller and not isAdmin(caller)) {
          return #err("Unauthorized: Can only delete your own DAO architectures");
        };
        daoArchitectures.remove(id);
        #ok(());
      };
    };
  };

  // ===================== NEURAL BRANDING =====================

  public type NeuralBrand = {
    id : Text;
    userId : Principal;
    tokenName : Text;
    style : Text;
    sentiment : Text;
    colorPalette : [Text];
    logoSvg : Text;
    brandVoice : Text;
    evolutionStage : Nat;
    createdAt : Int;
  };

  public type NeuralBrandParams = {
    tokenName : Text;
    style : Text;
    sentiment : Text;
    colorPalette : [Text];
    logoSvg : Text;
    brandVoice : Text;
    evolutionStage : Nat;
  };

  var neuralBrands = Map.empty<Text, NeuralBrand>();

  public shared ({ caller }) func createNeuralBrand(params : NeuralBrandParams) : async { #ok : NeuralBrand; #err : Text } {
    checkGuestRateLimit(caller);
    if (params.tokenName == "") { return #err("Token name is required") };
    if (params.style == "") { return #err("Style is required") };
    let id = "brand-" # Time.now().toText() # "-" # projectCounter.toText();
    let brand : NeuralBrand = {
      id; userId = caller; tokenName = params.tokenName;
      style = params.style; sentiment = params.sentiment;
      colorPalette = params.colorPalette; logoSvg = params.logoSvg;
      brandVoice = params.brandVoice; evolutionStage = params.evolutionStage;
      createdAt = Time.now();
    };
    neuralBrands.add(id, brand);
    projectCounter += 1;
    #ok(brand);
  };

  public query func getNeuralBrand(id : Text) : async ?NeuralBrand {
    neuralBrands.get(id);
  };

  public query func getAllNeuralBrands() : async [NeuralBrand] {
    neuralBrands.values().toArray();
  };

  public shared ({ caller }) func deleteNeuralBrand(id : Text) : async { #ok : (); #err : Text } {
    switch (neuralBrands.get(id)) {
      case null { #err("Neural brand not found") };
      case (?brand) {
        if (brand.userId != caller and not isAdmin(caller)) {
          return #err("Unauthorized: Can only delete your own neural brands");
        };
        neuralBrands.remove(id);
        #ok(());
      };
    };
  };

  // ===================== COMPLIANCE REPORT =====================

  public type ComplianceItem = {
    category : Text;
    status : Text;
    severity : Text;
    description : Text;
  };

  public type ComplianceReport = {
    id : Text;
    userId : Principal;
    projectName : Text;
    jurisdiction : Text;
    kycStatus : Text;
    amlStatus : Text;
    riskScore : Nat;
    complianceItems : [ComplianceItem];
    recommendations : [Text];
    createdAt : Int;
  };

  public type ComplianceReportParams = {
    projectName : Text;
    jurisdiction : Text;
    kycStatus : Text;
    amlStatus : Text;
    riskScore : Nat;
    complianceItems : [ComplianceItem];
    recommendations : [Text];
  };

  var complianceReports = Map.empty<Text, ComplianceReport>();

  public shared ({ caller }) func createComplianceReport(params : ComplianceReportParams) : async { #ok : ComplianceReport; #err : Text } {
    checkGuestRateLimit(caller);
    if (params.projectName == "") { return #err("Project name is required") };
    if (params.jurisdiction == "") { return #err("Jurisdiction is required") };
    if (params.riskScore > 100) { return #err("Risk score must be between 0 and 100") };
    let id = "compliance-" # Time.now().toText() # "-" # projectCounter.toText();
    let report : ComplianceReport = {
      id; userId = caller; projectName = params.projectName;
      jurisdiction = params.jurisdiction; kycStatus = params.kycStatus;
      amlStatus = params.amlStatus; riskScore = params.riskScore;
      complianceItems = params.complianceItems; recommendations = params.recommendations;
      createdAt = Time.now();
    };
    complianceReports.add(id, report);
    projectCounter += 1;
    #ok(report);
  };

  public query func getComplianceReport(id : Text) : async ?ComplianceReport {
    complianceReports.get(id);
  };

  public query func getAllComplianceReports() : async [ComplianceReport] {
    complianceReports.values().toArray();
  };

  public shared ({ caller }) func deleteComplianceReport(id : Text) : async { #ok : (); #err : Text } {
    switch (complianceReports.get(id)) {
      case null { #err("Compliance report not found") };
      case (?report) {
        if (report.userId != caller and not isAdmin(caller)) {
          return #err("Unauthorized: Can only delete your own compliance reports");
        };
        complianceReports.remove(id);
        #ok(());
      };
    };
  };

  // ===================== INVESTOR SENTIMENT =====================

  public type SentimentFactor = {
    factor : Text;
    impact : Text;
    weight : Nat;
  };

  public type InvestorSentiment = {
    id : Text;
    userId : Principal;
    tokenName : Text;
    overallScore : Nat;
    bullishPercent : Nat;
    bearishPercent : Nat;
    neutralPercent : Nat;
    keyFactors : [SentimentFactor];
    prediction : Text;
    createdAt : Int;
  };

  public type InvestorSentimentParams = {
    tokenName : Text;
    overallScore : Nat;
    bullishPercent : Nat;
    bearishPercent : Nat;
    neutralPercent : Nat;
    keyFactors : [SentimentFactor];
    prediction : Text;
  };

  var investorSentiments = Map.empty<Text, InvestorSentiment>();

  public shared ({ caller }) func createInvestorSentiment(params : InvestorSentimentParams) : async { #ok : InvestorSentiment; #err : Text } {
    checkGuestRateLimit(caller);
    if (params.tokenName == "") { return #err("Token name is required") };
    if (params.overallScore > 100) { return #err("Overall score must be between 0 and 100") };
    let total = params.bullishPercent + params.bearishPercent + params.neutralPercent;
    if (total != 100) { return #err("Bullish + bearish + neutral percentages must equal 100") };
    let id = "sentiment-" # Time.now().toText() # "-" # projectCounter.toText();
    let sentiment : InvestorSentiment = {
      id; userId = caller; tokenName = params.tokenName;
      overallScore = params.overallScore; bullishPercent = params.bullishPercent;
      bearishPercent = params.bearishPercent; neutralPercent = params.neutralPercent;
      keyFactors = params.keyFactors; prediction = params.prediction;
      createdAt = Time.now();
    };
    investorSentiments.add(id, sentiment);
    projectCounter += 1;
    #ok(sentiment);
  };

  public query func getInvestorSentiment(id : Text) : async ?InvestorSentiment {
    investorSentiments.get(id);
  };

  public query func getAllInvestorSentiments() : async [InvestorSentiment] {
    investorSentiments.values().toArray();
  };

  public shared ({ caller }) func deleteInvestorSentiment(id : Text) : async { #ok : (); #err : Text } {
    switch (investorSentiments.get(id)) {
      case null { #err("Investor sentiment not found") };
      case (?sentiment) {
        if (sentiment.userId != caller and not isAdmin(caller)) {
          return #err("Unauthorized: Can only delete your own investor sentiments");
        };
        investorSentiments.remove(id);
        #ok(());
      };
    };
  };

  // ===================== KNOWLEDGE GRAPH =====================

  public type GraphNode = {
    id : Text;
    nodeLabel : Text;
    type_ : Text;
    size : Nat;
  };

  public type GraphEdge = {
    source : Text;
    target : Text;
    weight : Nat;
    edgeLabel : Text;
  };

  public type KnowledgeGraph = {
    id : Text;
    userId : Principal;
    tokenName : Text;
    niche : Text;
    nodes : [GraphNode];
    edges : [GraphEdge];
    marketPosition : Text;
    competitorCount : Nat;
    createdAt : Int;
  };

  public type KnowledgeGraphParams = {
    tokenName : Text;
    niche : Text;
    nodes : [GraphNode];
    edges : [GraphEdge];
    marketPosition : Text;
    competitorCount : Nat;
  };

  var knowledgeGraphs = Map.empty<Text, KnowledgeGraph>();

  public shared ({ caller }) func createKnowledgeGraph(params : KnowledgeGraphParams) : async { #ok : KnowledgeGraph; #err : Text } {
    checkGuestRateLimit(caller);
    if (params.tokenName == "") { return #err("Token name is required") };
    if (params.niche == "") { return #err("Niche is required") };
    let id = "graph-" # Time.now().toText() # "-" # projectCounter.toText();
    let graph : KnowledgeGraph = {
      id; userId = caller; tokenName = params.tokenName;
      niche = params.niche; nodes = params.nodes; edges = params.edges;
      marketPosition = params.marketPosition; competitorCount = params.competitorCount;
      createdAt = Time.now();
    };
    knowledgeGraphs.add(id, graph);
    projectCounter += 1;
    #ok(graph);
  };

  public query func getKnowledgeGraph(id : Text) : async ?KnowledgeGraph {
    knowledgeGraphs.get(id);
  };

  public query func getAllKnowledgeGraphs() : async [KnowledgeGraph] {
    knowledgeGraphs.values().toArray();
  };

  public shared ({ caller }) func deleteKnowledgeGraph(id : Text) : async { #ok : (); #err : Text } {
    switch (knowledgeGraphs.get(id)) {
      case null { #err("Knowledge graph not found") };
      case (?graph) {
        if (graph.userId != caller and not isAdmin(caller)) {
          return #err("Unauthorized: Can only delete your own knowledge graphs");
        };
        knowledgeGraphs.remove(id);
        #ok(());
      };
    };
  };

  // ===================== NFT GOVERNANCE =====================

  public type Milestone = {
    id : Text;
    title : Text;
    description : Text;
    nftReward : Text;
    completionCriteria : Text;
  };

  public type NftTier = {
    tier : Text;
    supply : Nat;
    votingPower : Nat;
    unlocks : Text;
  };

  public type VotingRight = {
    action : Text;
    requiredTier : Text;
    quorum : Nat;
  };

  public type NftGovernance = {
    id : Text;
    userId : Principal;
    projectName : Text;
    milestones : [Milestone];
    nftTiers : [NftTier];
    votingRights : [VotingRight];
    deploymentStatus : Text;
    createdAt : Int;
  };

  public type NftGovernanceParams = {
    projectName : Text;
    milestones : [Milestone];
    nftTiers : [NftTier];
    votingRights : [VotingRight];
    deploymentStatus : Text;
  };

  var nftGovernances = Map.empty<Text, NftGovernance>();

  public shared ({ caller }) func createNftGovernance(params : NftGovernanceParams) : async { #ok : NftGovernance; #err : Text } {
    checkGuestRateLimit(caller);
    if (params.projectName == "") { return #err("Project name is required") };
    let id = "nftgov-" # Time.now().toText() # "-" # projectCounter.toText();
    let gov : NftGovernance = {
      id; userId = caller; projectName = params.projectName;
      milestones = params.milestones; nftTiers = params.nftTiers;
      votingRights = params.votingRights; deploymentStatus = params.deploymentStatus;
      createdAt = Time.now();
    };
    nftGovernances.add(id, gov);
    projectCounter += 1;
    #ok(gov);
  };

  public query func getNftGovernance(id : Text) : async ?NftGovernance {
    nftGovernances.get(id);
  };

  public query func getAllNftGovernances() : async [NftGovernance] {
    nftGovernances.values().toArray();
  };

  public shared ({ caller }) func deleteNftGovernance(id : Text) : async { #ok : (); #err : Text } {
    switch (nftGovernances.get(id)) {
      case null { #err("NFT governance not found") };
      case (?gov) {
        if (gov.userId != caller and not isAdmin(caller)) {
          return #err("Unauthorized: Can only delete your own NFT governance plans");
        };
        nftGovernances.remove(id);
        #ok(());
      };
    };
  };

  // ===================== PARALLEL GENERATOR =====================

  public type IdeaThread = {
    threadId : Nat;
    tokenName : Text;
    niche : Text;
    differentiator : Text;
    viabilityScore : Nat;
    summary : Text;
  };

  public type ParallelProject = {
    id : Text;
    userId : Principal;
    concept : Text;
    threads : [IdeaThread];
    mergedOutput : Text;
    selectedThread : Nat;
    createdAt : Int;
  };

  public type ParallelProjectParams = {
    concept : Text;
    threads : [IdeaThread];
    mergedOutput : Text;
    selectedThread : Nat;
  };

  var parallelProjects = Map.empty<Text, ParallelProject>();

  public shared ({ caller }) func createParallelProject(params : ParallelProjectParams) : async { #ok : ParallelProject; #err : Text } {
    checkGuestRateLimit(caller);
    if (params.concept == "") { return #err("Concept is required") };
    if (params.threads.size() == 0) { return #err("At least one idea thread is required") };
    let id = "parallel-" # Time.now().toText() # "-" # projectCounter.toText();
    let proj : ParallelProject = {
      id; userId = caller; concept = params.concept;
      threads = params.threads; mergedOutput = params.mergedOutput;
      selectedThread = params.selectedThread; createdAt = Time.now();
    };
    parallelProjects.add(id, proj);
    projectCounter += 1;
    #ok(proj);
  };

  public query func getParallelProject(id : Text) : async ?ParallelProject {
    parallelProjects.get(id);
  };

  public query func getAllParallelProjects() : async [ParallelProject] {
    parallelProjects.values().toArray();
  };

  public shared ({ caller }) func deleteParallelProject(id : Text) : async { #ok : (); #err : Text } {
    switch (parallelProjects.get(id)) {
      case null { #err("Parallel project not found") };
      case (?proj) {
        if (proj.userId != caller and not isAdmin(caller)) {
          return #err("Unauthorized: Can only delete your own parallel projects");
        };
        parallelProjects.remove(id);
        #ok(());
      };
    };
  };

  // ===================== LAUNCH PROTOCOL =====================

  public type LaunchStage = {
    stage : Nat;
    title : Text;
    status : Text;
    tasks : [Text];
    estimatedDays : Nat;
  };

  public type LaunchProtocol = {
    id : Text;
    userId : Principal;
    tokenName : Text;
    symbol : Text;
    stages : [LaunchStage];
    automationStatus : Text;
    estimatedLaunchDate : Text;
    marketingPlan : Text;
    createdAt : Int;
  };

  public type LaunchProtocolParams = {
    tokenName : Text;
    symbol : Text;
    stages : [LaunchStage];
    automationStatus : Text;
    estimatedLaunchDate : Text;
    marketingPlan : Text;
  };

  var launchProtocols = Map.empty<Text, LaunchProtocol>();

  public shared ({ caller }) func createLaunchProtocol(params : LaunchProtocolParams) : async { #ok : LaunchProtocol; #err : Text } {
    checkGuestRateLimit(caller);
    if (params.tokenName == "") { return #err("Token name is required") };
    if (params.symbol == "") { return #err("Symbol is required") };
    let id = "launch-" # Time.now().toText() # "-" # projectCounter.toText();
    let protocol : LaunchProtocol = {
      id; userId = caller; tokenName = params.tokenName;
      symbol = params.symbol; stages = params.stages;
      automationStatus = params.automationStatus;
      estimatedLaunchDate = params.estimatedLaunchDate;
      marketingPlan = params.marketingPlan; createdAt = Time.now();
    };
    launchProtocols.add(id, protocol);
    projectCounter += 1;
    #ok(protocol);
  };

  public query func getLaunchProtocol(id : Text) : async ?LaunchProtocol {
    launchProtocols.get(id);
  };

  public query func getAllLaunchProtocols() : async [LaunchProtocol] {
    launchProtocols.values().toArray();
  };

  public shared ({ caller }) func deleteLaunchProtocol(id : Text) : async { #ok : (); #err : Text } {
    switch (launchProtocols.get(id)) {
      case null { #err("Launch protocol not found") };
      case (?protocol) {
        if (protocol.userId != caller and not isAdmin(caller)) {
          return #err("Unauthorized: Can only delete your own launch protocols");
        };
        launchProtocols.remove(id);
        #ok(());
      };
    };
  };

  // ===================== ADAPTIVE WHITEPAPER =====================

  public type WhitepaperAdaptation = {
    date : Int;
    changeType : Text;
    section : Text;
    reason : Text;
  };

  public type AdaptiveWhitepaper = {
    id : Text;
    userId : Principal;
    projectName : Text;
    symbol : Text;
    content : Text;
    regulatoryVersion : Text;
    lastUpdated : Int;
    adaptations : [WhitepaperAdaptation];
    createdAt : Int;
  };

  public type AdaptiveWhitepaperParams = {
    projectName : Text;
    symbol : Text;
    content : Text;
    regulatoryVersion : Text;
    adaptations : [WhitepaperAdaptation];
  };

  var adaptiveWhitepapers = Map.empty<Text, AdaptiveWhitepaper>();

  public shared ({ caller }) func createAdaptiveWhitepaper(params : AdaptiveWhitepaperParams) : async { #ok : AdaptiveWhitepaper; #err : Text } {
    checkGuestRateLimit(caller);
    if (params.projectName == "") { return #err("Project name is required") };
    if (params.symbol == "") { return #err("Symbol is required") };
    if (params.content == "") { return #err("Content is required") };
    let now = Time.now();
    let id = "adaptive-" # now.toText() # "-" # projectCounter.toText();
    let aw : AdaptiveWhitepaper = {
      id; userId = caller; projectName = params.projectName;
      symbol = params.symbol; content = params.content;
      regulatoryVersion = params.regulatoryVersion; lastUpdated = now;
      adaptations = params.adaptations; createdAt = now;
    };
    adaptiveWhitepapers.add(id, aw);
    projectCounter += 1;
    #ok(aw);
  };

  public query func getAdaptiveWhitepaper(id : Text) : async ?AdaptiveWhitepaper {
    adaptiveWhitepapers.get(id);
  };

  public query func getAllAdaptiveWhitepapers() : async [AdaptiveWhitepaper] {
    adaptiveWhitepapers.values().toArray();
  };

  public shared ({ caller }) func deleteAdaptiveWhitepaper(id : Text) : async { #ok : (); #err : Text } {
    switch (adaptiveWhitepapers.get(id)) {
      case null { #err("Adaptive whitepaper not found") };
      case (?aw) {
        if (aw.userId != caller and not isAdmin(caller)) {
          return #err("Unauthorized: Can only delete your own adaptive whitepapers");
        };
        adaptiveWhitepapers.remove(id);
        #ok(());
      };
    };
  };
};
