import { createContext, useContext, useState, type ReactNode } from 'react';

import { appVariant } from '../../config';
import {
  FakeBillingRepository,
  PlayBillingRepository,
  type BillingRepository,
} from './billingRepository';

const BillingContext = createContext<BillingRepository | null>(null);

export function BillingProvider({ children }: { children: ReactNode }) {
  const [billing] = useState<BillingRepository>(() =>
    appVariant === 'prod' ? new PlayBillingRepository() : new FakeBillingRepository(),
  );
  return <BillingContext.Provider value={billing}>{children}</BillingContext.Provider>;
}

export function useBilling(): BillingRepository {
  const billing = useContext(BillingContext);
  if (!billing) {
    throw new Error('BillingProvider is missing.');
  }
  return billing;
}
