import { create } from "zustand";

export type DivisionMode = "all" | "business" | "academic";

interface AppState {
  scrollProgress: number;
  setScrollProgress: (progress: number) => void;

  // Division switcher: "all" (unified showcase), "business" (Enterprise/SMB), "academic" (Engineering R&D)
  divisionMode: DivisionMode;
  setDivisionMode: (mode: DivisionMode) => void;

  // Active academic/engineering service index (0..6)
  activeService: number;
  setActiveService: (idx: number) => void;

  // Active business solution index (0..11)
  activeSolution: number;
  setActiveSolution: (idx: number) => void;

  hoveredService: number | null;
  setHoveredService: (idx: number | null) => void;

  boltPulseTrigger: number;
  triggerBoltPulse: () => void;

  // Interactive Contact Picker Modal
  contactModalOpen: boolean;
  contactModalContext: string | null;
  openContactModal: (context?: string) => void;
  closeContactModal: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  scrollProgress: 0,
  setScrollProgress: (scrollProgress) => set({ scrollProgress }),

  divisionMode: "all",
  setDivisionMode: (divisionMode) => set({ divisionMode }),

  activeService: 0,
  setActiveService: (activeService) => set({ activeService }),

  activeSolution: 0,
  setActiveSolution: (activeSolution) => set({ activeSolution }),

  hoveredService: null,
  setHoveredService: (hoveredService) => set({ hoveredService }),

  boltPulseTrigger: 0,
  triggerBoltPulse: () =>
    set((state) => ({ boltPulseTrigger: state.boltPulseTrigger + 1 })),

  contactModalOpen: false,
  contactModalContext: null,
  openContactModal: (context) =>
    set({ contactModalOpen: true, contactModalContext: context ?? null }),
  closeContactModal: () =>
    set({ contactModalOpen: false, contactModalContext: null }),
}));
