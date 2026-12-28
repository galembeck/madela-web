import { ChannelTab } from "@/routes/_app/orders/-components/channel-tab";
import {
  SALES_CHANNEL_ORDER,
  SALES_CHANNELS,
} from "@/routes/_app/orders/-constants/sales-channels";
import type { Order, SalesChannel } from "@/routes/_app/orders/-types/order";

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
          label={SALES_CHANNELS[channel]}
        />
      ))}
    </nav>
  );
}
