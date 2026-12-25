import { getTradeOverview } from "@/lib/db";
import { TradePortalClient } from "@/components/TradePortalClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const data = await getTradeOverview();
  return <TradePortalClient data={data} />;
}
