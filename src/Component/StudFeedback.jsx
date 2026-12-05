import { useRef } from 'react'
import Stud1 from '../assets/Stud1.png'
import Stud2 from '../assets/Stud2.png'

function StudFeedback(){

    const sliderRef=useRef(null);

    const students=[
        {
            name: "Alex Johnson",
            role: "Student",
            image: Stud2,
            review:"Amazing learning experience. The trainers are supportive and the course helped me improve my development skills. The sessions are easy to understand. I gained practical knowledge and confidence in building real-world projects. "
        },
        {
            name: "Jenny Wilson",
            role: "Student",
            image: Stud1,
            review: "Outstanding work. Great experience learning full stack development. The practical sessions were really helpful. Highly recommended for anyone looking to start a career in web development!"
        },
        {
            name: "Alex Johnson",
            role: "Student",
            image: Stud2,
            review:"Amazing learning experience. The trainers are supportive and the course helped me improve my development skills. The sessions are easy to understand. I gained practical knowledge and confidence in building real-world projects."
        },
        {
            name: "Jenny Wilson",
            role: "Student",
            image: Stud1,
            review: "Outstanding work. Great experience learning full stack development. The practical sessions were really helpful. Highly recommended for anyone looking to start a career in web development!"
        }
    ]

    const scroll=(direction)=>{
        if(sliderRef.current){
            sliderRef.current.scrollBy({
                left:direction === "left" ? -460 : 460,
                behavior:"smooth"
            })
        }
    }

    const scrollLeft=()=>{
        scroll("left")
    }

    const scrollRight=()=>{
        scroll("right")
    }

    return(
        <div className="bg-[#fafbfc] font-['Inter']">
            <div className="p-5 md:p-8 lg:p-10 mx-5 md:mx-10 lg:mx-20">
                
                {/* Heading */}
                <div className="flex justify-between items-center">
                    <h1 className="text-3xl md:text-4xl lg:text-5xl text-[#1c232d] font-semibold">What Students Say</h1>
                    <section className="flex gap-2 md:gap-4 lg:gap-5 items-center">
                        <button onClick={scrollLeft} className="border-2 border-gray-200 px-3 py-2 md:px-4 md:py-3 lg:px-5 lg:py-4 hover:cursor-pointer"><i className="fa-solid fa-arrow-left"></i></button>
                        <button onClick={scrollRight} className="border-2 border-gray-200 px-3 py-2 md:px-4 md:py-3 lg:px-5 lg:py-4 hover:cursor-pointer"><i className="fa-solid fa-arrow-right"></i></button>
                    </section>
                </div>

                {/*Student Feedback */}
                <section ref={sliderRef} className='flex mt-12 gap-5 overflow-x-auto scrollbar-none'>
                    {students.map((stud,index)=>(
                        <div key={index} className='flex shrink-0 border-2 w-120 md:w-150 lg:w-180 lg:h-120 rounded-lg border-gray-200 overflow-hidden'>
                            {/* Stud Image */}
                            <div className='w-1/2 shrink-0'>
                                <img className='w-full object-cover h-full rounded-l-lg' src={stud.image} alt={stud.name} />
                            </div>

                            {/* Feedback */}
                            <div className='flex flex-col justify-between flex-1 p-5'>
                                <article>
                                    <p className="text-2xl md:text-3xl lg:text-4xl text-blue-600">★ ★ ★ ★ ★</p>
                                </article>
                                <article>
                                    <h3 className='text-[#1c232d] mb-4 font-semibold text-xl md:text-2xl lg:text-3xl'>Outstanding work</h3>
                                    <p className='text-sm md:text-base lg:text-lg mb-5'>{stud.review}</p>
                                    <h4 className='text-[#1c232d] font-semibold text-base md:text-lg lg:text-xl'>{stud.name}</h4>
                                    <p className='text-sm md:text-base lg:text-lg my-2'>{stud.role}</p>
                                </article>
                            </div>
                        </div>
                    ))}
                </section>

                {/* Button */}
                <div className="my-6 text-center">
                    <button  className="text-white bg-linear-to-b from-[#3c4863] to-[#021229] hover:cursor-pointer outline-0 shadow-2xl hover:from-[#557dad] hover:to-[#1b304b] py-2 md:px-15 md:py-3 lg:px-18 lg:py-3 w-full md:w-fit rounded-lg">
                        Reserve Your Spot Now
                    </button>
                </div>
            </div>
        </div>
    )
}

export default StudFeedback