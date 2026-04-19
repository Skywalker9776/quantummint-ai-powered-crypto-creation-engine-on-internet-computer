import type { Principal } from "@icp-sdk/core/principal";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useActor } from "./useActor";

// Type aliases — will be replaced when bindgen runs
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type UserProfile = any;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Whitepaper = any;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type WhitepaperValidation = any;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Tokenomics = any;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Roadmap = any;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type MemeCoin = any;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type TokenIdea = any;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Referral = any;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Payment = any;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Transaction = any;

// ─── User Profile ─────────────────────────────────────────────────────────────
export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();
  const query = useQuery<UserProfile | null>({
    queryKey: ["currentUserProfile"],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not available");
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });
  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error("Actor not available");
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["currentUserProfile"] });
    },
  });
}

// ─── ICP Transactions ─────────────────────────────────────────────────────────
export function useWithdrawIcp() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      toAccountIdentifier: string;
      amount: bigint;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.withdrawIcp(data.toAccountIdentifier, data.amount);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["currentUserProfile"] });
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
    },
  });
}

export function useGetTransactions() {
  const { actor, isFetching } = useActor();
  return useQuery<Transaction[]>({
    queryKey: ["transactions"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getTransactions();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useRecordTransaction() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      from: string;
      to: string;
      amount: bigint;
      status: string;
      transactionHash: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.recordTransaction(
        data.from,
        data.to,
        data.amount,
        data.status,
        data.transactionHash,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
    },
  });
}

export function useGetProjectCounter() {
  const { actor, isFetching } = useActor();
  return useQuery<bigint>({
    queryKey: ["projectCounter"],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.getProjectCounter();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 5000,
  });
}

// ─── Whitepapers ──────────────────────────────────────────────────────────────
export function useGetAllWhitepapers() {
  const { actor, isFetching } = useActor();
  return useQuery<Whitepaper[]>({
    queryKey: ["whitepapers"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllWhitepapers();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateWhitepaper() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      projectName: string;
      tokenSymbol: string;
      purpose: string;
      utility: string;
      roadmap: string;
      teamDetails: string;
      content: string;
      isPremium: boolean;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createWhitepaper(
        data.projectName,
        data.tokenSymbol,
        data.purpose,
        data.utility,
        data.roadmap,
        data.teamDetails,
        data.content,
        data.isPremium,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["whitepapers"] });
      queryClient.invalidateQueries({ queryKey: ["projectCounter"] });
    },
  });
}

// ─── Whitepaper Validation ────────────────────────────────────────────────────
export function useGetAllWhitepaperValidations() {
  const { actor, isFetching } = useActor();
  return useQuery<WhitepaperValidation[]>({
    queryKey: ["whitepaperValidations"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllWhitepaperValidations();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateWhitepaperValidation() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      projectName: string;
      whitepaperContent: string;
      riskScore: bigint;
      suggestions: string;
      rewrittenSections: string;
      reportPdf: string;
      isPremium: boolean;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createWhitepaperValidation(
        data.projectName,
        data.whitepaperContent,
        data.riskScore,
        data.suggestions,
        data.rewrittenSections,
        data.reportPdf,
        data.isPremium,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["whitepaperValidations"] });
      queryClient.invalidateQueries({ queryKey: ["projectCounter"] });
    },
  });
}

