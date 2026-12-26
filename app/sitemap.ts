import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://tsliquoryeg.ca/" },
    { url: "https://tsliquoryeg.ca/118-ave/" },
    { url: "https://tsliquoryeg.ca/terwillegar/" },
  ];
}
