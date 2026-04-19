import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface IdeaThread {
    viabilityScore: bigint;
    summary: string;
    differentiator: string;
    niche: string;
    tokenName: string;
    threadId: bigint;
}
export interface WhitepaperAdaptation {
    changeType: string;
    date: bigint;
    section: string;
    reason: string;
}
export interface ParallelProject {
    id: string;
    concept: string;
    selectedThread: bigint;
    userId: Principal;
    createdAt: bigint;
    threads: Array<IdeaThread>;
    mergedOutput: string;
}
export interface DaoArchitectureParams {
    governanceModel: string;
    projectName: string;
    smartContractPolicies: Array<string>;
    votingMechanism: string;
    treasuryLogic: string;
    quorumThreshold: bigint;
    roles: Array<DaoRole>;
}
export interface InvestorSentiment {
    id: string;
    keyFactors: Array<SentimentFactor>;
    overallScore: bigint;
    prediction: string;
    userId: Principal;
    createdAt: bigint;
    bearishPercent: bigint;
    neutralPercent: bigint;
    bullishPercent: bigint;
    tokenName: string;
}
export interface TokenSimulation {
    id: string;
    liquidityPercent: number;
    burnRate: number;
    projections: Array<SimulationPoint>;
    userId: Principal;
    createdAt: bigint;
    totalSupply: bigint;
    stakingRate: number;
    initialPrice: number;
    tokenName: string;
}
export interface NftTier {
    votingPower: bigint;
    tier: string;
    unlocks: string;
    supply: bigint;
}
export interface DaoRole {
    permissions: Array<string>;
    name: string;
    votingWeight: bigint;
}
export interface Transaction {
    id: string;
    to: string;
    status: string;
    transactionHash: string;
    from: string;
    timestamp: bigint;
    amount: bigint;
}
export interface InvestorSentimentParams {
    keyFactors: Array<SentimentFactor>;
    overallScore: bigint;
    prediction: string;
    bearishPercent: bigint;
    neutralPercent: bigint;
    bullishPercent: bigint;
    tokenName: string;
}
export interface SimulationPoint {
    month: bigint;
    marketCap: number;
    liquidityPool: number;
    holders: bigint;
    price: number;
}
export interface GraphNode {
    id: string;
    nodeLabel: string;
    size: bigint;
    type: string;
}
export interface ComplianceItem {
    status: string;
    description: string;
    category: string;
    severity: string;
}
export interface SentimentFactor {
    weight: bigint;
    impact: string;
    factor: string;
}
export interface Referral {
    reward: string;
    referrer: string;
    timestamp: bigint;
    referee: string;
}
export interface NftGovernance {
    id: string;
    projectName: string;
    nftTiers: Array<NftTier>;
    userId: Principal;
    createdAt: bigint;
    deploymentStatus: string;
    votingRights: Array<VotingRight>;
    milestones: Array<Milestone>;
}
export interface MemeCoin {
    id: string;
    theme: string;
    owner: string;
    style: string;
    logoSvg: string;
    suggestedName: string;
}
export type StripeSessionStatus = {
    __kind__: "completed";
    completed: {
        userPrincipal?: string;
        response: string;
    };
} | {
    __kind__: "failed";
    failed: {
        error: string;
    };
};
export interface StripeConfiguration {
    allowedCountries: Array<string>;
    secretKey: string;
}
export interface ComplianceReport {
    id: string;
    complianceItems: Array<ComplianceItem>;
    amlStatus: string;
    projectName: string;
    userId: Principal;
    recommendations: Array<string>;
    createdAt: bigint;
    jurisdiction: string;
    kycStatus: string;
    riskScore: bigint;
}
export interface Roadmap {
    id: string;
    projectName: string;
    owner: string;
    phases: Array<string>;
    milestones: string;
    timeline: string;
}
export interface Tokenomics {
    id: string;
    decimals: bigint;
    projectName: string;
    owner: string;
    totalSupply: bigint;
    distribution: string;
    burnPercentage: bigint;
}
export interface SimulationParams {
    liquidityPercent: number;
    burnRate: number;
    totalSupply: bigint;
    stakingRate: number;
    initialPrice: number;
    tokenName: string;
}
export interface ComplianceReportParams {
    complianceItems: Array<ComplianceItem>;
    amlStatus: string;
    projectName: string;
    recommendations: Array<string>;
    jurisdiction: string;
    kycStatus: string;
    riskScore: bigint;
}
export interface Whitepaper {
    id: string;
    roadmap: string;
    teamDetails: string;
    content: string;
    utility: string;
    projectName: string;
    owner: string;
    isPremium: boolean;
    tokenSymbol: string;
    purpose: string;
}
export interface DaoArchitecture {
    id: string;
    governanceModel: string;
    projectName: string;
    smartContractPolicies: Array<string>;
    votingMechanism: string;
    userId: Principal;
    createdAt: bigint;
    treasuryLogic: string;
    quorumThreshold: bigint;
    roles: Array<DaoRole>;
}
export interface KnowledgeGraph {
    id: string;
    userId: Principal;
    createdAt: bigint;
    competitorCount: bigint;
    edges: Array<GraphEdge>;
    marketPosition: string;
    niche: string;
    nodes: Array<GraphNode>;
    tokenName: string;
}
export interface GraphEdge {
    weight: bigint;
    source: string;
    target: string;
    edgeLabel: string;
}
export interface Payment {
    id: string;
    transactionHash: string;
    sender: string;
    wallet1: string;
    wallet2: string;
    timestamp: bigint;
    amount: bigint;
}
export interface VotingRight {
    action: string;
    requiredTier: string;
    quorum: bigint;
}
export interface Milestone {
    id: string;
    title: string;
    description: string;
    nftReward: string;
    completionCriteria: string;
}
export interface LaunchStage {
    status: string;
    tasks: Array<string>;
    title: string;
    stage: bigint;
    estimatedDays: bigint;
}
export interface LaunchProtocolParams {
    stages: Array<LaunchStage>;
    estimatedLaunchDate: string;
    marketingPlan: string;
    automationStatus: string;
    tokenName: string;
    symbol: string;
}
export interface AdaptiveWhitepaperParams {
    content: string;
    projectName: string;
    regulatoryVersion: string;
    adaptations: Array<WhitepaperAdaptation>;
    symbol: string;
}
export interface TokenIdea {
    id: string;
    preliminaryTokenomics: string;
    concept: string;
    bundleZip: string;
    owner: string;
    logoSvg: string;
    tokenName: string;
    roadmapOutline: string;
    whitepaperContent: string;
}
export interface AdaptiveWhitepaper {
    id: string;
    content: string;
    projectName: string;
    regulatoryVersion: string;
    userId: Principal;
    createdAt: bigint;
    lastUpdated: bigint;
    adaptations: Array<WhitepaperAdaptation>;
    symbol: string;
}
export interface ShoppingItem {
    productName: string;
    currency: string;
    quantity: bigint;
    priceInCents: bigint;
    productDescription: string;
}
export interface NeuralBrandParams {
    sentiment: string;
    style: string;
    logoSvg: string;
    colorPalette: Array<string>;
    tokenName: string;
    evolutionStage: bigint;
    brandVoice: string;
}
export interface KnowledgeGraphParams {
    competitorCount: bigint;
    edges: Array<GraphEdge>;
    marketPosition: string;
    niche: string;
    nodes: Array<GraphNode>;
    tokenName: string;
}
export interface NeuralBrand {
    id: string;
    userId: Principal;
    createdAt: bigint;
    sentiment: string;
    style: string;
    logoSvg: string;
    colorPalette: Array<string>;
    tokenName: string;
    evolutionStage: bigint;
    brandVoice: string;
}
export interface NftGovernanceParams {
    projectName: string;
    nftTiers: Array<NftTier>;
    deploymentStatus: string;
    votingRights: Array<VotingRight>;
    milestones: Array<Milestone>;
}
export interface WhitepaperValidation {
    id: string;
    reportPdf: string;
    suggestions: string;
    projectName: string;
    owner: string;
    isPremium: boolean;
    rewrittenSections: string;
    riskScore: bigint;
    whitepaperContent: string;
}
export interface ParallelProjectParams {
    concept: string;
    selectedThread: bigint;
    threads: Array<IdeaThread>;
    mergedOutput: string;
}
export interface UserProfile {
    referralLink: string;
    balance: bigint;
    icpWalletAddress: string;
    isPremium: boolean;
    rewardHistory: Array<string>;
    name: string;
    referralCount: bigint;
    isPublic: boolean;
}
export interface LaunchProtocol {
    id: string;
    stages: Array<LaunchStage>;
    estimatedLaunchDate: string;
    marketingPlan: string;
    userId: Principal;
    createdAt: bigint;
    automationStatus: string;
    tokenName: string;
    symbol: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createAdaptiveWhitepaper(params: AdaptiveWhitepaperParams): Promise<{
        __kind__: "ok";
        ok: AdaptiveWhitepaper;
    } | {
        __kind__: "err";
        err: string;
    }>;
    createCheckoutSession(_items: Array<ShoppingItem>, _successUrl: string, _cancelUrl: string): Promise<string>;
    createComplianceReport(params: ComplianceReportParams): Promise<{
        __kind__: "ok";
        ok: ComplianceReport;
    } | {
        __kind__: "err";
        err: string;
    }>;
    createDaoArchitecture(params: DaoArchitectureParams): Promise<{
        __kind__: "ok";
        ok: DaoArchitecture;
    } | {
        __kind__: "err";
        err: string;
    }>;
    createInvestorSentiment(params: InvestorSentimentParams): Promise<{
        __kind__: "ok";
        ok: InvestorSentiment;
    } | {
        __kind__: "err";
        err: string;
    }>;
    createKnowledgeGraph(params: KnowledgeGraphParams): Promise<{
        __kind__: "ok";
        ok: KnowledgeGraph;
    } | {
        __kind__: "err";
        err: string;
    }>;
    createLaunchProtocol(params: LaunchProtocolParams): Promise<{
        __kind__: "ok";
        ok: LaunchProtocol;
    } | {
        __kind__: "err";
        err: string;
    }>;
    createMemeCoin(theme: string, style: string, suggestedName: string, logoSvg: string): Promise<string>;
    createNeuralBrand(params: NeuralBrandParams): Promise<{
        __kind__: "ok";
        ok: NeuralBrand;
    } | {
        __kind__: "err";
        err: string;
    }>;
    createNftGovernance(params: NftGovernanceParams): Promise<{
        __kind__: "ok";
        ok: NftGovernance;
    } | {
        __kind__: "err";
        err: string;
    }>;
    createParallelProject(params: ParallelProjectParams): Promise<{
        __kind__: "ok";
        ok: ParallelProject;
    } | {
        __kind__: "err";
        err: string;
    }>;
    createRoadmap(projectName: string, phases: Array<string>, timeline: string, milestones: string): Promise<string>;
    createTokenIdea(concept: string, tokenName: string, logoSvg: string, preliminaryTokenomics: string, roadmapOutline: string, whitepaperContent: string, bundleZip: string): Promise<string>;
    createTokenSimulation(params: SimulationParams): Promise<{
        __kind__: "ok";
        ok: TokenSimulation;
    } | {
        __kind__: "err";
        err: string;
    }>;
    createTokenomics(projectName: string, totalSupply: bigint, decimals: bigint, burnPercentage: bigint, distribution: string): Promise<string>;
    createWhitepaper(projectName: string, tokenSymbol: string, purpose: string, utility: string, roadmap: string, teamDetails: string, content: string, isPremium: boolean): Promise<string>;
    createWhitepaperValidation(projectName: string, whitepaperContent: string, riskScore: bigint, suggestions: string, rewrittenSections: string, reportPdf: string, isPremium: boolean): Promise<string>;
    deleteAdaptiveWhitepaper(id: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    deleteComplianceReport(id: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    deleteDaoArchitecture(id: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    deleteInvestorSentiment(id: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    deleteKnowledgeGraph(id: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    deleteLaunchProtocol(id: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    deleteMemeCoin(id: string): Promise<void>;
    deleteNeuralBrand(id: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    deleteNftGovernance(id: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    deleteParallelProject(id: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    deleteRoadmap(id: string): Promise<void>;
    deleteTokenIdea(id: string): Promise<void>;
    deleteTokenSimulation(id: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    deleteTokenomics(id: string): Promise<void>;
    deleteWhitepaper(id: string): Promise<void>;
    deleteWhitepaperValidation(id: string): Promise<void>;
    getAdaptiveWhitepaper(id: string): Promise<AdaptiveWhitepaper | null>;
    getAdminDashboard(): Promise<{
        totalReferrals: bigint;
        totalPayments: bigint;
        totalProjects: bigint;
    }>;
    getAllAdaptiveWhitepapers(): Promise<Array<AdaptiveWhitepaper>>;
    getAllComplianceReports(): Promise<Array<ComplianceReport>>;
    getAllDaoArchitectures(): Promise<Array<DaoArchitecture>>;
    getAllInvestorSentiments(): Promise<Array<InvestorSentiment>>;
    getAllKnowledgeGraphs(): Promise<Array<KnowledgeGraph>>;
    getAllLaunchProtocols(): Promise<Array<LaunchProtocol>>;
    getAllMemeCoins(): Promise<Array<MemeCoin>>;
    getAllNeuralBrands(): Promise<Array<NeuralBrand>>;
    getAllNftGovernances(): Promise<Array<NftGovernance>>;
    getAllParallelProjects(): Promise<Array<ParallelProject>>;
    getAllRoadmaps(): Promise<Array<Roadmap>>;
    getAllTokenIdeas(): Promise<Array<TokenIdea>>;
    getAllTokenSimulations(): Promise<Array<TokenSimulation>>;
    getAllTokenomics(): Promise<Array<Tokenomics>>;
    getAllWhitepaperValidations(): Promise<Array<WhitepaperValidation>>;
    getAllWhitepapers(): Promise<Array<Whitepaper>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getComplianceReport(id: string): Promise<ComplianceReport | null>;
    getDaoArchitecture(id: string): Promise<DaoArchitecture | null>;
    getInvestorSentiment(id: string): Promise<InvestorSentiment | null>;
    getKnowledgeGraph(id: string): Promise<KnowledgeGraph | null>;
    getLaunchProtocol(id: string): Promise<LaunchProtocol | null>;
    getMemeCoin(id: string): Promise<MemeCoin | null>;
    getNeuralBrand(id: string): Promise<NeuralBrand | null>;
    getNftGovernance(id: string): Promise<NftGovernance | null>;
    getOfficialDepositAddresses(): Promise<{
        wallet1: string;
        wallet2: string;
    }>;
    getOfficialReferralLink(): Promise<string>;
    getParallelProject(id: string): Promise<ParallelProject | null>;
    getPayments(): Promise<Array<Payment>>;
    getProjectCounter(): Promise<bigint>;
    getReferrals(): Promise<Array<Referral>>;
    getReferrerInfo(username: string): Promise<{
        referralLink: string;
        name: string;
    } | null>;
    getRoadmap(id: string): Promise<Roadmap | null>;
    getStripeSessionStatus(_sessionId: string): Promise<StripeSessionStatus>;
    getTokenIdea(id: string): Promise<TokenIdea | null>;
    getTokenSimulation(id: string): Promise<TokenSimulation | null>;
    getTokenomics(id: string): Promise<Tokenomics | null>;
    getTransactionHistory(accountIdentifier: string): Promise<Array<Transaction>>;
    getTransactions(): Promise<Array<Transaction>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    getWhitepaper(id: string): Promise<Whitepaper | null>;
    getWhitepaperValidation(id: string): Promise<WhitepaperValidation | null>;
    initializeAccessControl(): Promise<void>;
    isCallerAdmin(): Promise<boolean>;
    isStripeConfigured(): Promise<boolean>;
    recordPayment(amount: bigint, transactionHash: string): Promise<void>;
    recordReferral(referrerPrincipal: string, reward: string): Promise<void>;
    recordTransaction(from: string, to: string, amount: bigint, status: string, transactionHash: string): Promise<void>;
    resetGuestRateLimits(): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    setStripeConfiguration(config: StripeConfiguration): Promise<void>;
    withdrawIcp(toAccountIdentifier: string, amount: bigint): Promise<string>;
}
