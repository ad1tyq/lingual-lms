import React, { useState, useEffect, useCallback } from 'react';
import { ModalContext } from './useModal';

export const ModalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isPaywallOpen, setIsPaywallOpen] = useState(false);
  const [paywallMessage, setPaywallMessage] = useState('');

  const openPaywall = useCallback((message?: string) => {
    setPaywallMessage(
      message || 'This lecture is locked. Upgrade to PRO to unlock all language courses and video lessons!'
    );
    setIsPaywallOpen(true);
  }, []);

  const closePaywall = useCallback(() => {
    setIsPaywallOpen(false);
    setPaywallMessage('');
  }, []);

  useEffect(() => {
    const handleSubscriptionRequired = (e: Event) => {
      const customEvent = e as CustomEvent<{ message?: string }>;
      openPaywall(customEvent.detail?.message);
    };

    window.addEventListener('auth:subscription-required', handleSubscriptionRequired);

    return () => {
      window.removeEventListener('auth:subscription-required', handleSubscriptionRequired);
    };
  }, [openPaywall]);

  return (
    <ModalContext.Provider value={{ isPaywallOpen, paywallMessage, openPaywall, closePaywall }}>
      {children}
    </ModalContext.Provider>
  );
};
