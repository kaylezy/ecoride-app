export interface WalletBalance {
  balance: string;
  availableForWithdrawal: string;
}

export interface LinkedAccount {
  id: string;
  name: string;
  maskedNumber: string;
  icon: "business-outline" | "wallet-outline";
  isPrimary?: boolean;
}

export interface WalletQuickAction {
  id: string;
  title: string;
  icon: "time-outline" | "document-text-outline";
}
