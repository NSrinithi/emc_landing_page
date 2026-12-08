import { motion } from "framer-motion";
import img1 from "../assets/image1.png";
import img2 from "../assets/image2.png";
import img3 from "../assets/image3.png";
import img4 from "../assets/image4.png";
import img5 from "../assets/image5.png";
import img6 from "../assets/image6.png";
import Card from "./Card.jsx";
function Achievements() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
            },
        },
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 40 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
               duration: 0.6,
               ease: "easeOut",
            },
        },
    };

    const cards=[{
            id:1,
            image:img1,
            title:"Build Strong UX Foundations with AI ",
            description: "Learn product design principles and use AI tools to generate ideas, create user personas, and structure user flows with clarity and confidence."
    },{
        id:2,
        image:img2,
        title:"Design Clean,Accessible Interface",
        description: "Master typography, colour systems, grids, and layout fundamentals inside Figma while leveraging AI to speed up smart design decisions. "
    },{
        id:3,
        image:img3,
        title:"Create Scalable Design Systems",
        description: "Develop professional components, variants, and design tokens to build structured, reusable, and consistent UI systems. "
    },{
        id:4,
        image:img4,
        title:"Design Fully Respomsives Experiences",
        description: "Convert desktop designs into seamless tablet and mobile layouts using adaptive and responsive design principles. "
    },{
        id:5,
        image:img5,
        title:"Move from WireFrames to High Fidelity Designs",
        description: "Transform rough ideas into polished, modern interfaces enhanced with AI-assisted design workflows. "
    },{
        id:6,
        image:img6,
        title:"Prototype Real,Interactive Products",
        description: "Build clickable prototypes with smooth navigation flows ready for testing, presentation, and portfolio showcase."
    }];
    return(
        <section className="px-5 py-16 md:px-12 bg-gray-50 manrope-style">
            <header className="text-center mb-8">
                <h1 className="text-2xl md:text-4xl font-bold mb-4">What You'll Achieve in 21 Days!!</h1>
                <p>A complete, structured, and practical learning experience designed to help you go from <br/>beginner to job-ready full-stack developer with full clarity and confidence.</p>
            </header>
            <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }} 
            className="mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-6">
                {cards.map((card)=>(
                    <motion.div key={card.id} variants={cardVariants}>
                        <Card image={card.image} title={card.title} description={card.description}/>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    )
}
export default Achievements;