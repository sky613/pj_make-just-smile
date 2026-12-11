import { initConnection } from 'expo-iap';

export interface BillingRepository {
  isAvailable(): Promise<boolean>;
}

export class FakeBillingRepository implements BillingRepository {
  async isAvailable(): Promise<boolean> {
    return true;
  }
}

export class PlayBillingRepository implements BillingRepository {
  isAvailable(): Promise<boolean> {
    return initConnection();
  }
}