// ─── Token Ideas ──────────────────────────────────────────────────────────────
export function useGetAllTokenIdeas() {
  const { actor, isFetching } = useActor();
  return useQuery<TokenIdea[]>({
    queryKey: ["tokenIdeas"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllTokenIdeas();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateTokenIdea() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      concept: string;
      tokenName: string;
      logoSvg: string;
      preliminaryTokenomics: string;
      roadmapOutline: string;
      whitepaperContent: string;
      bundleZip: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createTokenIdea(
        data.concept,
        data.tokenName,
        data.logoSvg,
        data.preliminaryTokenomics,
        data.roadmapOutline,
        data.whitepaperContent,
        data.bundleZip,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tokenIdeas"] });
      queryClient.invalidateQueries({ queryKey: ["projectCounter"] });
    },
  });
}

// ─── Tokenomics ───────────────────────────────────────────────────────────────
export function useGetAllTokenomics() {
  const { actor, isFetching } = useActor();
  return useQuery<Tokenomics[]>({
    queryKey: ["tokenomics"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllTokenomics();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateTokenomics() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      projectName: string;
      totalSupply: bigint;
      decimals: bigint;
      burnPercentage: bigint;
      distribution: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createTokenomics(
        data.projectName,
        data.totalSupply,
        data.decimals,
        data.burnPercentage,
        data.distribution,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tokenomics"] });
      queryClient.invalidateQueries({ queryKey: ["projectCounter"] });
    },
  });
}

// ─── Roadmaps ─────────────────────────────────────────────────────────────────
export function useGetAllRoadmaps() {
  const { actor, isFetching } = useActor();
  return useQuery<Roadmap[]>({
    queryKey: ["roadmaps"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllRoadmaps();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateRoadmap() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      projectName: string;
      phases: string[];
      timeline: string;
      milestones: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createRoadmap(
        data.projectName,
        data.phases,
        data.timeline,
        data.milestones,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["roadmaps"] });
      queryClient.invalidateQueries({ queryKey: ["projectCounter"] });
    },
  });
}

// ─── MemeCoins ────────────────────────────────────────────────────────────────
export function useGetAllMemeCoins() {
  const { actor, isFetching } = useActor();
  return useQuery<MemeCoin[]>({
    queryKey: ["memecoins"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllMemeCoins();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateMemeCoin() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      theme: string;
      style: string;
      suggestedName: string;
      logoSvg: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createMemeCoin(
        data.theme,
        data.style,
        data.suggestedName,
        data.logoSvg,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["memecoins"] });
      queryClient.invalidateQueries({ queryKey: ["projectCounter"] });
    },
  });
}

// ─── Referrals & Payments ─────────────────────────────────────────────────────
export function useGetReferrals() {
  const { actor, isFetching } = useActor();
  return useQuery<Referral[]>({
    queryKey: ["referrals"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getReferrals();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useRecordReferral() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      referrerPrincipal: Principal;
      reward: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.recordReferral(
        data.referrerPrincipal.toString(),
        data.reward,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["referrals"] });
      queryClient.invalidateQueries({ queryKey: ["currentUserProfile"] });
    },
  });
}

export function useGetPayments() {
  const { actor, isFetching } = useActor();
  return useQuery<Payment[]>({
    queryKey: ["payments"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getPayments();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useRecordPayment() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: { amount: bigint; transactionHash: string }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.recordPayment(data.amount, data.transactionHash);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["payments"] });
    },
  });
}

export function useGetAdminDashboard() {
  const { actor, isFetching } = useActor();
  return useQuery<{
    totalReferrals: bigint;
    totalPayments: bigint;
    totalProjects: bigint;
  }>({
    queryKey: ["adminDashboard"],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not available");
      return actor.getAdminDashboard();
    },
    enabled: !!actor && !isFetching,
  });
}

// ─── Quantum Feature: Token Economy Simulator ─────────────────────────────────
export function useGetAllTokenSimulations() {
  const { actor, isFetching } = useActor();
  return useQuery<Record<string, unknown>[]>({
    queryKey: ["tokenSimulations"],
    queryFn: async () => {
      if (!actor) return [];
      return (
        actor as Record<string, (...args: unknown[]) => unknown>
      ).getAllTokenSimulations() as Promise<Record<string, unknown>[]>;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateTokenSimulation() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: Record<string, unknown>) => {
      if (!actor) throw new Error("Actor not available");
      return (
        actor as Record<string, (...args: unknown[]) => unknown>
      ).createTokenSimulation(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tokenSimulations"] });
      queryClient.invalidateQueries({ queryKey: ["projectCounter"] });
    },
  });
}

export function useDeleteTokenSimulation() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Actor not available");
      return (
        actor as Record<string, (...args: unknown[]) => unknown>
      ).deleteTokenSimulation(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tokenSimulations"] });
    },
  });
}

// ─── Quantum Feature: DAO Architecture ───────────────────────────────────────
export function useGetAllDaoArchitectures() {
  const { actor, isFetching } = useActor();
  return useQuery<Record<string, unknown>[]>({
    queryKey: ["daoArchitectures"],
    queryFn: async () => {
      if (!actor) return [];
      return (
        actor as Record<string, (...args: unknown[]) => unknown>
      ).getAllDaoArchitectures() as Promise<Record<string, unknown>[]>;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateDaoArchitecture() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: Record<string, unknown>) => {
      if (!actor) throw new Error("Actor not available");
      return (
        actor as Record<string, (...args: unknown[]) => unknown>
      ).createDaoArchitecture(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["daoArchitectures"] });
      queryClient.invalidateQueries({ queryKey: ["projectCounter"] });
    },
  });
}

