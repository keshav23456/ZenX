import { BackgroundRippleEffect } from "./ui/background-ripple-effect";
import {HoverBorderGradient} from "./ui/hover-border-gradient";

export function Hero() {
  return (
    <div className=" flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-white dark:bg-black">
      
      <BackgroundRippleEffect />
      <HoverBorderGradient >
        huibdfv
      </HoverBorderGradient>

      <div className="relative w-full max-w-5xl px-4 py-20 flex flex-col items-center justify-center">
       
        
        {/* Foreground Text Layer */}
        <div className="relative z-10 text-center">
          <h2 className="text-5xl font-extrabold text-black dark:text-white md:text-7xl">
            ZENX
          </h2>
          <p className="mt-4 text-base md:text-lg text-neutral-700 dark:text-neutral-400 tracking-widest">
            PARTNERS
          </p>
        </div>
      </div>
    </div>
  );
}
