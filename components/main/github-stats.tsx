"use client";

import React from "react";
import { motion } from "framer-motion";

export const GithubStats = () => {
  return (
    <section
      id="github"
      className="flex flex-col items-center justify-center py-20 w-full relative z-[20]"
    >
      <h1 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 py-10">
        GitHub Activity
      </h1>

      <div className="w-full max-w-[1000px] mt-10 px-10 flex flex-col xl:flex-row gap-10 items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-10 justify-center items-center w-full max-w-[1000px]"
        >
          
          {/* GitHub Activity Graph */}
          <div className="w-full flex flex-col items-center">
            <div className="bg-[#0f0b29]/50 border border-[#7042f830] rounded-xl p-4 hover:border-[#7042f880] transition-all w-full shadow-[0_0_15px_rgba(112,66,248,0.1)]">
              <h3 className="text-gray-300 font-semibold mb-4 text-center">Contribution Graph</h3>
              <img 
                src="https://github-readme-activity-graph.vercel.app/graph?username=dr5t&bg_color=030014&color=00c2ff&line=b49bff&point=ffffff&area=true&hide_border=true" 
                alt="GitHub Activity Graph" 
                className="w-full object-contain"
              />
            </div>
          </div>

          {/* GitHub Streak Stats */}
          <div className="w-full md:w-2/3 flex flex-col items-center">
            <div className="bg-[#0f0b29]/50 border border-[#7042f830] rounded-xl p-4 hover:border-[#7042f880] transition-all w-full shadow-[0_0_15px_rgba(112,66,248,0.1)]">
              <h3 className="text-gray-300 font-semibold mb-4 text-center">Contribution Streak</h3>
              <img 
                src="https://streak-stats.demolab.com/?user=dr5t&theme=radical&background=030014&border=00000000" 
                alt="GitHub Streak" 
                className="w-full object-contain"
              />
            </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
};
