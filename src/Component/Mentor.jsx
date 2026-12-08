import MentorImg from '../assets/mentorimg.png'
import Quote from '../assets/quote.png'
import Person1 from '../assets/person1.png'
import Person2 from '../assets/person2.png'
import Person3 from '../assets/person3.png'
import Person4 from '../assets/person4.png'
import Person5 from '../assets/person5.png'
import { motion } from 'framer-motion'

function Mentor(){

    return(
        <div className="bg-[#f6f5f4]  font-['Inter']">
            <div className="p-5 md:p-8 lg:p-10 mx-1 md:mx-10 lg:mx-20">

                {/* Heading */}
                <article className="text-center">
                    <h1 className="text-3xl md:text-4xl lg:text-5xl text-[#1b222c] mb-5 font-semibold">Meet the steller Mentor <br /> who will teach you</h1>
                    <p className="text-[1rem] md:text-xl lg:text-2xl text-[#4b5058] mt-5">Get an exclusive chance to learn directly from India's best <br className="hidden md:block" /> Digital Marketing experts, Growth Hackers, CMOs, LIVE and Online.</p>
                </article>

                <section className='bg-white rounded-xl p-3 md:p-5 flex flex-col lg:flex-row items-center gap-6 my-10'>

                    {/* Mentor Image */}
                    <motion.article 
                    initial={{ opacity: 0, x: -60 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className='bg-[#ebe7e2] w-60 md:w-96 lg:w-85 relative rounded-md'>
                        <img className='w-full h-90 md:h-120 p-3 lg:h-108 object-cover'
                         src={MentorImg} alt="Mentor Image" />
                        
                        {/* Students Badge */}
                        <motion.div
                        initial={{ opacity: 0, scale: 0.7 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                         className='bg-white rounded-md absolute flex gap-1 items-center bottom-9 left-3.5 md:left-18 lg:left-12 px-1 md:px-3 py-2'>
                            <section className='flex items-center shrink-0'>
                                    <img src={Person1} alt="Person Image" />
                                    <img src={Person2} alt="Person Image" className='-ml-2'/>
                                    <img src={Person3} alt="Person Image" className='-ml-2'/>
                                    <img src={Person4} alt="Person Image" className='-ml-2'/>
                                    <img src={Person5} alt="Person Image" className='-ml-2'/>
                            </section>

                            <div className='whitespace-nowrap'>
                                <p className='text-[0.8rem]'>2500+ Students <span className='text-[0.6rem] text-[#727478]'>Trained</span></p>
                            </div>
                        </motion.div>
                    </motion.article>

                    <motion.article 
                    initial={{ opacity: 0, x: 60 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className='flex-1 w-full'>
                        <div className='relative'>
                            <p className='text-[#191f28] text-lg md:text-xl lg:text-2xl italic leading-8 md:leading-9 lg:leading-10'>I'm excited to guide participants through a 21-day journey into modern product design using Figma and powerful AI tools. 🚀 In each session, I'll break down real design workflows, showing how great interfaces are actually built in the industry. We'll explore everything from design fundamentals to scalable systems, while using AI to speed up creativity and problem-solving. By the end of the masterclass, participants won't just learn design they'll build, experiment, and think like real product designers. ✨</p>
                            <div className='absolute top-0 left-0'>
                                <img src={Quote} alt="Quote image" className='w-8 md:w-10'/>
                            </div>
                        </div>
                        <h3 className="text-2xl md:text-3xl lg:text-4xl text-[#272e37] mt-5 mb-2 font-bold">- Vasanth Ravi</h3>
                        <p className='text-base md:text-lg mt-4'>Product designer at Become</p>
                    </motion.article>
                </section>
            </div>
        </div>
    )
}

export default Mentor