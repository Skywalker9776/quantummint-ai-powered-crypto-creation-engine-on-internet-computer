import OrderedMap "mo:base/OrderedMap";
import Text "mo:base/Text";
import Principal "mo:base/Principal";
import Nat "mo:base/Nat";

module {
  // Old types
  type OldWhitepaper = {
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

  type OldTokenomics = {
    id : Text;
    projectName : Text;
    totalSupply : Nat;
    decimals : Nat;
    burnPercentage : Nat;
    distribution : Text;
    owner : Text;
  };

  type OldRoadmap = {
    id : Text;
    projectName : Text;
    phases : [Text];
    timeline : Text;
    milestones : Text;
    owner : Text;
  };

  type OldMemeCoin = {
    id : Text;
    theme : Text;
    style : Text;
    suggestedName : Text;
    logoSvg : Text;
    owner : Text;
  };

  type OldWhitepaperValidation = {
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

  type OldTokenIdea = {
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

  type OldUserProfile = {
    name : Text;
    referralCount : Nat;
    rewardHistory : [Text];
    referralLink : Text;
    icpWalletAddress : Text;
    balance : Nat;
    isPremium : Bool;
    isPublic : Bool;
  };

  type OldReferral = {
    referrer : Text;
    referee : Text;
    timestamp : Nat;
    reward : Text;
  };

  type OldPayment = {
    id : Text;
    amount : Nat;
    sender : Text;
    timestamp : Nat;
    wallet1 : Text;
    wallet2 : Text;
    transactionHash : Text;
  };

  type OldTransaction = {
    id : Text;
    from : Text;
    to : Text;
    amount : Nat;
    timestamp : Nat;
    status : Text;
    transactionHash : Text;
  };

  type OldActor = {
    userProfiles : OrderedMap.Map<Principal, OldUserProfile>;
    whitepapers : OrderedMap.Map<Text, OldWhitepaper>;
    tokenomics : OrderedMap.Map<Text, OldTokenomics>;
    roadmaps : OrderedMap.Map<Text, OldRoadmap>;
    memeCoins : OrderedMap.Map<Text, OldMemeCoin>;
    whitepaperValidations : OrderedMap.Map<Text, OldWhitepaperValidation>;
    tokenIdeas : OrderedMap.Map<Text, OldTokenIdea>;
    referrals : OrderedMap.Map<Text, OldReferral>;
    payments : OrderedMap.Map<Text, OldPayment>;
    transactions : OrderedMap.Map<Text, OldTransaction>;
    guestCreationCounts : OrderedMap.Map<Text, Nat>;
    projectCounter : Nat;
  };

  // New types
  type NewWhitepaper = OldWhitepaper;
  type NewTokenomics = OldTokenomics;
  type NewRoadmap = OldRoadmap;
  type NewMemeCoin = OldMemeCoin;
  type NewWhitepaperValidation = OldWhitepaperValidation;
  type NewTokenIdea = OldTokenIdea;
  type NewUserProfile = OldUserProfile;
  type NewReferral = OldReferral;
  type NewPayment = OldPayment;
  type NewTransaction = OldTransaction;

  type AiModule = {
    id : Text;
    name : Text;
    description : Text;
    icon : Text;
    isPremium : Bool;
    isActive : Bool;
    createdAt : Nat;
    updatedAt : Nat;
  };

  type AiModuleResult = {
    id : Text;
    moduleId : Text;
    input : Text;
    output : Text;
    status : Text;
    createdAt : Nat;
    updatedAt : Nat;
    owner : Text;
  };

  type NewActor = {
    userProfiles : OrderedMap.Map<Principal, NewUserProfile>;
    whitepapers : OrderedMap.Map<Text, NewWhitepaper>;
    tokenomics : OrderedMap.Map<Text, NewTokenomics>;
    roadmaps : OrderedMap.Map<Text, NewRoadmap>;
    memeCoins : OrderedMap.Map<Text, NewMemeCoin>;
    whitepaperValidations : OrderedMap.Map<Text, NewWhitepaperValidation>;
    tokenIdeas : OrderedMap.Map<Text, NewTokenIdea>;
    referrals : OrderedMap.Map<Text, NewReferral>;
    payments : OrderedMap.Map<Text, NewPayment>;
    transactions : OrderedMap.Map<Text, NewTransaction>;
    guestCreationCounts : OrderedMap.Map<Text, Nat>;
    projectCounter : Nat;
    aiModules : OrderedMap.Map<Text, AiModule>;
    aiModuleResults : OrderedMap.Map<Text, AiModuleResult>;
  };

  public func run(old : OldActor) : NewActor {
    let textMap = OrderedMap.Make<Text>(Text.compare);

    {
      userProfiles = old.userProfiles;
      whitepapers = old.whitepapers;
      tokenomics = old.tokenomics;
      roadmaps = old.roadmaps;
      memeCoins = old.memeCoins;
      whitepaperValidations = old.whitepaperValidations;
      tokenIdeas = old.tokenIdeas;
      referrals = old.referrals;
      payments = old.payments;
      transactions = old.transactions;
      guestCreationCounts = old.guestCreationCounts;
      projectCounter = old.projectCounter;
      aiModules = textMap.empty<AiModule>();
      aiModuleResults = textMap.empty<AiModuleResult>();
    };
  };
};
