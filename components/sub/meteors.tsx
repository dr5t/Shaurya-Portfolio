"use client";

import { cn } from "@/lib/utils";
import React, { useEffect, useState } from "react";

export const Meteors = ({
  number,
  className,
}: {
  number?: number;
  className?: string;
}) => {
  const [meteors, setMeteors] = useState<
    { left: string; delay: string; duration: string }[]
  >([]);

  useEffect(() => {
    const meteorsArr = new Array(number || 20).fill(true).map(() => ({
      left: Math.floor(Math.random() * (1200 - -800) + -800) + "px",
      delay: (Math.random() * (1.2 - 0.2) + 0.2).toFixed(2) + "s",
      duration: Math.floor(Math.random() * (8 - 2) + 2) + "s",
    }));
    setMeteors(meteorsArr);
  }, [number]);

  return (
    <>
      {meteors.map((el, idx) => (
        <span
          key={"meteor" + idx}
          className={cn(
            "animate-meteor absolute top-0 left-1/2 h-[2px] w-[2px] rounded-[9999px] bg-cyan-400 shadow-[0_0_0_1px_#ffffff10] rotate-[215deg]",
            "before:content-[''] before:absolute before:top-1/2 before:transform before:-translate-y-[50%] before:w-[70px] before:h-[2px] before:bg-gradient-to-r before:from-cyan-500 before:to-transparent",
            className
          )}
          style={{
            top: 0,
            left: el.left,
            animationDelay: el.delay,
            animationDuration: el.duration,
          }}
        ></span>
      ))}
    </>
  );
};
