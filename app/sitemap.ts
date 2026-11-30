import { createClient } from "@/utils/supabase/server";
import { MetadataRoute } from "next";
import { logger } from "@/lib/logger";
import { siteConfig } from "@/config/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const supabase = await createClient();
    let notesUrls: { url: string; lastModified: Date }[] = [];
    if (supabase) {
        const { data: notes } = await supabase
            .from('notes')
            .select('slug, created_at')
            .eq('public', true)
            .order('created_at', { ascending: false });
        notesUrls = notes?.filter((note) => note.slug !== "free-investor-list").map((note) => ({
            url: `${process.env.NEXT_PUBLIC_SITE_URL || siteConfig.url}/notes/${note.slug}`,
            lastModified: new Date(note.created_at),
        })) || [];
    } else {
        logger.warn("sitemap", "No Supabase; sitemap has no note URLs");
    }

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || siteConfig.url;
    return [
        { url: siteUrl, lastModified: new Date() },
        { url: `${siteUrl}/notes`, lastModified: new Date() },
        { url: `${siteUrl}/notes/free-investor-list`, lastModified: new Date("2026-11-30") },
        ...notesUrls,
    ];
}
