import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Layers, Zap } from "lucide-react";

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    {
      icon: Code2,
      title: "Full-Stack Development",
      description: "Building scalable applications with React, Next.js, Node.js and modern technologies",
    },
    {
      icon: Layers,
      title: "System Architecture",
      description: "Designing responsive, maintainable and user-friendly web applications",
    },
    {
      icon: Zap,
      title: "AI Integration",
      description: "Experience with LLMs, LangChain and cutting-edge AI technologies",
    },
  ];

  return (
    <section id="about" className="py-24 relative" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-mono text-sm mb-4 block">// About Me</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            Building the <span className="text-gradient">Future</span> of Web
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <p className="text-lg text-muted-foreground leading-relaxed">
            Experienced Web Developer with a strong background in building and maintaining responsive, 
            scalable and user-friendly applications. Proficient in full-stack web development using 
            modern technologies like JavaScript, React, Next.js, TypeScript, MongoDB, SQL and 
            experienced with LLMs and LangChain. Passionate about continuously learning and applying 
            new techniques to deliver exceptional digital solutions.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              className="card-glass rounded-xl p-6 group hover:border-primary/50 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;