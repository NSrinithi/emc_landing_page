import Accenture from '../assets/accenture.png'
import Amazon from '../assets/amazon.png'
import Captialone from '../assets/captialone.png'
import Deloittte from '../assets/deloitte.png'
import Infosys from '../assets/infosys.png'
import Oracle from '../assets/oracle.png'

function Logos(){

    const companies=[Amazon, Captialone, Accenture, Deloittte, Infosys, Oracle]

    return(
        <div className="p-10 mx-5 md:mx-10 font-[Inter] overflow-hidden">
            <p className='text-center md:text-xl lg:text-2xl text-[#4b5058] mb-10 md:mb-15'>Where do our students work?</p>
            <div className='flex w-max animate-brand-scroll'>
            {
                [...companies, ...companies].map((logo,index)=>(
                    <div key={index} className='flex items-center justify-center shrink-0 w-52 md:w-56 lg:w-64'>
                    <img src={logo} alt="Company Logo"
                    className='w-35 h-10 object-contain' />
                    </div>
                ))
            }
            </div>
        </div>
    )
}

export default Logos