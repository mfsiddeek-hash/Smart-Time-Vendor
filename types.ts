export type ContactType = 'CUSTOMER' | 'RENT' | 'SERVICE';

export interface Contact {
  id: string;
  userId?: string;
  name: string;
  phone: string;
  city?: string;
  type: ContactType;
  balance: number; // For RENT: Amount Saved. For Others: Amount Owed/Due
  targetAmount?: number; // Only used for RENT
  startDate?: string; // Stored in DB (used for phoneModel in SERVICE)
  endDate?: string;   // Stored in DB (used for serviceStatus in SERVICE)
  phoneModel?: string;
  deviceIssue?: string;
  serviceStatus?: string;
  totalCost?: number;
  advancePayment?: number;
  advanceDate?: string;
  orderDate?: string;
  collectedItems?: string[]; // e.g. ['SIM', 'SIM Tray', 'Back Cover', 'Battery', 'Back Panel']
  otherCollectedItems?: string;
  lastUpdated: string;
}

export type TransactionType = 'CREDIT' | 'PAYMENT';
export type PaymentMethod = 'Cash' | 'Bank Transfer' | 'Card' | 'Cheque' | 'Cash + Cheque' | 'Credit';
export type ChequeStatus = 'PENDING' | 'PASSED' | 'BOUNCED';

export interface Transaction {
  id: string;
  userId?: string;
  contactId: string;
  date: string; // ISO string or formatted string
  description?: string;
  paymentMethod?: PaymentMethod;
  chequeStatus?: ChequeStatus;
  chequeNumber?: string;
  chequeDate?: string; // Cheque issue date or future maturity date
  cashAmount?: number;
  chequeAmount?: number;
  amount: number;
  type: TransactionType;
  balanceAfter: number;
  hasAttachment?: boolean;
  attachmentUrl?: string | null;
  attachmentDocType?: 'Cheque' | 'Invoice';
  createdAt?: string;
}

export interface SummaryStats {
  toCollect: number;
  toPay: number;
}

export type UserRole = 'Admin' | 'Manager' | 'Cashier' | 'Technician';

export interface UserPermissions {
  canDeleteData: boolean;    // Delete rights for contacts, service orders, transactions, payments
  canEditData: boolean;      // Edit rights for orders, records, amounts
  canManageUsers: boolean;   // Admin rights to manage team users and settings
}

export interface AppUser {
  id: string;
  name: string;
  username: string;
  role: UserRole;
  status: 'Active' | 'Inactive';
  phone?: string;
  password?: string;
  permissions?: UserPermissions;
  createdAt: string;
}

export interface StoreProfile {
  shopName: string;
  tagline: string;
  phone: string;
  address: string;
  logoUrl?: string | null;
  receiptTerms?: string;
}

export interface UserProfile {
  id: string;
  fullName: string;
  shopName: string;
  tagline?: string;
  phone: string;
  address: string;
  logoUrl?: string | null;
  receiptTerms?: string;
  setupCompleted: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export type CashbookEntryType = 'SALE';

export interface CashbookEntryItem {
  id: string;
  item: string;
  sku?: string;
  category?: string;
  qty: number;
  cost: number;
  wholesalePrice: number;
  retailPrice?: number;
  priceType?: 'RETAIL' | 'WHOLESALE';
}

export interface DaybookStockItem {
  id: string;
  userId?: string;
  item: string;
  sku?: string;
  category?: string;
  qty: number;
  cost: number;
  wholesalePrice: number;
  retailPrice?: number;
  updatedAt: string;
}

export interface CashbookEntry {
  id: string;
  userId?: string;
  type: CashbookEntryType;
  amount: number;
  date: string;
  category: string;
  description?: string;
  paymentMethod: PaymentMethod;
  referenceNo?: string;
  contactName?: string;
  contactId?: string;
  items?: CashbookEntryItem[];
  createdAt?: string;
}