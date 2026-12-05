import oracleLogo from "../assets/image 207672.png";
import capitalOneLogo from "../assets/image 207674.png";
import accentureLogo from "../assets/image 207675.png";
import deloitteLogo from "../assets/image 207676.png";
import tcsLogo from "../assets/image 207677.png";

const companies = [
    { name: "Oracle", src: oracleLogo, heightClass: "h-5 md:h-6" },
    { name: "Capital One", src: capitalOneLogo, heightClass: "h-7 md:h-8" },
    { name: "Accenture", src: accentureLogo, heightClass: "h-7 md:h-8" },
    { name: "Deloitte", src: deloitteLogo, heightClass: "h-6 md:h-7" },
    { name: "TCS", src: tcsLogo, heightClass: "h-8 md:h-9" },
];

export default function CompaniesSection() {
    return (
        <section
            id="hiring-companies"
            className="w-full overflow-hidden bg-white py-12 font-sans antialiased md:py-16"
        >
            <style>{`
        @keyframes companiesMarquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-companies-marquee {
          display: flex;
          width: max-content;
          animation: companiesMarquee 22s linear infinite;
        }
        .animate-companies-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>

            {/* Section Title */}
            <div className="w-full px-6 text-center">
                <h2 className="text-[14px] leading-[20px] font-medium text-[#374151] md:text-[15px]">
                    Top Companies on the look for UIUX Designer
                </h2>
            </div>

            {/* Full-Length Auto-Scrolling Horizontal Logo Strip */}
            <div className="relative mt-8 w-full overflow-hidden">
                {/* Soft Left & Right Edge Fades */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 bottom-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent md:w-28"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 right-0 bottom-0 z-10 w-16 bg-gradient-to-l from-white to-transparent md:w-28"
                />

                {/* Duplicated Track for Seamless Infinite Scroll */}
                <div className="animate-companies-marquee items-center">
                    {[...companies, ...companies, ...companies, ...companies].map(
                        (company, index) => (
                            <div
                                key={`${company.name}-${index}`}
                                className="flex shrink-0 items-center justify-center px-8 md:px-14"
                            >
                                <img
                                    src={company.src}
                                    alt={company.name}
                                    className={`${company.heightClass} w-auto object-contain select-none`}
                                />
                            </div>
                        )
                    )}
                </div>
            </div>
        </section>
    );
}