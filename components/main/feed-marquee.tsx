"use client";

import { 
  FaGithub, 
  FaLinkedin, 
  FaYoutube,
  FaMedium,
  FaDiscord,
  FaCodepen,
  FaMastodon,
  FaStackOverflow,
  FaGoogle,
  FaBehance,
  FaGitAlt
} from "react-icons/fa";
import { SiDevpost, SiBluesky } from "react-icons/si";
import { FiArrowUpRight } from "react-icons/fi";

export type PlatformType = 
  | "GitHub" 
  | "LinkedIn" 
  | "YouTube" 
  | "Medium"
  | "Devpost"
  | "Git"
  | "Bluesky"
  | "Behance"
  | "Discord"
  | "CodePen"
  | "Mastodon"
  | "StackOverflow"
  | "Google";

export interface FeedItem {
  id: string;
  platform: PlatformType;
  title: string;
  url: string;
  date: string;
}

const timeAgo = (dateString: string) => {
  const date = new Date(dateString);
  const now = new Date();
  const seconds = Math.round((now.getTime() - date.getTime()) / 1000);
  
  if (seconds < 60) return "Just now";
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  if (days < 30) return `${days}d ago`;
  return date.toLocaleDateString();
};

interface FeedMarqueeProps {
  items: FeedItem[];
}

const PlatformIcon = ({ platform }: { platform: PlatformType }) => {
  switch (platform) {
    case "GitHub":
      return <FaGithub className="w-4 h-4 text-white" />;
    case "LinkedIn":
      return <FaLinkedin className="w-4 h-4 text-blue-400" />;
    case "YouTube":
      return <FaYoutube className="w-4 h-4 text-red-500" />;
    case "Medium":
      return <FaMedium className="w-4 h-4 text-white" />;
    case "Devpost":
      return <SiDevpost className="w-4 h-4 text-blue-600" />;
    case "Git":
      return <FaGitAlt className="w-4 h-4 text-orange-500" />;
    case "Bluesky":
      return <SiBluesky className="w-4 h-4 text-blue-400" />;
    case "Behance":
      return <FaBehance className="w-4 h-4 text-blue-500" />;
    case "Discord":
      return <FaDiscord className="w-4 h-4 text-indigo-400" />;
    case "CodePen":
      return <FaCodepen className="w-4 h-4 text-white" />;
    case "Mastodon":
      return <FaMastodon className="w-4 h-4 text-purple-500" />;
    case "StackOverflow":
      return <FaStackOverflow className="w-4 h-4 text-orange-400" />;
    case "Google":
      return <FaGoogle className="w-4 h-4 text-white" />;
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
            <FiArrowUpRight className="w-4 h-4 text-gray-600 group-hover/item:text-cyan-400 transition-colors" />
          </a>
        ))}
      </div>
    </div>
  );
};
