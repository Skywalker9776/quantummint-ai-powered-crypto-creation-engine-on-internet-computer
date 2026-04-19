import {
  createActorWithConfig,
  useActor as useActorBase,
} from "@caffeineai/core-infrastructure";
import { createActor } from "../backend";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyActor = any;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function createBackendActor(): Promise<AnyActor> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return createActorWithConfig(createActor as any);
}

export function useActor(): { actor: AnyActor; isFetching: boolean } {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return useActorBase(createBackendActor as any) as {
    actor: AnyActor;
    isFetching: boolean;
  };
}
