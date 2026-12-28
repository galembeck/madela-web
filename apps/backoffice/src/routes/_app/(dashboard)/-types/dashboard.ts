export interface OpenOrders {
  awaitingProduction: number;
  readyToShip: number;
  shortage: { pieces: number; product: string } | null;
}

export interface MonthlyResultData {
  expenses: number;
  orders: number;
  productionCosts: number;
  sales: number;
  salesChannels: number;
  taxesAndFees: number;
}

export interface CutPiece {
  area: number;
  product: string;
}

export interface CutSpecies {
  leftover: number;
  loss: number;
  name: string;
  rows: CutPiece[][];
  texture: string;
}

export interface LossHistory {
  goal: number;
  months: { month: string; percent: number }[];
}

export interface LossHighlight {
  cost: number;
  loss: number;
  species: string;
}

export interface ProductionBatch {
  code: string;
  daysLate: number;
  dueDate: string;
  photo: string;
  pieces: number;
  product: string;
  stage: string;
}

export interface WoodStockData {
  capacity: number;
  leftovers: { addedThisMonth: number; total: number };
  species: { area: number; minimum: number; name: string; texture: string }[];
}

export interface SpendingCategory {
  amount: number;
  kind: "cost" | "expense";
  name: string;
}

export interface LedgerEntry {
  amount: number;
  date: string;
  description: string;
  dueDate: string | null;
  id: string;
  kind: "cost" | "expense";
}
