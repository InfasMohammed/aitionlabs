import type { MetadataRoute } from "next";
import { nav, site } from "@/content/site";

// Required for `output: "export"`.
export const dynamic = "force-static";

/** Home plus every page in the main menu. Trailing slashes match the exported URLs. */
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...nav.map((n) => n.href)].map((path) => ({ url: `${site.url}${path}/` }));
}
