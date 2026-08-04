export interface Transaction {
  id: number;
  from: string;
  to: string;
  amount: string;
  fee: string;
}

export interface Validator {
  id: string;
  address: string;
  name: string;
  stake: number;
  isActive: boolean;
  isMalicious: boolean;
  slashingRisk: number;
  rewards: number;
  uptime: number;
}

export interface Block {
  block: number;
  data: string;
  prevHash: string;
  hash: string;
  signedHash: string;
  validator: string;
  attestations: number;
  finalized: boolean;
  isValid: boolean | 'unsigned';
  attested?: boolean;
  isMalicious?: boolean;
  transactions?: Transaction[];
  consensusPercentage?: number;
}

export interface Vote {
  validatorName: string;
  stake: number;
  isMalicious: boolean;
  voteType: 'approve' | 'reject';
}

export interface Proposal {
  blockNumber: number;
  proposer: string;
  transactions: Transaction[];
  data: string;
  prevHash: string;
  hash: string;
  attestations: Vote[];
  timestamp: number;
  block?: number;
  validator?: string;
  votes?: Record<string, 'approve' | 'reject' | null>;
  status?: 'pending' | 'approved' | 'rejected';
}

export interface DecentralizedBlockchain {
  [key: string]: Block[];
}

/** Client-side illustrative signature over a proposed block (not a real crypto signature). */
export interface BlockSignature {
  hash: string;
  blockNumber: number;
  proposer: string;
  transactionCount: number;
  timestamp: number;
  signedAt: string;
}
