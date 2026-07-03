import Image from "next/image";
import Link from "next/link";

type ProjectCardProps = {
  src: string;
  title: string;
  description: string;
  link: string;
};

export const ProjectCard = ({
  src,
  title,
  description,
  link,
}: ProjectCardProps) => {
  return (
    <Link
      href={link}
      target="_blank"
      rel="noreferrer noopener"
      className="moving-border-container rounded-lg group h-full flex flex-col flex-1"
    >
      <div className="moving-border-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="moving-border-content flex-1 rounded-lg flex flex-col items-start justify-start overflow-hidden border border-[#2A0E61]/50 w-full">
        <div className="relative w-full aspect-video overflow-hidden">
          <Image
            src={src}
            alt={title}
            width={1000}
            height={1000}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        </div>

        <div className="p-4 bg-[#030014] w-full flex-grow flex flex-col gap-2">
          <h1 className="text-2xl font-semibold text-white group-hover:text-[#b49bff] transition-colors">{title}</h1>
          <p className="text-gray-300 text-sm leading-relaxed">{description}</p>
        </div>
      </div>
    </Link>
  );
};
