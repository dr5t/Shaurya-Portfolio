"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

export const GithubStats = () => {
  const [stats, setStats] = useState({ stars: 0, repos: 0, followers: 0, following: 0 });
  const [langs, setLangs] = useState<{name: string, count: number, color: string, percentage: string}[]>([]);
  const [loading, setLoading] = useState(true);
  
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    const fetchData = async () => {
      try {
        // Force a 3-second wait for the animation as requested
        const minWait = new Promise(resolve => setTimeout(resolve, 3000));
        
        const fetchGithub = async () => {
          const userRes = await fetch("https://api.github.com/users/dr5t");
          if (!userRes.ok) throw new Error("Failed");
          const userData = await userRes.json();
          
          const reposRes = await fetch("https://api.github.com/users/dr5t/repos?per_page=100");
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
        // Fallback data if rate limited
        setStats({ stars: 45, repos: 34, followers: 14, following: 4 });
        setLangs([
          { name: "TypeScript", count: 12, color: "#3178c6", percentage: "45.0" },
          { name: "JavaScript", count: 8, color: "#f1e05a", percentage: "30.0" },
          { name: "CSS", count: 4, color: "#563d7c", percentage: "15.0" },
          { name: "HTML", count: 3, color: "#e34c26", percentage: "10.0" },
        ]);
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
      <h1 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 pb-10 pt-4">
        GitHub Activity
      </h1>

      <div className="w-full max-w-[1000px] mt-10 px-4 md:px-10 flex flex-col md:flex-row gap-10 items-center justify-center">
        
        {/* GitHub Stats Box */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="w-full md:w-1/2 moving-border-container rounded-[20px] overflow-hidden"
        >
          <div className="moving-border-gradient opacity-50" />
          <div className="moving-border-content bg-[#030014]/95 backdrop-blur-xl p-8 rounded-[20px] w-full shadow-[0_0_30px_rgba(112,66,248,0.15)] flex flex-col gap-6 h-full min-h-[300px]"
          >
            <h3 className="text-2xl font-bold text-white mb-2">GitHub Stats</h3>
            
            {loading ? (
              <div className="flex-1 flex flex-col gap-4 items-center justify-center">
                <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-cyan-400"></div>
                <p className="text-gray-400 text-sm animate-pulse text-center px-4">Please wait we are fetching Developer's stats</p>
              </div>
            ) : (
              <div className="flex flex-col gap-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 rounded-lg p-4 border border-white/10 flex flex-col items-center justify-center">
                    <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">{stats.stars}</span>
                    <span className="text-gray-400 text-sm font-medium mt-1 uppercase tracking-wider text-center">Total Stars</span>
                  </div>
                  <div className="bg-white/5 rounded-lg p-4 border border-white/10 flex flex-col items-center justify-center">
                    <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">{stats.repos}</span>
                    <span className="text-gray-400 text-sm font-medium mt-1 uppercase tracking-wider text-center">Repositories</span>
                  </div>
                  <div className="bg-white/5 rounded-lg p-4 border border-white/10 flex flex-col items-center justify-center">
                    <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">{stats.followers}</span>
                    <span className="text-gray-400 text-sm font-medium mt-1 uppercase tracking-wider text-center">Followers</span>
                  </div>
                  <div className="bg-white/5 rounded-lg p-4 border border-white/10 flex flex-col items-center justify-center">
                    <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">{stats.following}</span>
                    <span className="text-gray-400 text-sm font-medium mt-1 uppercase tracking-wider text-center">Following</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Top Languages Box */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="w-full md:w-1/2 moving-border-container rounded-[20px] overflow-hidden"
        >
          <div className="moving-border-gradient opacity-50" />
          <div className="moving-border-content bg-[#030014]/95 backdrop-blur-xl p-8 rounded-[20px] w-full shadow-[0_0_30px_rgba(112,66,248,0.15)] flex flex-col gap-6 h-full min-h-[300px]"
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
                        <span className="w-3 h-3 rounded-full" style={{ backgroundColor: lang.color }} />
                        {lang.name}
                      </div>
                      <span className="text-gray-400">{lang.percentage}%</span>
                    </div>
                    <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${lang.percentage}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 + (idx * 0.1) }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: lang.color }}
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
