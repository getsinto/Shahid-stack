import { motion } from "framer-motion";
import { Code, Smartphone, Cloud, Database, Palette, TrendingUp, Award, Zap, Users, Sparkles } from "lucide-react";
import { skills } from "@/data/skills";

const About = () => {
  const stats = [
    { number: "106+", label: "Projects Completed" },
    { number: "100+", label: "Satisfied Clients" },
    { number: "5+", label: "Years Experience" },
  ];

  const iconMap: { [key: string]: any } = {
    Code,
    Smartphone,
    Cloud,
    Database,
    Palette,
    TrendingUp,
  };

  const values = [
    {
      icon: Award,
      title: "Quality First",
      description: "Clean code, best practices, and thorough testing in every project",
    },
    {
      icon: Zap,
      title: "Fast Delivery",
      description: "Agile methodology with regular updates and timely completion",
    },
    {
      icon: Users,
      title: "Client Satisfaction",
      description: "Clear communication and 100% transparency throughout",
    },
    {
      icon: Sparkles,
      title: "Innovation",
      description: "Latest technologies and creative solutions for your needs",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Expert in building scalable web applications, cross-platform mobile apps, and enterprise-level solutions.
            Strong focus on clean code, best practices, and client satisfaction.
          </p>
        </motion.div>

        {/* Statistics */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="glass rounded-xl p-8 text-center"
              whileHover={{ scale: 1.08, y: -5 }}
              animate={{
                y: [0, -5, 0],
              }}
              transition={{
                y: {
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.2,
                },
              }}
            >
              <motion.div 
                className="text-5xl font-bold gradient-text mb-2"
                animate={{
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.3,
                }}
              >
                {stat.number}
              </motion.div>
              <div className="text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Core Expertise */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h3 className="text-3xl font-bold text-center mb-12">
            Core <span className="gradient-text">Expertise</span>
          </h3>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {skills.map((skill, index) => {
              const Icon = iconMap[skill.icon];
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="glass rounded-xl p-6 hover:border-primary/50 transition-all group"
                  whileHover={{ y: -8, scale: 1.02 }}
                  animate={{
                    borderColor: [
                      "rgba(59, 130, 246, 0.1)",
                      "rgba(139, 92, 246, 0.2)",
                      "rgba(59, 130, 246, 0.1)",
                    ],
                  }}
                  transition={{
                    borderColor: {
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: index * 0.1,
                    },
                  }}
                >
                  <motion.div 
                    className="w-12 h-12 rounded-lg bg-gradient-to-r from-primary to-secondary flex items-center justify-center mb-4"
                    animate={{
                      rotate: [0, 5, -5, 0],
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: index * 0.15,
                    }}
                  >
                    <Icon size={24} className="text-white" />
                  </motion.div>
                  <h4 className="text-xl font-semibold mb-3">{skill.category}</h4>
                  <div className="flex flex-wrap gap-2">
                    {skill.technologies.map((tech, i) => (
                      <motion.span
                        key={i}
                        className="px-3 py-1 text-sm rounded-full bg-muted text-muted-foreground"
                        whileHover={{ scale: 1.1, y: -2 }}
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>

        {/* My Values */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-bold text-center mb-12">
            My <span className="gradient-text">Values</span>
          </h3>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {values.map((value, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="glass rounded-xl p-6 text-center"
                whileHover={{ scale: 1.08, y: -8 }}
                animate={{
                  y: [0, -5, 0],
                }}
                transition={{
                  y: {
                    duration: 3.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.25,
                  },
                }}
              >
                <motion.div 
                  className="w-16 h-16 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center mx-auto mb-4"
                  animate={{
                    rotate: [0, 360],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    rotate: {
                      duration: 8,
                      repeat: Infinity,
                      ease: "linear",
                    },
                    scale: {
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: index * 0.2,
                    },
                  }}
                >
                  <value.icon size={28} className="text-white" />
                </motion.div>
                <h4 className="text-xl font-semibold mb-2">{value.title}</h4>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
