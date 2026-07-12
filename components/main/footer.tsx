import Link from "next/link";

import { FOOTER_DATA } from "@/constants";

export const Footer = () => {
  return (
    <div className="w-full h-full bg-transparent text-gray-200 shadow-lg p-[15px]">
      <div className="w-full flex flex-col items-center justify-center m-auto">
        <div className="w-full h-full grid grid-cols-3 gap-2 md:flex md:flex-row md:items-start md:justify-around md:gap-0">
          {FOOTER_DATA.map((column) => (
            <div
              key={column.title}
              className="min-w-0 h-auto flex flex-col items-center justify-start"
            >
              <h3 className="font-bold text-[13px] md:text-[16px] text-center whitespace-nowrap">{column.title}</h3>
              {column.data.map(({ icon: Icon, name, link }) => (
                <Link
                  key={`${column.title}-${name}`}
                  href={link}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex flex-row items-center my-[8px] md:my-[15px] text-gray-300 hover:text-purple-400 transition-colors"
                >
                  {Icon && <Icon className="text-xs md:text-sm" />}
                  <span className="text-[11px] md:text-[15px] ml-[4px] md:ml-[6px] truncate max-w-[80px] sm:max-w-none">{name}</span>
                </Link>
              ))}
            </div>
          ))}
        </div>

        <div className="mb-[20px] mt-[15px] text-[12px] md:text-[15px] text-center text-gray-500">
          &copy; Shaurya Tiwari {new Date().getFullYear()} Inc. All rights reserved.
        </div>
      </div>
    </div>
  );
};
