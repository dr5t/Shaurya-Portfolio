import { Encryption } from "@/components/main/encryption";
import { Hero } from "@/components/main/hero";
import { Projects } from "@/components/main/projects";
import Skills from "@/components/main/skills";
import { Experience } from "@/components/main/experience";
import { GithubStats } from "@/components/main/github-stats";
import { Terminal } from "@/components/main/terminal";
import { Contact } from "@/components/main/contact";

import { RealtimeFeed } from "@/components/main/realtime-feed";

export default function Home() {
  return (
    <main className="w-full max-w-[100vw] overflow-x-hidden">
      <div className="flex flex-col gap-20">
        <Hero />
        <RealtimeFeed />
        <Skills />
        <Encryption />
        <Projects />
        <Experience />
        <GithubStats />
        <Terminal />
        <Contact />
      </div>
    </main>
  );
}
