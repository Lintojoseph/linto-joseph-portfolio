import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, Calendar } from "lucide-react";

const experiences = [
  {
    company: "Net Trans InfoTech Pvt Ltd.",
    role: "Frontend Developer (Contract)",
    period: "Aug 2025 – Oct 2025",
    project: "CRM (Customer Relation Management)",
    description: [
      "Frontend Developer specializing in Next.js, Tailwind CSS and TanStack Query",
      "Built and maintained admin and agent modules with modern React workflows",
      "Engineered seamless user experiences across admin management and agent task modules",
    ],
  },
  {
    company: "Cords Innovations Pvt. Ltd.",
    role: "Junior Software Developer",
    period: "Jan 2024 - April 2025",
    project: "HRMS Application & Shanthi Rx (Telemedicine)",
    description: [
      "Designed and developed intuitive web-based admin panel using Next.js for HR managers",
      "Implemented secure role-based access control and optimized performance",
      "Developed and maintained telemedicine platform's frontend with Next.js",
      "Created secure and scalable backend APIs using Node.js and Express.js",
    ],
  },
  {
    company: "Bridgeon Solutions",
    role: "Junior Software Developer - Internship",
    period: "2022-2023",
    project: "Blogscribe (Publishing Platform)",
    description: [
      "Built an online publishing platform for publishing articles",
      "Technologies used: Node.js, Express.js, MongoDB, React, Redux, TypeScript, Razorpay",
    ],
  },
];

const ExperienceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-24 relative" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-mono text-sm mb-4 block">// Experience</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            Professional <span className="text-gradient">Journey</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2 hidden md:block" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.15 }}
                className={`relative md:w-[calc(50%-2rem)] ${
                  index % 2 === 0 ? "md:mr-auto" : "md:ml-auto"
                }`}
              >
                {/* Timeline dot */}
                <div className="hidden md:block absolute top-6 w-4 h-4 rounded-full bg-primary glow-effect border-4 border-background
                  ${index % 2 === 0 ? 'right-0 translate-x-[calc(100%+2rem-0.5rem)]' : 'left-0 -translate-x-[calc(100%+2rem-0.5rem)]'}"
                  style={{
                    right: index % 2 === 0 ? '-2.5rem' : 'auto',
                    left: index % 2 !== 0 ? '-2.5rem' : 'auto',
                  }}
                />

                <div className="card-glass rounded-xl p-6 hover:border-primary/50 transition-all duration-300">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Briefcase className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{exp.company}</h3>
                      <p className="text-primary font-medium">{exp.role}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-muted-foreground text-sm mb-3">
                    <Calendar className="w-4 h-4" />
                    <span>{exp.period}</span>
                  </div>

                  <p className="text-sm text-primary/80 font-mono mb-3">{exp.project}</p>

                  <ul className="space-y-2">
                    {exp.description.map((item, i) => (
                      <li key={i} className="text-muted-foreground text-sm flex gap-2">
                        <span className="text-primary mt-1">▹</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;