"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

// Replace with your GitHub username to fetch live stats and contribution graph
const GITHUB_USERNAME = "your-username";

export const GithubStats = () => {
  const [stats, setStats] = useState({ stars: 0, repos: 0, followers: 0, following: 0 });
  const [langs, setLangs] = useState<{name: string, count: number, color: string, percentage: string}[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFlipped, setIsFlipped] = useState(false);
  
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    const setPlaceholderStats = () => {
      setStats({ stars: 0, repos: 0, followers: 0, following: 0 });
      setLangs([
        { name: "TypeScript", count: 12, color: "#3178c6", percentage: "45.0" },
        { name: "JavaScript", count: 8, color: "#f1e05a", percentage: "30.0" },
        { name: "CSS", count: 4, color: "#563d7c", percentage: "15.0" },
        { name: "HTML", count: 3, color: "#e34c26", percentage: "10.0" },
      ]);
      setLoading(false);
    };

    if (GITHUB_USERNAME === "your-username") {
      setPlaceholderStats();
      return;
    }

    const fetchData = async () => {
      try {
        
        const minWait = new Promise(resolve => setTimeout(resolve, 3000));
        
        const fetchGithub = async () => {
          const userRes = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}`);
          if (!userRes.ok) throw new Error("Failed");
          const userData = await userRes.json();
          
          const reposRes = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100`);
          if (!reposRes.ok) throw new Error("Failed");
          const reposData = await reposRes.json();
          
          let totalStars = 0;
          const langCounts: Record<string, number> = {};
          
          reposData.forEach((repo: any) => {
            totalStars += repo.stargazers_count;
            if (repo.language) {
              langCounts[repo.language] = (langCounts[repo.language] || 0) + 1;
            }
          });
          
          const totalLangs = Object.values(langCounts).reduce((a, b) => a + b, 0);
          
          const langColors: Record<string, string> = {
            JavaScript: "#f1e05a",
            TypeScript: "#3178c6",
            HTML: "#e34c26",
            CSS: "#563d7c",
            Python: "#3572A5",
            Java: "#b07219",
            "C++": "#f34b7d",
            Go: "#00ADD8",
            Dart: "#00B4AB",
            Rust: "#dea584",
            Solidity: "#AA6746",
          };
          
          const sortedLangs = Object.entries(langCounts)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 5)
            .map(([name, count]) => ({
              name,
              count,
              color: langColors[name] || "#8b5cf6",
              percentage: ((count / totalLangs) * 100).toFixed(1)
            }));
            
          return { userData, totalStars, sortedLangs };
        };

        const [data] = await Promise.all([fetchGithub(), minWait]);
        
        setStats({
          stars: data.totalStars,
          repos: data.userData.public_repos,
          followers: data.userData.followers,
          following: data.userData.following,
        });
        setLangs(data.sortedLangs);
      } catch (err) {
        console.error("Error fetching github data");
        setPlaceholderStats();
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, [isInView]);

  return (
    <section
      id="github"
      ref={ref}
      className="flex flex-col items-center justify-center py-10 w-full relative z-[20]"
    >
      <div className="flex items-center gap-4 pb-10 pt-4">
        <svg fill="currentColor" viewBox="0 0 24 24" className="w-10 h-10 text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]" aria-hidden="true">
          <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
        </svg>
        <h1 className="text-3xl md:text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
          GitHub Activity
        </h1>
      </div>

      <div className="w-full max-w-[1000px] mt-2 px-4 md:px-10 flex flex-col md:flex-row gap-10 items-stretch justify-center perspective-[1000px]">
        
        
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          onClick={() => setIsFlipped(!isFlipped)}
          className="w-full md:w-1/2 moving-border-container rounded-[20px] overflow-hidden cursor-pointer group"
        >
          <div className="moving-border-gradient opacity-50" />
          <div className="moving-border-content bg-[#030014]/60 backdrop-blur-xl p-8 rounded-[20px] w-full shadow-[0_0_30px_rgba(112,66,248,0.2)] flex flex-col h-full min-h-[320px] border border-white/5 group-hover:border-purple-500/30 transition-colors">
            
            <AnimatePresence mode="wait">
              {!isFlipped ? (
                <motion.div
                  key="front"
                  initial={{ rotateY: -90, opacity: 0 }}
                  animate={{ rotateY: 0, opacity: 1 }}
                  exit={{ rotateY: 90, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col gap-6 h-full w-full"
                >
                  <div className="flex justify-between items-center">
                    <h3 className="text-2xl font-bold text-white">GitHub Stats</h3>
                    <span className="text-[10px] uppercase tracking-wider text-cyan-400 animate-pulse font-semibold border border-cyan-500/30 px-2 py-1 rounded-full bg-cyan-500/10">Click to flip</span>
                  </div>
                  
                  {loading ? (
                    <div className="flex-1 flex flex-col gap-4 items-center justify-center">
                      <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-cyan-400"></div>
                      <p className="text-gray-400 text-sm animate-pulse text-center px-4">Please wait we are fetching Developer's stats</p>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-6 flex-1 justify-center">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10 flex flex-col items-center justify-center hover:bg-white/10 transition-colors">
                          <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">{stats.stars}</span>
                          <span className="text-gray-400 text-xs font-medium mt-1 uppercase tracking-wider text-center">Total Stars</span>
                        </div>
                        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10 flex flex-col items-center justify-center hover:bg-white/10 transition-colors">
                          <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">{stats.repos}</span>
                          <span className="text-gray-400 text-xs font-medium mt-1 uppercase tracking-wider text-center">Repositories</span>
                        </div>
                        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10 flex flex-col items-center justify-center hover:bg-white/10 transition-colors">
                          <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">{stats.followers}</span>
                          <span className="text-gray-400 text-xs font-medium mt-1 uppercase tracking-wider text-center">Followers</span>
                        </div>
                        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10 flex flex-col items-center justify-center hover:bg-white/10 transition-colors">
                          <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">{stats.following}</span>
                          <span className="text-gray-400 text-xs font-medium mt-1 uppercase tracking-wider text-center">Following</span>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key="back"
                  initial={{ rotateY: 90, opacity: 0 }}
                  animate={{ rotateY: 0, opacity: 1 }}
                  exit={{ rotateY: -90, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col items-center justify-center h-full w-full gap-4 relative"
                >
                  <div className="flex justify-between items-center w-full mb-2">
                    <h3 className="text-xl font-bold text-white">Yearly Contributions</h3>
                    <span className="text-gray-400 text-xs">Return ↺</span>
                  </div>
                  
                  <div className="w-full bg-[#030014]/50 rounded-xl p-2 border border-white/10 overflow-hidden flex items-center justify-center flex-1">
                    {GITHUB_USERNAME === "your-username" ? (
                      <p className="text-sm text-gray-400 text-center px-4 py-8">
                        Set <code className="text-cyan-400">GITHUB_USERNAME</code> in <code className="text-purple-400">components/main/github-stats.tsx</code> to display your live contribution chart.
                      </p>
                    ) : (
                      <img 
                        src={`https://ghchart.rshah.org/7042f8/${GITHUB_USERNAME}`}
                        alt={`${GITHUB_USERNAME}'s Github chart`}
                        className="w-full h-auto object-contain drop-shadow-[0_0_5px_rgba(112,66,248,0.5)] brightness-125 saturate-150 mix-blend-screen"
                      />
                    )}
                  </div>
                  <p className="text-xs text-gray-400 mt-2 text-center">Showing live contribution matrix from GitHub</p>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </motion.div>

        
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="w-full md:w-1/2 moving-border-container rounded-[20px] overflow-hidden"
        >
          <div className="moving-border-gradient opacity-50" />
          <div className="moving-border-content bg-[#030014]/60 backdrop-blur-xl p-8 rounded-[20px] w-full shadow-[0_0_30px_rgba(112,66,248,0.2)] flex flex-col gap-6 h-full min-h-[320px] border border-white/5"
          >
            <h3 className="text-2xl font-bold text-white mb-2">Top Languages</h3>
            
            {loading ? (
              <div className="flex-1 flex flex-col gap-4 items-center justify-center">
                <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-cyan-400"></div>
                <p className="text-gray-400 text-sm animate-pulse text-center px-4">Please wait we are fetching Developer's stats</p>
              </div>
            ) : (
              <div className="flex flex-col gap-5 flex-1 justify-center">
                {langs.map((lang, idx) => (
                  <div key={idx} className="flex flex-col gap-2">
                    <div className="flex justify-between items-center text-sm font-medium">
                      <div className="flex items-center gap-2 text-gray-200">
                        <span className="w-3 h-3 rounded-full shadow-[0_0_10px_currentColor]" style={{ backgroundColor: lang.color, color: lang.color }} />
                        {lang.name}
                      </div>
                      <span className="text-gray-400">{lang.percentage}%</span>
                    </div>
                    <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden border border-white/5">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${lang.percentage}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 + (idx * 0.1) }}
                        className="h-full rounded-full shadow-[0_0_10px_currentColor]"
                        style={{ backgroundColor: lang.color, color: lang.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </motion.div>

      </div>
    </section>
  );
};
