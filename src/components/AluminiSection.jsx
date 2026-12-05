import { useEffect, useRef, useState } from "react";

// Alumni Portraits
import gokulaPhoto from "../assets/image 154.png";
import karunyaPhoto from "../assets/Mask group.png";
import mahendranPhoto from "../assets/image 160.png";
import sathishPhoto from "../assets/image 162.png";
import abdulKalamPhoto from "../assets/image 164.png";
import muhammadFirasPhoto from "../assets/Mask group (1).png";
import bharadhwajPhoto from "../assets/Mask group (2).png";

// Company Logos
import accentureLogo from "../assets/image 254.png";
import freelancerLogo from "../assets/pngwing.com (2) 1.png";
import mahendranBadgeLogo from "../assets/image 161.png";
import janazaLogo from "../assets/image 163.png";
import hclLogo from "../assets/image 258.png";
import hexawareLogo from "../assets/image 256.png";
import consultLogo from "../assets/image 259.png";

const alumniData = [
    {
        id: "gokula",
        name: "A Gokula Krishnan",
        role: "Support Engineer",
        photo: gokulaPhoto,
        companyName: "Accenture",
        companyLogo: accentureLogo,
        companyHeight: "h-5 sm:h-6",
        invertLogo: true,
    },
    {
        id: "karunya",
        name: "Karunya Ganesan",
        role: "Front-End Developer",
        photo: karunyaPhoto,
        companyName: "Freelancer",
        companyLogo: freelancerLogo,
        companyHeight: "h-5 sm:h-6",
        invertLogo: true,
    },
    {
        id: "mahendran",
        name: "Mahendran",
        role: "Full Stack Developer",
        photo: mahendranPhoto,
        companyName: "Company Badge",
        companyLogo: mahendranBadgeLogo,
        companyHeight: "h-6 sm:h-7",
        invertLogo: true,
    },
    {
        id: "sathish",
        name: "Sathish Kumar",
        role: "Support Engineer",
        photo: sathishPhoto,
        companyName: "Janaza",
        companyLogo: janazaLogo,
        companyHeight: "h-6 sm:h-7",
        invertLogo: false,
    },
    {
        id: "abdul-kalam",
        name: "Abdul Kalam .S",
        role: "Data consultancy",
        photo: abdulKalamPhoto,
        companyName: "HCL",
        companyLogo: hclLogo,
        companyHeight: "h-4.5 sm:h-5.5",
        invertLogo: true,
    },
    {
        id: "muhammad-firas",
        name: "Muhammad Firas",
        role: "Full Stack Developer",
        photo: muhammadFirasPhoto,
        companyName: "Hexaware",
        companyLogo: hexawareLogo,
        companyHeight: "h-6 sm:h-7",
        invertLogo: true,
    },
    {
        id: "bharadhwaj",
        name: "Bharadhwaj",
        role: "Reactjs Developer",
        photo: bharadhwajPhoto,
        companyName: "Consult",
        companyLogo: consultLogo,
        companyHeight: "h-6 sm:h-7",
        invertLogo: true,
    },
];

