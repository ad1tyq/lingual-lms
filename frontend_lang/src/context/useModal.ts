import { createContext, useContext } from 'react';

export interface ModalContextType {
  isPaywallOpen: boolean;
  paywallMessage: string;
  openPaywall: (message?: string) => void;
  closePaywall: () => void;
}

export const ModalContext = createContext<ModalContextType | undefined>(undefined);

export const useModal = () => {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error('useModal must be used within a ModalProvider');
  }
  return context;
};