export function useDeleteDaoArchitecture() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Actor not available");
      return (
        actor as Record<string, (...args: unknown[]) => unknown>
      ).deleteDaoArchitecture(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["daoArchitectures"] });
    },
  });
}

// ─── Quantum Feature: Neural Branding ─────────────────────────────────────────
export function useGetAllNeuralBrands() {
  const { actor, isFetching } = useActor();
  return useQuery<Record<string, unknown>[]>({
    queryKey: ["neuralBrands"],
    queryFn: async () => {
      if (!actor) return [];
      return (
        actor as Record<string, (...args: unknown[]) => unknown>
      ).getAllNeuralBrands() as Promise<Record<string, unknown>[]>;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateNeuralBrand() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: Record<string, unknown>) => {
      if (!actor) throw new Error("Actor not available");
      return (
        actor as Record<string, (...args: unknown[]) => unknown>
      ).createNeuralBrand(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["neuralBrands"] });
      queryClient.invalidateQueries({ queryKey: ["projectCounter"] });
    },
  });
}

export function useDeleteNeuralBrand() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Actor not available");
      return (
        actor as Record<string, (...args: unknown[]) => unknown>
      ).deleteNeuralBrand(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["neuralBrands"] });
    },
  });
}

// ─── Quantum Feature: Compliance ──────────────────────────────────────────────
export function useGetAllComplianceReports() {
  const { actor, isFetching } = useActor();
  return useQuery<Record<string, unknown>[]>({
    queryKey: ["complianceReports"],
    queryFn: async () => {
      if (!actor) return [];
      return (
        actor as Record<string, (...args: unknown[]) => unknown>
      ).getAllComplianceReports() as Promise<Record<string, unknown>[]>;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateComplianceReport() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: Record<string, unknown>) => {
      if (!actor) throw new Error("Actor not available");
      return (
        actor as Record<string, (...args: unknown[]) => unknown>
      ).createComplianceReport(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["complianceReports"] });
      queryClient.invalidateQueries({ queryKey: ["projectCounter"] });
    },
  });
}

export function useDeleteComplianceReport() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Actor not available");
      return (
        actor as Record<string, (...args: unknown[]) => unknown>
      ).deleteComplianceReport(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["complianceReports"] });
    },
  });
}

// ─── Quantum Feature: Investor Sentiment ──────────────────────────────────────
export function useGetAllInvestorSentiments() {
  const { actor, isFetching } = useActor();
  return useQuery<Record<string, unknown>[]>({
    queryKey: ["investorSentiments"],
    queryFn: async () => {
      if (!actor) return [];
      return (
        actor as Record<string, (...args: unknown[]) => unknown>
      ).getAllInvestorSentiments() as Promise<Record<string, unknown>[]>;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateInvestorSentiment() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: Record<string, unknown>) => {
      if (!actor) throw new Error("Actor not available");
      return (
        actor as Record<string, (...args: unknown[]) => unknown>
      ).createInvestorSentiment(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["investorSentiments"] });
      queryClient.invalidateQueries({ queryKey: ["projectCounter"] });
    },
  });
}

export function useDeleteInvestorSentiment() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Actor not available");
      return (
        actor as Record<string, (...args: unknown[]) => unknown>
      ).deleteInvestorSentiment(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["investorSentiments"] });
    },
  });
}

// ─── Quantum Feature: Knowledge Graph ─────────────────────────────────────────
export function useGetAllKnowledgeGraphs() {
  const { actor, isFetching } = useActor();
  return useQuery<Record<string, unknown>[]>({
    queryKey: ["knowledgeGraphs"],
    queryFn: async () => {
      if (!actor) return [];
      return (
        actor as Record<string, (...args: unknown[]) => unknown>
      ).getAllKnowledgeGraphs() as Promise<Record<string, unknown>[]>;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateKnowledgeGraph() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: Record<string, unknown>) => {
      if (!actor) throw new Error("Actor not available");
      return (
        actor as Record<string, (...args: unknown[]) => unknown>
      ).createKnowledgeGraph(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["knowledgeGraphs"] });
      queryClient.invalidateQueries({ queryKey: ["projectCounter"] });
    },
  });
}

