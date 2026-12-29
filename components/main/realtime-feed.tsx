import React from "react";
import { FeedMarquee, FeedItem, PlatformType } from "./feed-marquee";
import fs from "fs";
import path from "path";
import Parser from "rss-parser";

const parser = new Parser();

// Replace these placeholders with your own handles to enable live feeds
const FEED_CONFIG = {
  githubUsername: "your-username",
  mediumUsername: "your-username",
  mastodonUsername: "your-username",
  codepenUsername: "your-username",
  blueskyHandle: "your-username.bsky.social",
};

// Fetch GitHub events directly from the API
async function getGithubFeed(): Promise<FeedItem[]> {
  if (FEED_CONFIG.githubUsername === "your-username") return [];
  try {
    const res = await fetch(`https://api.github.com/users/${FEED_CONFIG.githubUsername}/events/public`, {
      next: { revalidate: 3600 }, // revalidate every hour
      headers: {
        Accept: "application/vnd.github.v3+json",
      },
    });

    if (!res.ok) return [];

    const events = await res.json();
    return events
      .filter((event: any) => event.type === "PushEvent" || event.type === "CreateEvent")
      .slice(0, 5) // Get latest 5
      .map((event: any) => ({
        id: event.id,
        platform: "GitHub" as PlatformType,
        title: event.type === "PushEvent" 
          ? `Pushed to ${event.repo.name}` 
          : `Created ${event.repo.name}`,
        url: `https://github.com/${event.repo.name}`,
        date: event.created_at,
      }));
  } catch (error) {
    console.error("Error fetching GitHub events:", error);
    return [];
  }
}

// Fetch generic RSS feeds
async function getRssFeed(url: string, platform: PlatformType): Promise<FeedItem[]> {
  try {
    const res = await fetch(url, { next: { revalidate: 3600 } });
    if (!res.ok) return [];
    
    const xml = await res.text();
    const feed = await parser.parseString(xml);
    
    return feed.items.slice(0, 3).map(item => ({
      id: `${platform}-${item.guid || item.link}`,
      platform,
      title: item.title || `New update on ${platform}`,
      url: item.link || "",
      date: item.isoDate || item.pubDate || new Date().toISOString()
    }));
  } catch (error) {
    console.error(`Error fetching ${platform} RSS:`, error);
    return [];
  }
}

// Fetch Bluesky feed via their public API
async function getBlueskyFeed(): Promise<FeedItem[]> {
  if (FEED_CONFIG.blueskyHandle === "your-username.bsky.social") return [];
  try {
    const res = await fetch(`https://public.api.bsky.app/xrpc/app.bsky.feed.getAuthorFeed?actor=${FEED_CONFIG.blueskyHandle}&limit=3`, {
      next: { revalidate: 3600 }
    });
    
    if (!res.ok) return [];
    
    const data = await res.json();
    return data.feed.map((item: any) => {
      // Create a URL from the at-uri
      const postUri = item.post.uri; // e.g., at://did:plc:.../app.bsky.feed.post/...
      const postId = postUri.split('/').pop();
      const url = `https://bsky.app/profile/${item.post.author.handle}/post/${postId}`;
      
      return {
        id: `Bluesky-${postId}`,
        platform: "Bluesky" as PlatformType,
        title: item.post.record.text.slice(0, 50) + (item.post.record.text.length > 50 ? "..." : ""),
        url: url,
        date: item.post.indexedAt
      };
    });
  } catch (error) {
    console.error("Error fetching Bluesky feed:", error);
    return [];
  }
}

// Read the local JSON file for LinkedIn/YouTube and others
function getLocalFeed(): FeedItem[] {
  try {
    const filePath = path.join(process.cwd(), "data", "feed.json");
    if (fs.existsSync(filePath)) {
      const fileContents = fs.readFileSync(filePath, "utf8");
      // Filter out automated platforms from the local feed to avoid duplicates
      const automatedPlatforms = ["GitHub", "Medium", "CodePen", "Mastodon", "Bluesky"];
      const allLocal = JSON.parse(fileContents);
      return allLocal.filter((item: FeedItem) => !automatedPlatforms.includes(item.platform));
    }
  } catch (error) {
    console.error("Error reading local feed:", error);
  }
  return [];
}

export const RealtimeFeed = async () => {
  const [
    githubFeed,
    mediumFeed,
    mastodonFeed,
    codepenFeed,
    blueskyFeed
  ] = await Promise.all([
    getGithubFeed(),
    FEED_CONFIG.mediumUsername === "your-username" ? Promise.resolve([]) : getRssFeed(`https://medium.com/feed/@${FEED_CONFIG.mediumUsername}`, "Medium"),
    FEED_CONFIG.mastodonUsername === "your-username" ? Promise.resolve([]) : getRssFeed(`https://mastodon.social/@${FEED_CONFIG.mastodonUsername}.rss`, "Mastodon"),
    FEED_CONFIG.codepenUsername === "your-username" ? Promise.resolve([]) : getRssFeed(`https://codepen.io/${FEED_CONFIG.codepenUsername}/public/feed`, "CodePen"),
    getBlueskyFeed()
  ]);

  const localFeed = getLocalFeed();

  // Combine and sort by date descending
  const allFeeds = [
    ...githubFeed, 
    ...mediumFeed,
    ...mastodonFeed,
    ...codepenFeed,
    ...blueskyFeed,
    ...localFeed
  ].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  if (allFeeds.length === 0) return null;

  return (
    <div className="w-full flex flex-col items-center justify-center my-10 relative z-40">
      <div className="flex flex-col items-center w-full">
        <h2 className="text-[30px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 mb-6">
          Real-Time Updates
        </h2>
        <FeedMarquee items={allFeeds} />
      </div>
    </div>
  );
};
