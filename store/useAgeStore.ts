import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AgeStore {
  verified: boolean;
  denied: boolean;
  verify: () => void;
  deny: () => void;
  reset: () => void;
}

export const useAgeStore = create<AgeStore>()(
  persist(
    (set) => ({
      verified: false,
      denied: false,

      verify: () => set({ verified: true, denied: false }),
      deny: () => set({ denied: true, verified: false }),
      reset: () => set({ verified: false, denied: false }),
    }),
    {
      name: "age-verification",
    }
  )
);
