import type { Metadata } from "next";
import { StorePage } from "@/components/StorePage";
import { stores } from "@/lib/stores";

const store = stores.ave118;

export const metadata: Metadata = {
  title: "T's Liquor (118 Ave) | Edmonton Liquor Store & Northside Delivery",
  description:
    "T's Liquor at 12311 118 Ave NW, Edmonton. Open daily 9:00 AM–2:00 AM. Call (780) 488-9959, shop online, or order Northside delivery until 1:30 AM.",
  alternates: { canonical: "https://tsliquoryeg.ca/118-ave/" },
  openGraph: { url: "https://tsliquoryeg.ca/118-ave/" },
};

export default function Ave118Page() {
  return (
    <StorePage
      current="118"
      name={store.name}
      neighborhood={store.neighborhood}
      address={store.address}
      phoneDisplay={store.phoneDisplay}
      phoneTel={store.phoneTel}
      hours={store.hours}
      delivery={store.delivery}
      shopUrl={store.shopUrl}
      directionsUrl={store.directionsUrl}
      categories={store.categories}
      instagramHandle={store.instagramHandle}
      instagramUrl={store.instagramUrl}
      intro="Northside liquor store for cold beer, wine, spirits, and coolers. Shop online, order delivery, or visit us on 118 Avenue."
    />
  );
}
