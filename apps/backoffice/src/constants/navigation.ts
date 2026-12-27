import {
  BellIcon,
  CalculatorIcon,
  ChartColumnIcon,
  HammerIcon,
  HouseIcon,
  PackageIcon,
  ReceiptIcon,
  SettingsIcon,
  ShoppingBagIcon,
  ShoppingCartIcon,
  WarehouseIcon,
} from "lucide-react";

export const MAIN_NAVIGATION = [
  { icon: HouseIcon, label: "Início", to: "/" },
  {
    icon: ShoppingBagIcon,
    label: "Pedidos",
    permission: "ORDERS_VIEW",
    to: "/orders",
  },
  {
    icon: HammerIcon,
    label: "Produção",
    permission: "PRODUCTION_VIEW",
    to: "/production",
  },
  {
    icon: PackageIcon,
    label: "Produtos",
    permission: "PRODUCTS_VIEW",
    to: "/products",
  },
  {
    icon: WarehouseIcon,
    label: "Estoque",
    permission: "PRODUCTION_VIEW",
    to: "/inventory",
  },
  {
    icon: ShoppingCartIcon,
    label: "Compras",
    permission: "PURCHASES_VIEW",
    to: "/purchases",
  },
  {
    icon: CalculatorIcon,
    label: "Custos",
    permission: "FINANCE_VIEW",
    to: "/costs",
  },
  {
    icon: ReceiptIcon,
    label: "Despesas",
    permission: "FINANCE_VIEW",
    to: "/expenses",
  },
  {
    icon: ChartColumnIcon,
    label: "Relatórios",
    permission: "REPORTS_VIEW",
    to: "/reports",
  },
] as const;

export const SUPPORT_NAVIGATION = [
  { icon: BellIcon, label: "Avisos", to: "/notifications" },
  {
    icon: SettingsIcon,
    label: "Configurações",
    permission: "SETTINGS_*",
    to: "/settings",
  },
] as const;

export type NavigationItem = (
  | (typeof MAIN_NAVIGATION)[number]
  | (typeof SUPPORT_NAVIGATION)[number]
) & { permission?: string };
