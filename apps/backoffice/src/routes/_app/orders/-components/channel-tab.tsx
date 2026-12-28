import type { SalesChannel } from "@madela/shared/enums/sales-channel";
import { Link } from "@tanstack/react-router";
import { useCallback } from "react";
import type { OrdersSearch } from "@/routes/_app/orders/-schemas/orders-search-schema";

export interface ChannelTabProps {
  channel?: SalesChannel;
  count: number;
  isCurrent: boolean;
  label: string;
}

export function ChannelTab({
  channel,
  count,
  isCurrent,
  label,
}: ChannelTabProps) {
  const changeChannel = useCallback(
    (current: OrdersSearch) => ({ ...current, channel, page: undefined }),
    [channel]
  );

  return (
    <Link
      activeOptions={{ exact: true }}
      aria-current={isCurrent ? "page" : undefined}
      className="aria-[current=page]:border-primary aria-[current=page]:text-primary focus-visible:outline-ring flex shrink-0 items-center gap-2 border-b-3 border-transparent pt-1 pb-3 text-sm/4.25 font-medium focus-visible:outline-2 focus-visible:-outline-offset-2 aria-[current=page]:font-semibold"
      resetScroll={false}
      search={changeChannel}
      to="/orders"
    >
      {label}
      <span className="text-muted-foreground text-[13px]/4 font-medium">
        {count}
      </span>
    </Link>
  );
}