export function useDeleteKnowledgeGraph() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Actor not available");
      return (
        actor as Record<string, (...args: unknown[]) => unknown>
      ).deleteKnowledgeGraph(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["knowledgeGraphs"] });
    },
  });
}

// ─── Quantum Feature: NFT Governance ──────────────────────────────────────────
export function useGetAllNftGovernances() {
  const { actor, isFetching } = useActor();
  return useQuery<Record<string, unknown>[]>({
    queryKey: ["nftGovernances"],
    queryFn: async () => {
      if (!actor) return [];
      return (
        actor as Record<string, (...args: unknown[]) => unknown>
      ).getAllNftGovernances() as Promise<Record<string, unknown>[]>;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateNftGovernance() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: Record<string, unknown>) => {
      if (!actor) throw new Error("Actor not available");
      return (
        actor as Record<string, (...args: unknown[]) => unknown>
      ).createNftGovernance(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["nftGovernances"] });
      queryClient.invalidateQueries({ queryKey: ["projectCounter"] });
    },
  });
}

export function useDeleteNftGovernance() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Actor not available");
      return (
        actor as Record<string, (...args: unknown[]) => unknown>
      ).deleteNftGovernance(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["nftGovernances"] });
    },
  });
}

// ─── Quantum Feature: Parallel Generator ──────────────────────────────────────
export function useGetAllParallelProjects() {
  const { actor, isFetching } = useActor();
  return useQuery<Record<string, unknown>[]>({
    queryKey: ["parallelProjects"],
    queryFn: async () => {
      if (!actor) return [];
      return (
        actor as Record<string, (...args: unknown[]) => unknown>
      ).getAllParallelProjects() as Promise<Record<string, unknown>[]>;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateParallelProject() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: Record<string, unknown>) => {
      if (!actor) throw new Error("Actor not available");
      return (
        actor as Record<string, (...args: unknown[]) => unknown>
      ).createParallelProject(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["parallelProjects"] });
      queryClient.invalidateQueries({ queryKey: ["projectCounter"] });
    },
  });
}

export function useDeleteParallelProject() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Actor not available");
      return (
        actor as Record<string, (...args: unknown[]) => unknown>
      ).deleteParallelProject(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["parallelProjects"] });
    },
  });
}

// ─── Quantum Feature: Launch Protocol ─────────────────────────────────────────
export function useGetAllLaunchProtocols() {
  const { actor, isFetching } = useActor();
  return useQuery<Record<string, unknown>[]>({
    queryKey: ["launchProtocols"],
    queryFn: async () => {
      if (!actor) return [];
      return (
        actor as Record<string, (...args: unknown[]) => unknown>
      ).getAllLaunchProtocols() as Promise<Record<string, unknown>[]>;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateLaunchProtocol() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: Record<string, unknown>) => {
      if (!actor) throw new Error("Actor not available");
      return (
        actor as Record<string, (...args: unknown[]) => unknown>
      ).createLaunchProtocol(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["launchProtocols"] });
      queryClient.invalidateQueries({ queryKey: ["projectCounter"] });
    },
  });
}

export function useDeleteLaunchProtocol() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Actor not available");
      return (
        actor as Record<string, (...args: unknown[]) => unknown>
      ).deleteLaunchProtocol(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["launchProtocols"] });
    },
  });
}

// ─── Quantum Feature: Adaptive Whitepaper ─────────────────────────────────────
export function useGetAllAdaptiveWhitepapers() {
  const { actor, isFetching } = useActor();
  return useQuery<Record<string, unknown>[]>({
    queryKey: ["adaptiveWhitepapers"],
    queryFn: async () => {
      if (!actor) return [];
      return (
        actor as Record<string, (...args: unknown[]) => unknown>
      ).getAllAdaptiveWhitepapers() as Promise<Record<string, unknown>[]>;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateAdaptiveWhitepaper() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: Record<string, unknown>) => {
      if (!actor) throw new Error("Actor not available");
      return (
        actor as Record<string, (...args: unknown[]) => unknown>
      ).createAdaptiveWhitepaper(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["adaptiveWhitepapers"] });
      queryClient.invalidateQueries({ queryKey: ["projectCounter"] });
    },
  });
}

export function useDeleteAdaptiveWhitepaper() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Actor not available");
      return (
        actor as Record<string, (...args: unknown[]) => unknown>
      ).deleteAdaptiveWhitepaper(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["adaptiveWhitepapers"] });
    },
  });
}
