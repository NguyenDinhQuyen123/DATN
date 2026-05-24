import { create } from "zustand";

type SidebarStore = {
  admin: { isOpen: boolean; width: number; collapsedWidth: number };
  dashboard: { isOpen: boolean; width: number; collapsedWidth: number };
  toggleAdmin: () => void;
  toggleDashboard: () => void;
  setAdminOpen: (open: boolean) => void;
  setDashboardOpen: (open: boolean) => void;
};

export const useSidebarStore = create<SidebarStore>((set) => ({
  admin: { isOpen: true, width: 256, collapsedWidth: 80 },
  dashboard: { isOpen: false, width: 90, collapsedWidth: 60 },
  toggleAdmin: () =>
    set((s) => ({ admin: { ...s.admin, isOpen: !s.admin.isOpen } })),
  toggleDashboard: () =>
    set((s) => ({ dashboard: { ...s.dashboard, isOpen: !s.dashboard.isOpen } })),
  setAdminOpen: (open) => set((s) => ({ admin: { ...s.admin, isOpen: open } })),
  setDashboardOpen: (open) =>
    set((s) => ({ dashboard: { ...s.dashboard, isOpen: open } })),
}));
