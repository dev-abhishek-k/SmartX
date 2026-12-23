import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap { return ["", "/about", "/membership", "/events", "/contact", "/privacy", "/terms"].map(path => ({ url: `https://samratx.com${path}`, lastModified: new Date(), changeFrequency: "monthly", priority: path === "" ? 1 : 0.7 })); }
