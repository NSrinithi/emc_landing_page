import { useState } from "react"
import { motion } from "framer-motion";

function Questions(){

    const [activeIndex,setActiveIndex]=useState(null)

    const faq=[
        {
            question: "What do I need to join the master class?",
            answer: "You need a laptop or computer, a stable internet connection, and an interest in learning."
        },
        {
            question: "What do I need to join the master class?",
            answer: "You can join the master class by completing the registration process."
        },
        {
            question: "Can I join if I'm on vacation or traveling?",
            answer: "Yes, you can join from anywhere as long as you have an internet connection."
        },
        {
            question: "How much time should I dedicate each day?",
            answer: "We recommend dedicating 2 to 3 hours every day to get the most out of the master class."
        },
        {
            question: "Will I get a certificate after completing the Master Class?",
            answer: "Yes, you will receive a certificate after successfully completing the master class."
        },
        {
            question: "Can I access the content after the Master Class ends?",
            answer: "Yes, you will have lifetime access to the class recordings and learning materials, so you can revisit them anytime."
        }
    ]

    const handleView=(index)=>{
        setActiveIndex(activeIndex === index ? null: index)
    }

    const handleSubmit=(e)=>{
        e.preventDefault();
        alert("Your request has been submitted!")
        e.target.reset()
    }

    return(
        <div className="bg-white mt-10 font-['Inter']">
            <div className="p-5 md:p-8 lg:p-10 mx-5 md:mx-10 lg:mx-20">
                <h1 className="text-3xl text-center md:text-4xl lg:text-5xl text-[#1c232d] mb-10 font-semibold">Frequently Asked Questions</h1>
                
                <section className="flex flex-col md:flex-row justify-around gap-5">

                    {/* Questions with answers */}
                    <section className="bg-[#fafbfc] rounded-lg w-full md:w-[55%] text-[#1b222c] text-sm md:text-base lg:text-lg font-semibold">
                        <div>
                            {
                                faq.map((item,index)=>{
                                    return (
                                    <motion.div 
                                    initial={{ opacity: 0, y: 25 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    key={index} className="bg-white border-2 border-gray-200 mb-3 md:mr-10 rounded-lg hover:cursor-pointer">
                                        
                                        {/* Question */}
                                        <article className="flex justify-between items-center p-3"
                                         onClick={()=>handleView(index)}>
                                            <h3>{item.question}</h3>
                                            <span className="text-xl">{activeIndex === index ? "-" : "+"}</span>
                                        </article>

                                        {/* Answer */}
                                        {
                                            activeIndex === index && (
                                                <article className="p-3">
                                                    {item.answer}
                                                </article>
                                            )
                                        }
                                    </motion.div>
                                )})
                            }
                        </div>
                    </section>

                    {/* Ask your Questions */}
                    <section>
                        <div className=" w-full px-3 border-2 border-gray-200 text-[#1b222c] rounded-lg">
                            <h2 className="text-center text-base md:text-lg lg:text-xl my-1 font-semibold p-3">Do you have more question?</h2>
                            <hr className="border-gray-200"/>
                            <form onSubmit={handleSubmit} className="text-sm md:text-base lg:text-lg px-3">

                                {/* Name */}
                                <div className="mt-6">
                                    <label htmlFor="name" className="font-semibold">Name<sup className="text-red-500">★</sup></label>
                                    <input type="text" id="name" required className="border-2 border-gray-200 mt-1 p-2 outline-0 rounded-lg w-full"/>
                                </div>

                                {/* Email */}
                                <div className="mt-6">
                                    <label htmlFor="email" className="font-semibold">Email<sup className="text-red-500">★</sup></label>
                                    <input type="email" id="email" required className="border-2 border-gray-200 mt-1 p-2 outline-0 rounded-lg w-full"/>
                                </div>

                                {/* Phone Number */}
                                <div className="mt-6">
                                    <label htmlFor="number" className="font-semibold">Phone Number<sup className="text-red-500">★</sup></label>
                                    <input type="tel" id="number" required maxLength={10} pattern="[0-9]{10}" className="border-2 border-gray-200 mt-1 p-2 outline-0 rounded-lg w-full"/>
                                </div>

                                {/* Help */}
                                <div className="mt-6">
                                    <label htmlFor="help" className="font-semibold">How can we help you</label>
                                    <textarea id="help" rows={3}  className="border-2 border-gray-200 resize-none mt-1 p-2 outline-0 rounded-lg w-full"></textarea>
                                </div>

                                {/* Request Button */}
                                <div className="my-6 text-center">
                                    <button  className="text-white bg-linear-to-b from-[#3c4863] to-[#021229] hover:cursor-pointer outline-0 shadow-2xl hover:from-[#557dad] hover:to-[#1b304b] py-2 w-10/12 rounded-lg">
                                       Request a call back
                                    </button>
                                </div>
                            </form>
                        </div>
                    </section>
                </section>
            </div>
        </div>
    )
}

export default Questions