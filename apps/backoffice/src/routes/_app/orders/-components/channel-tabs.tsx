import type { Order } from "@madela/api/orders/schemas/order-schemas";
import {
  SALES_CHANNEL_LABELS,
  type SalesChannel,
} from "@madela/shared/enums/sales-channel";
import { ChannelTab } from "@/routes/_app/orders/-components/channel-tab";
import { SALES_CHANNEL_ORDER } from "@/routes/_app/orders/-constants/sales-channels";

export interface ChannelTabsProps {
  current?: SalesChannel;
  orders: Order[];
}

export function ChannelTabs({ current, orders }: ChannelTabsProps) {
  return (
    <nav
      aria-label="Canais de venda"
      className="flex [scrollbar-width:none] gap-7 overflow-x-auto inset-shadow-[0_-1px_0_var(--border)]"
    >
      <ChannelTab count={orders.length} isCurrent={!current} label="Abertos" />
      {SALES_CHANNEL_ORDER.map((channel) => (
        <ChannelTab
          channel={channel}
          count={orders.filter((order) => order.channel === channel).length}
          isCurrent={channel === current}
          key={channel}
          label={SALES_CHANNEL_LABELS[channel]}
        />
      ))}
    </nav>
  );
}
