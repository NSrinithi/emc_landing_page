import {Atom,RotateCcw,GraduationCap,UsersRound} from "lucide-react";

function WhoShouldJoin() {
    const audiences = [
        {
            id: 1,
            icon: Atom,
            color: "bg-orange-500",
            cardColor: "bg-orange-500/15",
            title: "Ambitious graduates",
            description:
                "Ready to break into the tech industry and build a powerful career in UIUX Design."
        },
        {
            id: 2,
            icon: RotateCcw,
            color: "bg-red-500",
            cardColor: "bg-red-500/15",
            title: "Professionals restarting their journey",
            description:
                "Who want to relaunch their careers with in-demand UIUX Design expertise."
        },
        {
            id: 3,
            icon: GraduationCap,
            color: "bg-blue-500",
            cardColor: "bg-blue-500/15",
            title: "Driven learners and students",
            description:
                "Committed to upskilling and staying ahead in the evolving tech landscape."
        },
        {
            id: 4,
            icon: UsersRound,
            color: "bg-purple-500",
            cardColor: "bg-purple-500/15",
            title: "Career Switchers",
            description:
                "Transition into a high-demand cloud career even without prior cloud experience — everything is taught from scratch."
        }
    ];
    return (
        <section className="px-3 py-10 sm:px-5 md:px-12 md:py-16 manrope-style" style={{
            background: "linear-gradient(100deg, #26320f 0%, #062b2b 25%, #0b082b 55%, #10072d 75%, #12302f 100%)"
        }}>
            <header className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white">
                <h1>Who Should Join <br /> This Course ?</h1>
            </header>
            <div className="mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
                {audiences.map((audience) => (
                    <article key={audience.id} className={`flex flex-col gap-3 justify-start ${audience.cardColor} rounded-2xl p-5 hover:scale-105 transition-transform duration-300`}>
                        <div className={`flex items-center justify-center w-12 h-12 rounded-full ${audience.color}`}>
                            <audience.icon size={24} color="white" />
                        </div>
                        <h2 className="text-sm md:text-lg font-semibold text-white">{audience.title}</h2>
                        <p className="text-[15px] md:text-base text-gray-300">{audience.description}</p>
                    </article>
                ))}
            </div>
        </section>
    )
}
export default WhoShouldJoin;