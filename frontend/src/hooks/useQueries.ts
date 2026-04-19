import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { UserProfile, Whitepaper, WhitepaperValidation, Tokenomics, Roadmap, MemeCoin, TokenIdea, Referral, Payment, Transaction } from '../backend';
import { Principal } from '@icp-sdk/core/principal';

// User Profile Queries
export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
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
      if (!actor) throw new Error('Actor not available');
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}

// Withdraw ICP
export function useWithdrawIcp() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { toAccountIdentifier: string; amount: bigint }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.withdrawIcp(data.toAccountIdentifier, data.amount);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
      queryClient.invalidateQueries({ queryKey: ['transactions'] });
    },
  });
}

// Get All Transactions
export function useGetTransactions() {
  const { actor, isFetching } = useActor();

  return useQuery<Transaction[]>({
    queryKey: ['transactions'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getTransactions();
    },
    enabled: !!actor && !isFetching,
  });
}

// Record Transaction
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
      if (!actor) throw new Error('Actor not available');
      return actor.recordTransaction(
        data.from,
        data.to,
        data.amount,
        data.status,
        data.transactionHash
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['transactions'] });
    },
  });
}

// Project Counter Query
export function useGetProjectCounter() {
  const { actor, isFetching } = useActor();

  return useQuery<bigint>({
    queryKey: ['projectCounter'],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.getProjectCounter();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 5000,
  });
}

// Whitepaper Queries
export function useGetAllWhitepapers() {
  const { actor, isFetching } = useActor();

  return useQuery<Whitepaper[]>({
    queryKey: ['whitepapers'],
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
      if (!actor) throw new Error('Actor not available');
      return actor.createWhitepaper(
        data.projectName,
        data.tokenSymbol,
        data.purpose,
        data.utility,
        data.roadmap,
        data.teamDetails,
        data.content,
        data.isPremium
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['whitepapers'] });
      queryClient.invalidateQueries({ queryKey: ['projectCounter'] });
    },
  });
}

// Whitepaper Validation Queries (New V4)
export function useGetAllWhitepaperValidations() {
  const { actor, isFetching } = useActor();

  return useQuery<WhitepaperValidation[]>({
    queryKey: ['whitepaperValidations'],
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
      if (!actor) throw new Error('Actor not available');
      return actor.createWhitepaperValidation(
        data.projectName,
        data.whitepaperContent,
        data.riskScore,
        data.suggestions,
        data.rewrittenSections,
        data.reportPdf,
        data.isPremium
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['whitepaperValidations'] });
      queryClient.invalidateQueries({ queryKey: ['projectCounter'] });
    },
  });
}

// Token Idea Queries (New V4)
export function useGetAllTokenIdeas() {
  const { actor, isFetching } = useActor();

  return useQuery<TokenIdea[]>({
    queryKey: ['tokenIdeas'],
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
      if (!actor) throw new Error('Actor not available');
      return actor.createTokenIdea(
        data.concept,
        data.tokenName,
        data.logoSvg,
        data.preliminaryTokenomics,
        data.roadmapOutline,
        data.whitepaperContent,
        data.bundleZip
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tokenIdeas'] });
      queryClient.invalidateQueries({ queryKey: ['projectCounter'] });
    },
  });
}

// Tokenomics Queries
export function useGetAllTokenomics() {
  const { actor, isFetching } = useActor();

  return useQuery<Tokenomics[]>({
    queryKey: ['tokenomics'],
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
      if (!actor) throw new Error('Actor not available');
      return actor.createTokenomics(
        data.projectName,
        data.totalSupply,
        data.decimals,
        data.burnPercentage,
        data.distribution
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tokenomics'] });
      queryClient.invalidateQueries({ queryKey: ['projectCounter'] });
    },
  });
}

// Roadmap Queries
export function useGetAllRoadmaps() {
  const { actor, isFetching } = useActor();

  return useQuery<Roadmap[]>({
    queryKey: ['roadmaps'],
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
      if (!actor) throw new Error('Actor not available');
      return actor.createRoadmap(
        data.projectName,
        data.phases,
        data.timeline,
        data.milestones
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['roadmaps'] });
      queryClient.invalidateQueries({ queryKey: ['projectCounter'] });
    },
  });
}

// MemeCoin Queries
export function useGetAllMemeCoins() {
  const { actor, isFetching } = useActor();

  return useQuery<MemeCoin[]>({
    queryKey: ['memecoins'],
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
      if (!actor) throw new Error('Actor not available');
      return actor.createMemeCoin(
        data.theme,
        data.style,
        data.suggestedName,
        data.logoSvg
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['memecoins'] });
      queryClient.invalidateQueries({ queryKey: ['projectCounter'] });
    },
  });
}

// Referral Queries
export function useGetReferrals() {
  const { actor, isFetching } = useActor();

  return useQuery<Referral[]>({
    queryKey: ['referrals'],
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
    mutationFn: async (data: { referrerPrincipal: Principal; reward: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.recordReferral(data.referrerPrincipal.toString(), data.reward);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['referrals'] });
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}

// Payment Queries
export function useGetPayments() {
  const { actor, isFetching } = useActor();

  return useQuery<Payment[]>({
    queryKey: ['payments'],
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
      if (!actor) throw new Error('Actor not available');
      return actor.recordPayment(data.amount, data.transactionHash);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['payments'] });
    },
  });
}

// Admin Dashboard Query
export function useGetAdminDashboard() {
  const { actor, isFetching } = useActor();

  return useQuery<{
    totalReferrals: bigint;
    totalPayments: bigint;
    totalProjects: bigint;
  }>({
    queryKey: ['adminDashboard'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getAdminDashboard();
    },
    enabled: !!actor && !isFetching,
  });
}
