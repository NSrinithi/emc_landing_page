import aiLogo from "../assets/ai.png";
import figmaLogo from "../assets/figma.png";
import { motion } from "framer-motion";

export default function HeroSection() {
    return (
        <section
            id="masterclass"
            className="relative mx-auto w-full max-w-[1440px] overflow-hidden bg-white px-6 pt-12 pb-20 font-sans antialiased md:px-[100px] md:pt-[76px] md:pb-[96px]"
        >
            <div className="relative z-10 mx-auto flex max-w-[960px] flex-col items-center text-center">
                {/* Larger Headline Only with AI / Figma Icons */}
                <motion.h1
                 initial={{ opacity: 0, y: 50 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ duration: 1, ease: "easeOut" }}
                 className="text-[44px] leading-[1.18] font-bold tracking-[-0.025em] text-[#111827] sm:text-[52px] md:text-[60px]">
                    <span className="inline-flex flex-wrap items-center justify-center gap-3">
                        <span>Master UI/UX Design with</span>
                        <img
                            src={aiLogo}
                            alt="AI"
                            className="inline-block h-[44px] w-auto shrink-0 object-contain align-middle sm:h-[52px] md:h-[58px]"
                        />
                    </span>

                    <span className="mt-2.5 inline-flex flex-wrap items-center justify-center">
                        <span className="mr-3">Using</span>
                        <span className="inline-flex items-center align-middle">
                            <img
                                src={figmaLogo}
                                alt="Figma"
                                className="inline-block h-[46px] w-auto shrink-0 object-contain sm:h-[54px] md:h-[58px]"
                            />
                            <span className="-ml-0.5">igma</span>
                        </span>
                    </span>
                </motion.h1>

                {/* Subtitle & Description */}
                <motion.p 
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="mt-6 text-[20px] leading-[28px] font-semibold text-[#C84B31] sm:text-[22px] md:text-[24px]">
                    Beginner to Portfolio - Ready Designer
                </motion.p>

                <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.6 }}
                className="mt-3 max-w-[640px] text-[15.5px] leading-[24px] font-normal text-[#6B7280] md:text-[17px] md:leading-[26px]">
                    Learn modern UI/UX design step-by-step and create real website and app
                    <br className="hidden sm:inline" /> design using industry workflows.
                </motion.p>

                {/* Curved Date, Time & Duration Box with Clean Layered Shadow */}
                <motion.div 
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
                className="mt-9 flex w-full max-w-[680px] flex-wrap items-center justify-center rounded-[24px] border border-[#E5E7EB]/80 bg-white px-5 py-5 shadow-[0_12px_32px_rgba(15,23,42,0.08),0_2px_6px_rgba(15,23,42,0.04)] sm:flex-nowrap sm:divide-x sm:divide-[#E5E7EB]">
                    <div className="flex w-full flex-col items-center px-5 py-2 sm:w-auto sm:flex-1 sm:py-0">
                        <span className="text-[13.5px] leading-[18px] font-normal text-[#6B7280] md:text-[14px]">
                            Date of Master Class
                        </span>
                        <span className="mt-1 text-[16px] leading-[22px] font-bold text-[#111827] md:text-[18px] md:leading-[24px]">
                            Apr 01 - 2026
                        </span>
                    </div>

                    <div className="flex w-full flex-col items-center px-5 py-2 sm:w-auto sm:flex-1 sm:py-0">
                        <span className="text-[13.5px] leading-[18px] font-normal text-[#6B7280] md:text-[14px]">
                            Time for Master Class
                        </span>
                        <span className="mt-1 text-[16px] leading-[22px] font-bold text-[#111827] md:text-[18px] md:leading-[24px]">
                            8:00 - 9:00 PM
                        </span>
                    </div>

                    <div className="flex w-full flex-col items-center px-5 py-2 sm:w-auto sm:flex-1 sm:py-0">
                        <span className="text-[13.5px] leading-[18px] font-normal text-[#6B7280] md:text-[14px]">
                            Duration
                        </span>
                        <span className="mt-1 text-[16px] leading-[22px] font-bold text-[#111827] md:text-[18px] md:leading-[24px]">
                            1 Hour/Day
                        </span>
                    </div>
                </motion.div>

                {/* CTA Button */}
                <a
                    href="#reserve"
                    style={{
                        background: "linear-gradient(180deg, #344761 0%, #1B2432 100%)",
                        borderColor: "#5B6B80",
                        boxShadow: "0 4px 10px rgba(15, 23, 42, 0.22)",
                    }}
                    className="mt-8 inline-flex h-[50px] cursor-pointer items-center justify-center rounded-[8px] border px-8 text-center text-[16px] leading-none font-medium text-white transition-all duration-150 hover:brightness-110 active:translate-y-[0.5px] md:text-[17px]"
                >
                    Reserve Your Spot Now
                </a>
            </div>
        </section>
    );
}