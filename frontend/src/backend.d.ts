import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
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
export interface TransformationOutput {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface AiModule {
    id: string;
    isPremium: boolean;
    icon: string;
    name: string;
    createdAt: bigint;
    description: string;
    isActive: boolean;
    updatedAt: bigint;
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
export interface http_header {
    value: string;
    name: string;
}
export interface http_request_result {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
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
export interface ShoppingItem {
    productName: string;
    currency: string;
    quantity: bigint;
    priceInCents: bigint;
    productDescription: string;
}
export interface TransformationInput {
    context: Uint8Array;
    response: http_request_result;
}
export interface Referral {
    reward: string;
    referrer: string;
    timestamp: bigint;
    referee: string;
}
export interface AiModuleResult {
    id: string;
    moduleId: string;
    status: string;
    output: string;
    owner: string;
    createdAt: bigint;
    updatedAt: bigint;
    input: string;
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
export interface StripeConfiguration {
    allowedCountries: Array<string>;
    secretKey: string;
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
export interface Roadmap {
    id: string;
    projectName: string;
    owner: string;
    phases: Array<string>;
    milestones: string;
    timeline: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createAiModule(name: string, description: string, icon: string, isPremium: boolean, isActive: boolean): Promise<string>;
    createAiModuleResult(moduleId: string, input: string, output: string, status: string): Promise<string>;
    createCheckoutSession(items: Array<ShoppingItem>, successUrl: string, cancelUrl: string): Promise<string>;
    createMemeCoin(theme: string, style: string, suggestedName: string, logoSvg: string): Promise<string>;
    createRoadmap(projectName: string, phases: Array<string>, timeline: string, milestones: string): Promise<string>;
    createTokenIdea(concept: string, tokenName: string, logoSvg: string, preliminaryTokenomics: string, roadmapOutline: string, whitepaperContent: string, bundleZip: string): Promise<string>;
    createTokenomics(projectName: string, totalSupply: bigint, decimals: bigint, burnPercentage: bigint, distribution: string): Promise<string>;
    createWhitepaper(projectName: string, tokenSymbol: string, purpose: string, utility: string, roadmap: string, teamDetails: string, content: string, isPremium: boolean): Promise<string>;
    createWhitepaperValidation(projectName: string, whitepaperContent: string, riskScore: bigint, suggestions: string, rewrittenSections: string, reportPdf: string, isPremium: boolean): Promise<string>;
    deleteAiModule(id: string): Promise<void>;
    deleteAiModuleResult(id: string): Promise<void>;
    deleteMemeCoin(id: string): Promise<void>;
    deleteRoadmap(id: string): Promise<void>;
    deleteTokenIdea(id: string): Promise<void>;
    deleteTokenomics(id: string): Promise<void>;
    deleteWhitepaper(id: string): Promise<void>;
    deleteWhitepaperValidation(id: string): Promise<void>;
    getAdminDashboard(): Promise<{
        totalReferrals: bigint;
        totalPayments: bigint;
        totalProjects: bigint;
    }>;
    getAiModule(id: string): Promise<AiModule | null>;
    getAiModuleResult(id: string): Promise<AiModuleResult | null>;
    getAllAiModuleResults(): Promise<Array<AiModuleResult>>;
    getAllAiModules(): Promise<Array<AiModule>>;
    getAllMemeCoins(): Promise<Array<MemeCoin>>;
    getAllRoadmaps(): Promise<Array<Roadmap>>;
    getAllTokenIdeas(): Promise<Array<TokenIdea>>;
    getAllTokenomics(): Promise<Array<Tokenomics>>;
    getAllWhitepaperValidations(): Promise<Array<WhitepaperValidation>>;
    getAllWhitepapers(): Promise<Array<Whitepaper>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getMemeCoin(id: string): Promise<MemeCoin | null>;
    getOfficialDepositAddresses(): Promise<{
        wallet1: string;
        wallet2: string;
    }>;
    getOfficialReferralLink(): Promise<string>;
    getPayments(): Promise<Array<Payment>>;
    getProjectCounter(): Promise<bigint>;
    getReferrals(): Promise<Array<Referral>>;
    getReferrerInfo(username: string): Promise<{
        referralLink: string;
        name: string;
    } | null>;
    getRoadmap(id: string): Promise<Roadmap | null>;
    getStripeSessionStatus(sessionId: string): Promise<StripeSessionStatus>;
    getTokenIdea(id: string): Promise<TokenIdea | null>;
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
    transform(input: TransformationInput): Promise<TransformationOutput>;
    updateAiModule(id: string, name: string, description: string, icon: string, isPremium: boolean, isActive: boolean): Promise<void>;
    withdrawIcp(toAccountIdentifier: string, amount: bigint): Promise<string>;
}
