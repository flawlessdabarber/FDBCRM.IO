export enum LoanType {
  SBA = "SBA",
  MCA = "MCA",
  TERM_LOAN = "Term Loan",
  LINE_OF_CREDIT = "Line of Credit",
  EQUIPMENT_FINANCING = "Equipment Financing",
  REAL_ESTATE = "Real Estate",
}

export enum DealStatus {
  NEW_APP = "New App",
  UNDERWRITING = "Underwriting",
  ACTIVE = "Active",
  DOCS_IN = "Docs In",
  DOCS_OUT = "Docs Out",
  OFFER_RECEIVED = "Offer Received",
  KILLED = "Killed",
  DIED = "Died",
}

export interface Deal {
  id: string;
  companyName: string;
  merchantName: string;
  loanType: LoanType;
  docsStatus: "In" | "Out" | "Pending";
  lenderOffer: string;
  status: DealStatus;
  amount: number;
  createdAt: string;
  propertyValue?: number; // For LTV
  monthlyDebt?: number;    // For DTI
  monthlyIncome?: number;  // For DTI
  factorRate?: number;     // For payment calculations
  termDays?: number;       // For payment calculations
}

export interface PaymentReminder {
  id: string;
  dealId: string;
  merchantName: string;
  amount: number;
  dueDate: string;
  status: "Pending" | "Paid" | "Overdue";
  frequency: "Daily" | "Weekly" | "Monthly";
}

export interface Lender {
  id: string;
  name: string;
  preferredLoanTypes: LoanType[];
  minCreditScore: number;
  minRevenue: number;
  maxLoanAmount: number;
}
