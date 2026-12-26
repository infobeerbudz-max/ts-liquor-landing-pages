import type { Metadata } from "next";
import { StorePage } from "@/components/StorePage";
import { stores } from "@/lib/stores";

const store = stores.terwillegar;

export const metadata: Metadata = {
  title: "Terwillegar Town Liquor | Edmonton Liquor Store & Delivery",
  description:
    "Terwillegar Town Liquor at 5231 Terwillegar Blvd NW, Edmonton. Call (780) 439-3533, get directions, or shop online for beer, wine, spirits, and local inventory.",
  alternates: { canonical: "https://tsliquoryeg.ca/terwillegar/" },
  openGraph: { url: "https://tsliquoryeg.ca/terwillegar/" },
};

export default function TerwillegarPage() {
  return (
    <StorePage
      current="terwillegar"
      name={store.name}
      neighborhood={store.neighborhood}
      address={store.address}
      phoneDisplay={store.phoneDisplay}
      phoneTel={store.phoneTel}
      shopUrl={store.shopUrl}
      directionsUrl={store.directionsUrl}
      categories={store.categories}
      intro="Southwest Edmonton liquor store for cold beer, craft packs, wine, spirits, coolers, and local in-store inventory. Shop online or visit Terwillegar Blvd NW."
    />
  );
}
