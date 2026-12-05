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

function Footer(){

    return(
        <div className='bg-[#110d03] w-full '>
        <div className=' font-[Inter] px-4 md:px-8 lg:px-10 text-white'>

            {/* Heading */}
            <div className='relative'>
            <h1 className='text-4xl py-5 md:text-7xl lg:text-[7rem] w-full text-center font-semibold text-[#3c372b]'>
                ERROR MAKES CLE<span className='text-6xl md:text-9xl lg:text-[11rem] text-yellow-500'>V</span>ER
                <div className='absolute top-6 md:top-7 lg:top-10 right-6 md:right-11 lg:right-29'>
                    <img src={Arrow} alt="Arrow" className='w-10 md:w-23' />
                </div>
                <div className='absolute top-8 md:top-12 lg:top-15 right-5 md:right-8 lg:right-25'>
                    <img src={Victory} alt="Victory text" className='w-5 md:w-8'/>
                </div>
            </h1>
            </div>
            
            <div className='flex flex-col text-sm md:text-base md:flex-row justify-between items-start md:items-center gap-3 md:gap-8 mx-2 md:mx-5 lg:mx-20'>
                
            {/* links */}
            <section className='flex gap-3 md:gap-15 justify-around'>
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
            </section>

            {/* Badges */}
            <section className='flex flex-col text-sm md:text-base w-fit gap-2 font-semibold'>
                <article className='border-taupe-600 border-2 inline-flex gap-2 p-2 rounded-xl'>
                    <div className='relative'>
                        <img src={badgeOne} alt="Product Hunt Badge" />
                        <div className='absolute top-0 left-9'>
                            <h3 className='text-center'>Featured <br /> by Product Hunt</h3>
                        </div>
                    </div>
                </article>
                <article className='border-taupe-600 border-2 inline-flex gap-2 p-2 rounded-xl'>
                    <img src={badgeTwo} alt="G2 Badge" />
                    <div>
                        <div className="text-red-500">★ ★ ★ ★ ★</div>
                        <h3>Honored by G2</h3>
                    </div>
                </article>
                <article className='border-taupe-600 border-2 inline-flex gap-2 p-2 rounded-xl'>
                    <img src={badgeThree} alt="Capterra Badge" />
                    <div>
                        <div className="text-orange-400">★ ★ ★ ★ ★</div>
                        <h3>Capterra admitted</h3>
                    </div>
                </article>
            </section>
            
            </div>

            <div className='flex flex-col text-sm md:text-base md:flex-row mx-2 md:mx-5 lg:mx-20 mt-8 lg:mt-10 justify-between items-start gap-5 md:items-center'>
            {/* Copyright and Legal Links */}
            <section className='flex flex-col md:flex-row gap-1 lg:gap-4'>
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
            <section className='flex gap-2'>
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