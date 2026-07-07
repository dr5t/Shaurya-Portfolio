"use client";

import React from "react";
import React from "react";
import { Github, Linkedin, Youtube, ArrowUpRight } from "lucide-react";

export interface FeedItem {
  id: string;
  platform: "GitHub" | "LinkedIn" | "YouTube" | "Instagram";
  title: string;
  url: string;
  date: string;
}

const timeAgo = (date: string) => {
  const seconds = Math.floor((new Date().getTime() - new Date(date).getTime()) / 1000);
  let interval = seconds / 31536000;
  if (interval > 1) return Math.floor(interval) + " years ago";
  interval = seconds / 2592000;
  if (interval > 1) return Math.floor(interval) + " months ago";
  interval = seconds / 86400;
  if (interval > 1) return Math.floor(interval) + " days ago";
  interval = seconds / 3600;
  if (interval > 1) return Math.floor(interval) + " hours ago";
  interval = seconds / 60;
  if (interval > 1) return Math.floor(interval) + " minutes ago";
  return Math.floor(seconds) + " seconds ago";
};

interface FeedMarqueeProps {
  items: FeedItem[];
}

const PlatformIcon = ({ platform }: { platform: FeedItem["platform"] }) => {
  switch (platform) {
    case "GitHub":
      return <Github className="w-4 h-4 text-white" />;
    case "LinkedIn":
      return <Linkedin className="w-4 h-4 text-blue-400" />;
    case "YouTube":
      return <Youtube className="w-4 h-4 text-red-500" />;
    default:
      return null;
  }
};

export const FeedMarquee = ({ items }: FeedMarqueeProps) => {
  if (!items || items.length === 0) return null;

  return (
    <div className="relative flex w-full overflow-hidden border-y border-[#7042f861]/30 bg-[#030014]/50 backdrop-blur-md py-3 group">
      {/* Left/Right fading edges */}
      <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-10 md:w-32 bg-gradient-to-r from-[#030014] to-transparent"></div>
      <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-10 md:w-32 bg-gradient-to-l from-[#030014] to-transparent"></div>

      <div className="flex w-max min-w-full shrink-0 animate-marquee gap-8 hover:[animation-play-state:paused] px-4">
        {/* We map twice to create the seamless infinite scroll effect */}
        {[...items, ...items].map((item, i) => (
          <a
            key={`${item.id}-${i}`}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 group/item shrink-0 transition-transform hover:scale-105"
          >
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-white/5 border border-white/10 group-hover/item:border-[#7042f861] transition-colors">
              <PlatformIcon platform={item.platform} />
            </div>
            <div className="flex flex-col">
              <span className="text-sm text-gray-200 font-medium group-hover/item:text-cyan-400 transition-colors line-clamp-1 max-w-[300px]">
                {item.title}
              </span>
              <span className="text-xs text-gray-500 font-mono">
                {timeAgo(item.date)}
              </span>
            </div>
            <ArrowUpRight className="w-4 h-4 text-gray-600 group-hover/item:text-cyan-400 transition-colors" />
          </a>
        ))}
      </div>
    </div>
  );
};
