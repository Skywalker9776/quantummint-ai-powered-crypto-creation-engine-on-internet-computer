// Migration module: migrates mo:base OrderedMap state to mo:core Map.
// Used with (with migration = Migration.run) in main.mo during canister upgrade.
import BaseToCore "BaseToCore";
import OrderedMap "mo:base/OrderedMap";
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Text "mo:core/Text";

module {
  type UserRole = { #admin; #user; #guest };

  type UserProfile = {
    name : Text;
    referralCount : Nat;
    rewardHistory : [Text];
    referralLink : Text;
    icpWalletAddress : Text;
    balance : Nat;
    isPremium : Bool;
    isPublic : Bool;
  };

  type Whitepaper = {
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

  type Tokenomics = {
    id : Text;
    projectName : Text;
    totalSupply : Nat;
    decimals : Nat;
    burnPercentage : Nat;
    distribution : Text;
    owner : Text;
  };

  type Roadmap = {
    id : Text;
    projectName : Text;
    phases : [Text];
    timeline : Text;
    milestones : Text;
    owner : Text;
  };

  type MemeCoin = {
    id : Text;
    theme : Text;
    style : Text;
    suggestedName : Text;
    logoSvg : Text;
    owner : Text;
  };

  type WhitepaperValidation = {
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

  type TokenIdea = {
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

  type Referral = {
    referrer : Text;
    referee : Text;
    timestamp : Nat;
    reward : Text;
  };

  type Payment = {
    id : Text;
    amount : Nat;
    sender : Text;
    timestamp : Nat;
    wallet1 : Text;
    wallet2 : Text;
    transactionHash : Text;
  };

  type Transaction = {
    id : Text;
    from : Text;
    to : Text;
    amount : Nat;
    timestamp : Nat;
    status : Text;
    transactionHash : Text;
  };

  type StripeConfiguration = {
    secretKey : Text;
    allowedCountries : [Text];
  };

  // OldActor mirrors the previous deployed stable state (mo:base Maps)
  type OldActor = {
    accessControlState : BaseToCore.OldAccessControlState;
    var userProfiles : OrderedMap.Map<Principal, UserProfile>;
    var whitepapers : OrderedMap.Map<Text, Whitepaper>;
    var tokenomics : OrderedMap.Map<Text, Tokenomics>;
    var roadmaps : OrderedMap.Map<Text, Roadmap>;
    var memeCoins : OrderedMap.Map<Text, MemeCoin>;
    var whitepaperValidations : OrderedMap.Map<Text, WhitepaperValidation>;
    var tokenIdeas : OrderedMap.Map<Text, TokenIdea>;
    var projectCounter : Nat;
    var guestCreationCounts : OrderedMap.Map<Text, Nat>;
    var referrals : OrderedMap.Map<Text, Referral>;
    var payments : OrderedMap.Map<Text, Payment>;
    var transactions : OrderedMap.Map<Text, Transaction>;
    var stripeConfiguration : ?StripeConfiguration;
    MAX_GUEST_CREATIONS : Nat;
  };

  // NewActor mirrors the NEW stable state (mo:core Maps).
  // New fields added in the new version (tokenSimulations, daoArchitectures, etc.)
  // are NOT listed here — they get their own initializers from the actor declarations.
  type NewActor = {
    accessControlState : BaseToCore.NewAccessControlState;
    var userProfiles : Map.Map<Principal, UserProfile>;
    var whitepapers : Map.Map<Text, Whitepaper>;
    var tokenomics : Map.Map<Text, Tokenomics>;
    var roadmaps : Map.Map<Text, Roadmap>;
    var memeCoins : Map.Map<Text, MemeCoin>;
    var whitepaperValidations : Map.Map<Text, WhitepaperValidation>;
    var tokenIdeas : Map.Map<Text, TokenIdea>;
    var projectCounter : Nat;
    var guestCreationCounts : Map.Map<Text, Nat>;
    var referrals : Map.Map<Text, Referral>;
    var payments : Map.Map<Text, Payment>;
    var transactions : Map.Map<Text, Transaction>;
  };

  public func run(old : OldActor) : NewActor {
    {
      accessControlState = BaseToCore.migrateAccessControlState(old.accessControlState);
      var userProfiles = BaseToCore.migrateOrderedMap<Principal, UserProfile>(old.userProfiles);
      var whitepapers = BaseToCore.migrateOrderedMap<Text, Whitepaper>(old.whitepapers);
      var tokenomics = BaseToCore.migrateOrderedMap<Text, Tokenomics>(old.tokenomics);
      var roadmaps = BaseToCore.migrateOrderedMap<Text, Roadmap>(old.roadmaps);
      var memeCoins = BaseToCore.migrateOrderedMap<Text, MemeCoin>(old.memeCoins);
      var whitepaperValidations = BaseToCore.migrateOrderedMap<Text, WhitepaperValidation>(old.whitepaperValidations);
      var tokenIdeas = BaseToCore.migrateOrderedMap<Text, TokenIdea>(old.tokenIdeas);
      var projectCounter = old.projectCounter;
      var guestCreationCounts = BaseToCore.migrateOrderedMap<Text, Nat>(old.guestCreationCounts);
      var referrals = BaseToCore.migrateOrderedMap<Text, Referral>(old.referrals);
      var payments = BaseToCore.migrateOrderedMap<Text, Payment>(old.payments);
      var transactions = BaseToCore.migrateOrderedMap<Text, Transaction>(old.transactions);
    };
  };
};
