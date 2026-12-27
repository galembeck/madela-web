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
  { icon: ShoppingBagIcon, label: "Pedidos", to: "/orders" },
  { icon: HammerIcon, label: "Produção", to: "/production" },
  { icon: PackageIcon, label: "Produtos", to: "/products" },
  { icon: WarehouseIcon, label: "Estoque", to: "/inventory" },
  { icon: ShoppingCartIcon, label: "Compras", to: "/purchases" },
  { icon: CalculatorIcon, label: "Custos", to: "/costs" },
  { icon: ReceiptIcon, label: "Despesas", to: "/expenses" },
  { icon: ChartColumnIcon, label: "Relatórios", to: "/reports" },
] as const;

export const SUPPORT_NAVIGATION = [
  { icon: BellIcon, label: "Avisos", to: "/notifications" },
  { icon: SettingsIcon, label: "Configurações", to: "/settings" },
] as const;

export type NavigationItem =
  | (typeof MAIN_NAVIGATION)[number]
  | (typeof SUPPORT_NAVIGATION)[number];
