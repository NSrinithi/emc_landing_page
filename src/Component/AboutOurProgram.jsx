function AboutOurProgram(){

    return(
        <div className="bg-white font-['Inter']">
            <div className="p-5 md:p-8 lg:p-10 mx-5 md:mx-10 lg:mx-20">
                <section className="flex flex-col lg:flex-row justify-center md:justify-between items-center gap-5 my-5">
                    <article>
                        <h1 className="text-3xl md:text-center lg:text-left md:text-4xl lg:text-5xl text-[#1c232d] mb-5 font-semibold">What Our Students Like Most <br className="hidden md:block" /> About Our Program</h1>
                        <p className="text-base md:text-center lg:text-left md:text-lg lg:text-xl mt-7 text-[#727478]">Our support team is here to help you kick off your summer learning journey, <br className="hidden md:block" /> ans we're just a message away if you hit any bumps along the way.</p>
                    </article> 

                    {/* Contact */}
                    <article className="bg-linear-to-r from-[#c1dffd] via-[#f5dfe6] to-[#fee7c3] inline-flex h-fit w-fit gap-3 md:gap-5 justify-around items-center p-4 md:p-6 py-3 md:py-4 rounded-xl">
                        <div className="inline-flex p-3 text-xl rounded-xl bg-black text-white">
                            <i className="fa-solid fa-phone"></i>
                        </div>
                        <div>
                            <p className="text-sm md:text-base lg:text-[1.1rem] text-[#1c232d]">For any doubts related to this course</p>
                            <h4 className="text-lg md:text-xl font-bold my-1">+91 8015561309</h4>
                        </div>
                    </article>
                </section>

                <section className="text-base md:text-lg lg:text-[1.1rem]">
                    <ul className="list-disc list-inside flex justify-start md:justify-around lg:justify-start gap-3 my-10 flex-wrap">
                        <li>Simplified Teaching</li>
                        <li>Weekly Rewards</li>
                        <li>Doubt clarification from mentors</li>
                        <li>Lifetime community access</li>
                        <li>Live classes</li>
                    </ul>
                </section>
            </div>
        </div>
    )
}

export default AboutOurProgram