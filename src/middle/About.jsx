import certificates from "../assets/certificate_page-0001.jpg";
import ai from "../assets/ai.png";
import { motion } from "framer-motion";
import {Radio,Grid2X2,LockKeyhole,Users} from "lucide-react";
function About() {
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

    return (
        <section className="px-3 py-10 sm:px-5 md:px-12 md:py-16 manrope-style">
            <header className="text-center mb-8">
                <h1 className="text-2xl sm:text-4xl md:text-4xl font-bold mb-4">About EMC UIUX Design <br /> Masterclass with<img src={ai} alt="AI" className="inline-block w-28 h-20" /></h1>
                <p>At Error Makes Clever we make tech simple and unforgettable.</p>
            </header>
            <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:col-span-2 gap-5">
                    <motion.article variants={cardVariants} className="bg-gray-50 p-5 rounded-2xl">
                        <div className="bg-orange-500 flex items-center justify-center w-8 h-8 rounded-md mb-2">
                            <Radio size={18} color="white"/>
                        </div>
                        <h4 className="text-md font-semibold md:text-lg mb-2">Interactive Live Classes</h4>
                        <p className="text-sm">Learn in real time with engaging live sessions where you can ask questions, interact freely, and receive instant feedback </p>
                    </motion.article>
                    <motion.article variants={cardVariants} className="bg-gray-50 p-5 rounded-2xl">
                        <div className="bg-red-500 flex items-center justify-center w-8 h-8 rounded-md mb-2">
                            <Grid2X2 size={18} color="white"/>
                        </div>
                        <h4 className="text-md font-semibold md:text-lg mb-2">Post Practice Sheets</h4>
                        <p className="text-sm">Strengthen your understanding with daily practice sheets designed to reinforce concepts after every session. </p>
                    </motion.article>
                    <motion.article variants={cardVariants} className="bg-gray-50 p-5 rounded-2xl">
                        <div className="bg-blue-500 flex items-center justify-center w-8 h-8 rounded-md mb-2">
                            <LockKeyhole size={18} color="white"/>
                        </div>
                        <h4 className="text-md font-semibold md:text-lg mb-2">Session Access Anytime</h4>
                        <p className="text-sm">Access complete session recordings anytime to revisit concepts, review lessons, and deepen your understanding. </p>
                    </motion.article>
                    <motion.article variants={cardVariants} className="bg-gray-50 p-5 rounded-2xl">
                        <div className="bg-purple-500 flex items-center justify-center w-8 h-8 rounded-md mb-2">
                            <Users size={18} color="white"/>
                        </div>
                        <h4 className="text-md font-semibold md:text-lg mb-2">Access Community Group</h4>
                        <p className="text-sm">Be part of a supportive peer community where you can discuss challenges, exchange solutions, and learn together. </p>
                    </motion.article>
                </div>
                <motion.article 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="bg-gray-50 p-5 rounded-2xl flex flex-col justify-center gap-8 min-h-[350px]">
                    <div>
                        <h4 className="text-md font-semibold md:text-lg mb-2">Certificate</h4>
                        <p className="text-sm">Earn a certificate upon completion to showcase your Web development skills to potential employers. </p>
                    </div>
                    <img src={certificates} alt="Certificate" className="rounded-2xl hover:scale-105 transition-transform duration-300" />
                </motion.article>
            </motion.div>
        </section>
    );
}
export default About;