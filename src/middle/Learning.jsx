import { ChevronUp, ChevronDown, Clock, Video } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
function Learning() {
    const [activeModule, setActiveModule] = useState(null);
    const learningModules = [
        {
            id: 1,
            title: "Introduction to Cloud Computing",
            duration: "1 day",
            lessons: [
                "What is a Datacenter",
                "What is Cloud Computing & why do we need it",
                "Benefits of Cloud Computing",
                "Advantages of Cloud Computing"
            ]
        },
        {
            id: 2,
            title: "Types of Cloud Computing",
            duration: "1 day",
            lessons: [
                "Types of Cloud Computing",
                "Public Cloud",
                "Private Cloud",
                "Hybrid Cloud",
                "Cloud Deployment Models"
            ]
        },
        {
            id: 3,
            title: "Introduction to Amazon Web Services (AWS)",
            duration: "1 day",
            lessons: [
                "Introduction to AWS",
                "History and Evolution of AWS",
                "AWS Global Infrastructure",
                "AWS Regions and Availability Zones",
                "AWS Management Console"
            ]
        },
        {
            id: 4,
            title: "Identity and Access Management (IAM)",
            duration: "4 days",
            lessons: [
                "Introduction to AWS IAM",
                "IAM Users and Groups",
                "IAM Roles and Policies",
                "Understanding IAM Permissions",
                "Multi-Factor Authentication (MFA)",
                "IAM Security Best Practices"
            ]
        },
        {
            id: 5,
            title: "Virtual Private Cloud (VPC)",
            duration: "3 days",
            lessons: [
                "Introduction to Amazon VPC",
                "VPC and Subnets",
                "Public and Private Subnets",
                "Internet Gateway",
                "Route Tables",
                "Security Groups and Network ACLs"
            ]
        },
        {
            id: 6,
            title: "Elastic Compute Cloud (EC2)",
            duration: "5 days",
            lessons: [
                "Introduction to Amazon EC2",
                "EC2 Instance Types",
                "Launching an EC2 Instance",
                "Connecting to EC2 Instances",
                "Amazon Machine Images (AMI)",
                "Elastic IP Addresses",
                "EC2 Pricing and Security"
            ]
        },
        {
            id: 7,
            title: "Storage",
            duration: "3 days",
            lessons: [
                "Introduction to AWS Storage",
                "Amazon S3 Fundamentals",
                "S3 Buckets and Objects",
                "S3 Storage Classes",
                "Amazon EBS",
                "Amazon EFS"
            ]
        },
        {
            id: 8,
            title: "Cloudfront & Route 53",
            duration: "2 days",
            lessons: [
                "Introduction to Amazon CloudFront",
                "Content Delivery Networks (CDN)",
                "CloudFront Distributions",
                "Introduction to Amazon Route 53",
                "DNS and Domain Management",
                "Routing Policies"
            ]
        },
        {
            id: 9,
            title: "Databases",
            duration: "1 day",
            lessons: [
                "Introduction to AWS Databases",
                "Amazon RDS",
                "Database Engines",
                "Amazon DynamoDB",
                "Relational vs NoSQL Databases"
            ]
        },
        {
            id: 10,
            title: "Monitoring & Other Tools",
            duration: "1 day",
            lessons: [
                "Introduction to Amazon CloudWatch",
                "Monitoring AWS Resources",
                "CloudWatch Metrics and Alarms",
                "AWS CloudTrail",
                "AWS Trusted Advisor",
                "AWS Cost Management"
            ]
        }
    ];

    const toggleModule = (id) => {
        setActiveModule(activeModule === id ? null : id)
    }
    return (
        <section className="px-3 py-10 sm:px-5 md:px-12 md:py-16 manrope-style">
            <header className="text-center mt-8">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold">Here's What You'll be Learning</h1>
                <p className="text-sm mt-3">
                    Learn A to Z of UI/UX Designing with both practical and theoretical concepts.
                </p>
            </header>
            <div className="mx-auto max-w-5xl gap-2 border rounded-xl border-gray-200 mt-8">
                {learningModules.map((module,index) => (
                    <motion.article
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                        duration: 0.5,
                        delay: index * 0.1
                    }}
                     key={module.id} className="border-b border-gray-200">
                        <button onClick={() => toggleModule(module.id)} className="cursor-pointer w-full flex justify-between items-center px-3 md:px-4 py-4 md:py-3">
                            <div className="flex flex-row items-center gap-2 sm:gap-3 flex-1 min-w-0">
                                {activeModule === module.id ? <ChevronUp size={20} className="shrink-0"/> : <ChevronDown size={20} className="shrink-0" />}
                                <h1 className="text-sm sm:text-lg font-semibold text-left">Module {module.id}: {module.title}</h1>

                            </div>
                            <div className="flex flex-row items-center bg-gray-200 px-2 py-1 gap-2 rounded-2xl shrink-0">
                                <span><Clock size={16} color="gray" className="shrink-0" /></span><p className="text-[12px]">Duration : {module.duration}</p>
                            </div>
                        </button>
                        {activeModule === module.id && (
                            <div className="px-4 py-2 text-gray-700">
                                <ul className="px-2">
                                    {module.lessons.map((lesson, index) => (
                                        <li
                                            key={index}
                                            className="flex items-center justify-between gap-3 py-2"
                                        >
                                            <div className="flex items-center gap-3">
                                                <Video size={16} className="text-gray-500 shrink-0" />
                                                <span className="text-sm text-black">{lesson}</span>
                                            </div>

                                            <span className="text-[10px] text-black font-semibold rounded-md px-3 py-1 bg-yellow-200 shrink-0">
                                                LESSON
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </motion.article>
                ))}
            </div>
            <div className="flex mt-8 justify-center">
                <button className="cursor-pointer px-5 py-3 rounded-lg text-white" style={{
                    background: "linear-gradient(100deg, #26320f 0%, #062b2b 25%, #0b082b 55%, #10072d 75%, #12302f 100%)"
                }}>Reserve Your Spot Now</button>
            </div>
        </section>
    )
}
export default Learning;