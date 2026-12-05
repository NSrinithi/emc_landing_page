import { UserRound, NotebookPen, BriefcaseBusiness, HandHelping } from "lucide-react";
import face1 from "../assets/face1.png";
import face2 from "../assets/face2.png";
import face3 from "../assets/face3.png";
import face4 from "../assets/face4.png";
function Enrollments() {
    return (
        <section className="px-5 py-16 md:px-12 manrope-style" style={{
            background: "linear-gradient(100deg, #26320f 0%, #062b2b 25%, #0b082b 55%, #10072d 75%, #12302f 100%)"
        }}
        >
            <header className="text-left text-white">
                <h1 className="text-2xl sm:text-3xl font-bold mb-2">Enrollment is now open for you to begin</h1>
                <p>Boost your coding skills with daily sessions - get interview-ready with confidence!</p>
            </header>
            <div className="mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-5 text-white mt-6 items-stretch">
                <div className="md:col-span-2 grid grid-rows-[auto_1fr] gap-5 h-full">
                    <div className="bg-white/10 rounded-xl grid grid-cols-3 gap-1 px-4 py-6">
                        <div className="border-r border-white/50 pr-3">
                            <h1>Date of Master Class</h1>
                            <p className="font-semibold italic">Apr 01-2026</p>
                        </div>
                        <div className="border-r border-white/50  px-3">
                            <h1>Live Class Duration</h1>
                            <p className="font-semibold italic">8.00 - 9.00 PM</p>
                        </div>
                        <div className="pl-3">
                            <h1 >Time for Live Class</h1>
                            <p className="font-semibold italic">1 Hour/Day</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div className="bg-white/10 rounded-2xl flex flex-row items-center gap-2 px-5 py-8 h-full">
                            <div className="bg-red-500 flex items-center justify-center w-8 h-8 rounded-md">
                                <UserRound size={20} color="white" />
                            </div>
                            <p>Boost Your Career Growth</p>
                        </div>
                        <div className="bg-white/10 rounded-2xl flex flex-row items-center gap-2 px-5 py-8 h-full">
                            <div className="bg-blue-500 flex items-center justify-center w-8 h-8 rounded-md">
                                <NotebookPen size={20} color="white" />
                            </div>
                            <p>Real World Challenges</p>
                        </div>
                        <div className="bg-white/10 rounded-2xl flex flex-row items-center gap-2 px-5 py-8 h-full">
                            <div className="bg-yellow-500 flex items-center justify-center w-8 h-8 rounded-md">
                                <BriefcaseBusiness size={20} color="white" />
                            </div>
                            <p>Career Opportunities</p>
                        </div>
                        <div className="bg-white/10 rounded-2xl flex flex-row items-center gap-2 px-5 py-8 h-full">
                            <div className="bg-purple-500 flex items-center justify-center w-8 h-8 rounded-md">
                                <HandHelping size={20} color="white" />
                            </div>
                            <p>Gain Hands-On Experience</p>
                        </div>
                    </div>
                </div>
                <article className="bg-white/10 rounded-2xl  px-5 py-8">
                    <h3 className="text-2xl font-semibold">Full Access Plan</h3>
                    <div className="flex flex-row gap-4 items-center mt-3 relative">
                        <p className="text-lg line-through">₹9,999</p>
                        <p className="text-4xl font-bold">₹5,999/-</p>
                        <p className="text-sm font-semibold bg-purple-400 absolute text-black top-8 right-10 px-2 py-1">Offer Price</p>
                    </div>
                    <div className="flex flex-col">
                        <div className="flex flex-row items-center gap-3 mt-5">
                            <span className="h-6 w-6 bg-black text-white rounded-full flex items-center justify-center">
                                ✓
                            </span>
                            <h1>One Time Payment</h1>
                        </div>
                        <div className="flex flex-row items-center gap-3 mt-5">
                            <span className="h-6 w-6 bg-black text-white rounded-full flex items-center justify-center">
                                ✓
                            </span>
                            <h1>Lifetime Access</h1>
                        </div>
                        <div className="flex flex-row items-center gap-3 mt-5">
                            <span className="h-6 w-6 bg-black text-white flex items-center justify-center rounded-full">
                                ✓
                            </span>
                            <h1>Live Classes + Recordings</h1>
                        </div>
                    </div>
                    <div className="flex mt-8">
                        <button className="cursor-pointer bg-white text-gray-900 px-8 py-3 rounded-md font-semibold hover:bg-gray-200 transition-colors duration-300">
                            Reserve Your Spot Now
                        </button>
                    </div>
                    <div className="flex flex-row items-center justify-center gap-2 mt-5">
                        <div className="flex items-center -space-x-2">
                            <img src={face1} alt="Face 1" className="h-6 w-6 rounded-full border border-white" />
                            <img src={face2} alt="Face 2" className="h-6 w-6 rounded-full border border-white" />
                            <img src={face3} alt="Face 3" className="h-6 w-6 rounded-full border border-white" />
                            <img src={face4} alt="Face 4" className="h-6 w-6 rounded-full border border-white" />
                            <p className="text-sm bg-white/10 rounded-full border border-white px-1.5 py-0.5">+180</p>
                        </div>
                        <p className="text-sm">Are already Enrolled for this weeks</p>
                    </div>
                </article>
            </div>
            <div className="flex justify-center mt-8">
                <button className="cursor-pointer bg-white text-gray-900 px-8 py-3 rounded-md font-semibold hover:bg-gray-200 transition-colors duration-300">
                    Reserve Your Spot Now
                </button>
            </div>
        </section>
    )
}
export default Enrollments;