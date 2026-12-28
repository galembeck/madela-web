import camaZizi from "@/assets/images/products/thumbnails/cama-zizi.webp";
import nalaDuploP from "@/assets/images/products/thumbnails/nala-duplo-p.webp";
import otoDuploP from "@/assets/images/products/thumbnails/oto-duplo-p.webp";
import ozzyDuploM from "@/assets/images/products/thumbnails/ozzy-duplo-m.webp";
import tomSimplesM from "@/assets/images/products/thumbnails/tom-simples-m.webp";
import pine from "@/assets/images/textures/pine.webp";
import teak from "@/assets/images/textures/teak.webp";
import type {
  CutSpecies,
  LedgerEntry,
  LossHighlight,
  LossHistory,
  MonthlyResultData,
  OpenOrders,
  ProductionBatch,
  SpendingCategory,
  WoodStockData,
} from "@/routes/_app/(dashboard)/-types/dashboard";

export const CURRENT_MONTH = "2026-12";

export const OPEN_ORDERS: OpenOrders = {
  awaitingProduction: 5,
  readyToShip: 9,
  shortage: { pieces: 8, product: "Ozzy Duplo GG" },
};

export const MONTHLY_RESULT: MonthlyResultData = {
  expenses: 7385,
  orders: 212,
  productionCosts: 11_920,
  sales: 28_460,
  salesChannels: 4,
  taxesAndFees: 4749,
};

export const CUT_SPECIES: CutSpecies[] = [
  {
    leftover: 2.7,
    loss: 3.6,
    name: "Teca",
    rows: [
      [
        { area: 8.4, product: "Ozzy Duplo M" },
        { area: 6.2, product: "Ozzy Duplo GG" },
      ],
      [
        { area: 4.2, product: "Ozzy Duplo P" },
        { area: 2.9, product: "Cama Zizi" },
      ],
    ],
    texture: teak,
  },
  {
    leftover: 3.1,
    loss: 1.2,
    name: "Pinus",
    rows: [
      [{ area: 6.3, product: "Oto Duplo P" }],
      [
        { area: 5.6, product: "Nala Duplo P" },
        { area: 3.8, product: "Tom Simples M" },
      ],
    ],
    texture: pine,
  },
];

export const LOSS_HISTORY: LossHistory = {
  goal: 8,
  months: [
    { month: "jul", percent: 12.4 },
    { month: "ago", percent: 11.8 },
    { month: "set", percent: 11.1 },
    { month: "out", percent: 10.6 },
    { month: "nov", percent: 9.4 },
    { month: "dez", percent: 10 },
  ],
};

export const LOSS_HIGHLIGHT: LossHighlight = {
  cost: 540,
  loss: 3.6,
  species: "teca",
};

export const PRODUCTION_BATCHES: ProductionBatch[] = [
  {
    code: "0143",
    daysLate: 4,
    dueDate: "2026-12-23",
    photo: tomSimplesM,
    pieces: 30,
    product: "Tom Simples M",
    stage: "Montagem",
  },
  {
    code: "0145",
    daysLate: 0,
    dueDate: "2026-12-28",
    photo: camaZizi,
    pieces: 8,
    product: "Cama Zizi",
    stage: "Montagem",
  },
  {
    code: "0146",
    daysLate: 0,
    dueDate: "2026-12-28",
    photo: otoDuploP,
    pieces: 36,
    product: "Oto Duplo P",
    stage: "Acabamento",
  },
  {
    code: "0148",
    daysLate: 0,
    dueDate: "2026-12-29",
    photo: ozzyDuploM,
    pieces: 24,
    product: "Ozzy Duplo M",
    stage: "Corte",
  },
  {
    code: "0147",
    daysLate: 0,
    dueDate: "2026-12-30",
    photo: nalaDuploP,
    pieces: 40,
    product: "Nala Duplo P",
    stage: "Lixa",
  },
];

export const WOOD_STOCK: WoodStockData = {
  capacity: 40,
  leftovers: { addedThisMonth: 5.8, total: 12.6 },
  species: [
    { area: 18.4, minimum: 20, name: "Teca", texture: teak },
    { area: 31, minimum: 15, name: "Pinus", texture: pine },
  ],
};

export const SPENDING_CATEGORIES: SpendingCategory[] = [
  { amount: 5140, kind: "cost", name: "Madeira" },
  { amount: 2460, kind: "expense", name: "Frete" },
  { amount: 2310, kind: "cost", name: "Pés e ferragens" },
  { amount: 1980, kind: "expense", name: "Marketing" },
  { amount: 1870, kind: "cost", name: "Potes" },
  { amount: 1850, kind: "expense", name: "Aluguel" },
  { amount: 1620, kind: "cost", name: "Mão de obra" },
  { amount: 980, kind: "cost", name: "Embalagem" },
  { amount: 640, kind: "expense", name: "Energia" },
  { amount: 455, kind: "expense", name: "Sistemas" },
];

export const LATEST_ENTRIES: LedgerEntry[] = [
  {
    amount: 312.4,
    date: "2026-12-26",
    description: "Frete dos Correios",
    dueDate: null,
    id: "1",
    kind: "expense",
  },
  {
    amount: 684,
    date: "2026-12-23",
    description: "Potes de porcelana",
    dueDate: "2027-01-05",
    id: "2",
    kind: "cost",
  },
  {
    amount: 640,
    date: "2026-12-22",
    description: "Conta de energia",
    dueDate: null,
    id: "3",
    kind: "expense",
  },
  {
    amount: 900,
    date: "2026-12-21",
    description: "Teca, 6 m²",
    dueDate: "2027-01-04",
    id: "4",
    kind: "cost",
  },
  {
    amount: 490,
    date: "2026-12-18",
    description: "Caixas de papelão",
    dueDate: null,
    id: "5",
    kind: "cost",
  },
];
