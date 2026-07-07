import React from "react";
import { FeedMarquee, FeedItem } from "./feed-marquee";
import fs from "fs";
import path from "path";

// Fetch GitHub events directly from the API
async function getGithubFeed(): Promise<FeedItem[]> {
  try {
    const res = await fetch("https://api.github.com/users/dr5t/events/public", {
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
        platform: "GitHub",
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

// Read the local JSON file for LinkedIn/YouTube
function getLocalFeed(): FeedItem[] {
  try {
    const filePath = path.join(process.cwd(), "data", "feed.json");
    if (fs.existsSync(filePath)) {
      const fileContents = fs.readFileSync(filePath, "utf8");
      return JSON.parse(fileContents);
    }
  } catch (error) {
    console.error("Error reading local feed:", error);
  }
  return [];
}

export const RealtimeFeed = async () => {
  const githubFeed = await getGithubFeed();
  const localFeed = getLocalFeed();

  // Combine and sort by date descending
  const allFeeds = [...githubFeed, ...localFeed].sort(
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
