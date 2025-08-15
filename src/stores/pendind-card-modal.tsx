import {create} from 'zustand';

interface PendingCardStore {
    isOpen: boolean;
    onOpen: () => void;
    onClose: () => void;
}

export const usePendingCardStore = create<PendingCardStore>((set) => ({
  isOpen: false,
  onOpen: () => set({ isOpen: true }),
  onClose: () => set({ isOpen: false }),
}));
