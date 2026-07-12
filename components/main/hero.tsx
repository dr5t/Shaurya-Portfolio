import HeroContent from "@/components/sub/hero-content";
import { Meteors } from "@/components/sub/meteors";

export const Hero = () => {
  return (
    <div className="relative flex flex-col h-auto sm:min-h-screen w-full overflow-hidden">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="rotate-180 absolute top-[-80px] sm:top-[-200px] md:top-[-340px] left-0 w-full h-[40vh] md:h-full object-cover -z-20"
      >
        <source src="/videos/blackhole.webm" type="video/webm" />
      </video>
      <Meteors number={20} />
      <HeroContent />
    </div>
  );
};
