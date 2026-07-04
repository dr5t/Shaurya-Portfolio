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
        {/* GitHub Stats Card */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="moving-border-container rounded-[20px] overflow-hidden w-full xl:w-1/2"
        >
          <div className="moving-border-gradient opacity-50" />
          <div className="moving-border-content bg-[#030014]/90 backdrop-blur-xl p-4 md:p-8 flex justify-center items-center h-full rounded-[20px]">
            {/* Using standard img tag because it's a dynamic SVG that changes frequently */}
            <img 
              src="https://github-readme-stats.vercel.app/api?username=dr5t&show_icons=true&theme=radical&bg_color=030014&hide_border=true&title_color=b49bff&text_color=e2e8f0&icon_color=00c2ff" 
              alt="GitHub Stats" 
              className="w-full object-contain filter drop-shadow-[0_0_15px_rgba(112,66,248,0.3)]"
            />
          </div>
        </motion.div>

        {/* GitHub Top Languages Card */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="moving-border-container rounded-[20px] overflow-hidden w-full xl:w-1/2"
        >
          <div className="moving-border-gradient opacity-50" />
          <div className="moving-border-content bg-[#030014]/90 backdrop-blur-xl p-4 md:p-8 flex justify-center items-center h-full rounded-[20px]">
            <img 
              src="https://github-readme-stats.vercel.app/api/top-langs/?username=dr5t&layout=compact&theme=radical&bg_color=030014&hide_border=true&title_color=b49bff&text_color=e2e8f0" 
              alt="Top Languages" 
              className="w-full object-contain filter drop-shadow-[0_0_15px_rgba(0,194,255,0.3)]"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