export default function AlumniSection() {
    const trackRef = useRef(null);
    const [canScrollPrev, setCanScrollPrev] = useState(false);
    const [canScrollNext, setCanScrollNext] = useState(false);

    const updateScrollButtons = () => {
        const el = trackRef.current;
        if (!el) return;
        const hasOverflow = el.scrollWidth > el.clientWidth + 4;
        setCanScrollPrev(hasOverflow && el.scrollLeft > 4);
        setCanScrollNext(
            hasOverflow && el.scrollLeft < el.scrollWidth - el.clientWidth - 4
        );
    };

    useEffect(() => {
        updateScrollButtons();
        window.addEventListener("resize", updateScrollButtons);
        return () => window.removeEventListener("resize", updateScrollButtons);
    }, []);

    const scrollByCards = (direction) => {
        const el = trackRef.current;
        if (!el) return;
        const step = Math.max(el.clientWidth * 0.65, 220);
        el.scrollBy({
            left: direction * step,
            behavior: "smooth",
        });
    };

    return (
        <section
            id="alumni"
            style={{
                background:
                    "radial-gradient(38% 90% at 4% 28%, rgba(62, 82, 24, 0.52) 0%, transparent 72%), radial-gradient(45% 85% at 54% 25%, rgba(16, 20, 56, 0.72) 0%, transparent 72%), linear-gradient(90deg, #161d0b 0%, #0b1814 24%, #06091f 58%, #07141f 100%)",
            }}
            className="flex w-full items-center overflow-hidden bg-[#06091f] py-8 font-sans text-white antialiased sm:py-10 md:min-h-[600px] md:py-12"
        >
            <style>{`
        .alumni-scroll-track::-webkit-scrollbar {
          display: none;
        }
      `}</style>

            <div className="mx-auto flex w-full max-w-[1440px] flex-col justify-between gap-6 px-4 sm:gap-8 sm:px-6 md:gap-10 md:px-[40px]">
                {/* Header Row + Left/Right Navigation Arrows */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <h2 className="max-w-[560px] text-[26px] leading-[1.15] font-bold tracking-[-0.02em] text-white sm:text-[36px] md:text-[44px]">
                        Successful Alumni Placed in
                        <br />
                        Top Companies
                    </h2>

                    <div className="flex shrink-0 items-center gap-2 self-end sm:self-auto sm:pt-0.5">
                        <button
                            type="button"
                            onClick={() => scrollByCards(-1)}
                            disabled={!canScrollPrev}
                            aria-label="Previous alumni"
                            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-[8px] border border-white/10 bg-white/[0.06] text-base text-white/85 transition-colors hover:bg-white/[0.12] hover:text-white disabled:cursor-not-allowed disabled:opacity-35 sm:h-10 sm:w-10"
                        >
                            ←
                        </button>
                        <button
                            type="button"
                            onClick={() => scrollByCards(1)}
                            disabled={!canScrollNext}
                            aria-label="Next alumni"
                            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-[8px] border border-white/10 bg-white/[0.06] text-base text-white/85 transition-colors hover:bg-white/[0.12] hover:text-white disabled:cursor-not-allowed disabled:opacity-35 sm:h-10 sm:w-10"
                        >
                            →
                        </button>
                    </div>
                </div>

                {/* Horizontal Alumni Cards Row */}
                <div
                    ref={trackRef}
                    onScroll={updateScrollButtons}
                    style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
                    className="alumni-scroll-track flex snap-x snap-mandatory gap-3.5 overflow-x-auto scroll-smooth pb-1 sm:gap-5 md:gap-6"
                >
                    {alumniData.map((person) => (
                        <article
                            key={person.id}
                            className="flex min-h-[196px] w-[158px] shrink-0 snap-start flex-col items-center justify-center gap-2 rounded-[12px] border border-white/10 bg-white/[0.08] px-3 py-4 text-center backdrop-blur-xs sm:min-h-[216px] sm:w-[186px] md:min-h-[228px] md:w-[206px] md:px-3.5"
                        >
                            <img
                                src={person.photo}
                                alt={person.name}
                                className="h-10 w-10 rounded-full border border-white/15 object-cover sm:h-11 sm:w-11"
                            />

                            <h3 className="line-clamp-1 text-[13.5px] leading-[18px] font-semibold text-white sm:text-[15px] sm:leading-[20px]">
                                {person.name}
                            </h3>

                            <p className="line-clamp-1 text-[11.5px] leading-[16px] font-normal text-white/70 sm:text-[13px] sm:leading-[18px]">
                                {person.role}
                            </p>

                            <div className="flex h-8 w-full items-center justify-center sm:h-9">
                                <img
                                    src={person.companyLogo}
                                    alt={person.companyName}
                                    className={`${person.companyHeight} w-auto max-w-[120px] object-contain sm:max-w-[136px] ${person.invertLogo ? "brightness-0 invert" : "rounded-[4px]"
                                        }`}
                                />
                            </div>
                        </article>
                    ))}
                </div>

                {/* Centered CTA Button */}
                <div className="flex justify-center">
                    <a
                        href="http://localhost:5173/#reserve"
                        className="inline-flex h-[44px] w-full max-w-[280px] cursor-pointer items-center justify-center rounded-[8px] bg-white px-6 text-[14.5px] font-semibold text-[#111827] shadow-[0_8px_24px_rgba(0,0,0,0.4)] transition-all duration-150 hover:bg-gray-100 active:translate-y-[0.5px] sm:h-[48px] sm:w-auto sm:max-w-none sm:px-8 sm:text-[16px] md:text-[17px]"
                    >
                        Reserve Your Spot Now
                    </a>
                </div>
            </div>
        </section>
    );
}