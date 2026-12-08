import badgeOne from '../assets/badge1.png';
import badgeTwo from '../assets/badge2.png';
import badgeThree from '../assets/badge3.png';
import X from '../assets/soc-link(2).png';
import Medium from '../assets/soc-link(1).png';
import LinkedIn from '../assets/soc-link(3).png';
import Instagram from '../assets/soc-link(4).png';
import YouTube from '../assets/soc-link(5).png';
import Victory from '../assets/Victory.png'
import Arrow from '../assets/Arrow 1.png'
import { motion } from 'framer-motion';

function Footer(){

    return(
        <div className='bg-[#110d03] w-full '>
        <div className=' font-[Inter] px-4 md:px-8 lg:px-10 text-white'>

            {/* Heading */}
            <motion.div 
            className='relative'
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}>
            <h1 className='py-5 leading-tight text-[min(7vw,7rem)] text-center font-semibold text-[#3c372b]'>
                <span className='whitespace-nowrap'>ERROR MAKES</span>{' '} 
                <span className='whitespace-nowrap'>CLE
                <span className='relative inline-block leading-none text-yellow-500 text-[1.5em]'>V
                <span className='absolute left-full top-1 md:top-2 block w-[0.9em]'>
                    <img src={Arrow} alt="Arrow" className='w-full' />
                    <img src={Victory} alt="Victory text" className='absolute right-0 top-0.5 md:top-2 lg:top-4 w-[0.28em] mt-1'/>
                </span>
                </span>
                ER
                </span>
            </h1>
            </motion.div>
            
            <div className='flex flex-col text-sm md:text-base lg:flex-row justify-between items-start gap-8 mx-4 md:mx-8 lg:mx-20'>

            {/* links */}
            <motion.section 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className='grid grid-cols-2 md:grid-cols-4 w-full gap-x-6 gap-y-8 lg:flex-1'>
                <article className='flex flex-col gap-2'>
                    <a href="#" className='font-semibold hover:text-taupe-500'>Product</a>
                    <a href="#" className='font-semibold hover:text-taupe-500'>Sitemap</a>
                    <a href="#" className='font-semibold hover:text-taupe-500'>User Flow</a>
                    <a href="#" className='font-semibold hover:text-taupe-500'>Wireframes</a>
                    <a href="#" className='font-semibold hover:text-taupe-500'>Content</a>
                    <a href="#" className='font-semibold hover:text-taupe-500'>Flowchart</a>
                    <a href="#" className='font-semibold hover:text-taupe-500'>User Flow Diagrams</a>
                    <a href="#" className='font-semibold hover:text-taupe-500'>Release Notes</a>
                </article>
                <article className='flex flex-col gap-2'>
                    <a href="#" className='font-semibold hover:text-taupe-500'>How it works</a>
                    <a href="#" className='font-semibold hover:text-taupe-500'>Knowledge base</a>
                    <a href="#" className='font-semibold hover:text-taupe-500'>FAQ</a>
                    <a href="#" className='font-semibold hover:text-taupe-500'>Reviews</a>
                </article>
                <article className='flex flex-col gap-2'>
                    <a href="#" className='font-semibold hover:text-taupe-500'>Pricing</a>
                    <a href="#" className='font-semibold hover:text-taupe-500'>Plans & Pricing</a>
                    <a href="#" className='font-semibold hover:text-taupe-500'>Students</a>
                    <a href="#" className='font-semibold hover:text-taupe-500'>Education</a>
                    <a href="#" className='font-semibold hover:text-taupe-500'>Company</a>
                    <a href="#" className='font-semibold hover:text-taupe-500'>Blog</a>
                    <a href="#" className='font-semibold hover:text-taupe-500'>Contact us</a>
                </article>
                <article className='flex flex-col gap-2'>
                    <a href="#" className='font-semibold hover:text-taupe-500'>Blog</a>
                    <a href="#" className='font-semibold hover:text-taupe-500'>UX design</a>
                    <a href="#" className='font-semibold hover:text-taupe-500'>UI design</a>
                    <a href="#" className='font-semibold hover:text-taupe-500'>Sitemaps design & IA</a>
                    <a href="#" className='font-semibold hover:text-taupe-500'>Web design</a>
                    <a href="#" className='font-semibold hover:text-taupe-500'>Refund policy</a>
                </article>
            </motion.section>

            {/* Badges */}
            <section className='grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3 w-full lg:w-72 font-semibold'>
                <article className='flex items-center justify-center h-24 border-2 border-taupe-600 rounded-xl p-2'>
                    <div className='relative w-fit'>
                        <img src={badgeOne} alt="Product Hunt Badge" className='h-16 w-auto' />
                        <h3 className='absolute inset-0 flex items-center justify-center text-center text-xs md:text-base leading-tight'>Featured <br /> by Product Hunt</h3>
                    </div>
                </article>
                <article className='flex items-center gap-3 h-24 border-2 border-taupe-600 rounded-xl p-3'>
                    <img src={badgeTwo} alt="G2 Badge" className='h-14 w-auto' />
                    <div>
                        <div className="text-red-500">★ ★ ★ ★ ★</div>
                        <h3>Honored by G2</h3>
                    </div>
                </article>
                <article className='flex items-center gap-3 h-24 border-2 border-taupe-600 rounded-xl p-3'>
                    <img src={badgeThree} alt="Capterra Badge" className='h-14 w-auto' />
                    <div>
                        <div className="text-orange-400">★ ★ ★ ★ ★</div>
                        <h3>Capterra admitted</h3>
                    </div>
                </article>
            </section>
            
            </div>

            <div className='flex flex-col text-sm md:text-base md:flex-row mx-4 md:mx-8 lg:mx-20 mt-8 lg:mt-10 justify-between items-start gap-5 md:items-center'>
            {/* Copyright and Legal Links */}
            <section className='flex flex-wrap items-center gap-x-4 gap-y-1'>
                <p className='font-semibold'>© 2023 FlowMapp</p>
                <ul>
                    <li className='list-disc list-inside'>
                        <a href="#"  className='font-semibold hover:text-taupe-500'>Terms of Use</a>
                    </li>
                </ul>
                <a href="#"  className='font-semibold hover:text-taupe-500'>Security</a>
                <a href="#"  className='font-semibold hover:text-taupe-500'>Privacy</a>
                <ul>
                    <li className='list-disc list-inside'>
                        <a href="mailto:info@flowmapp.com"  className='font-semibold hover:text-taupe-500'>info@flowmapp.com</a>
                    </li>
                </ul>
            </section>

            {/* Social Links */}
            <section className='flex gap-2 shrink-0'>
                <img src={X} alt="X platform" />
                <img src={Medium} alt="Medium platform" />
                <img src={LinkedIn} alt="Linked platform" />
                <img src={Instagram} alt="Instagram platform" />
                <img src={YouTube} alt="Youtube platform" />
            </section>
            </div>

        </div>
        </div>
    )
}

export default Footer