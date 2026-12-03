"use client"
import React from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  Database,
  Zap,
  Brain,
  Palette,
  Cpu,
} from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend",
      icon: Palette,
      skills: ["React", "Next.js", "Tailwind CSS", "TypeScript", "Framer Motion", "Shadcn UI"],
      color: "from-[#35845f] to-[#2f7d5b]"
    },
    {
      title: "Backend",
      icon: Code2,
      skills: ["Node.js", "Django", "Python", "Express", "REST APIs", "Authentication"],
      color: "from-[#56a984] to-[#7fc8a5]"
    },
    {
      title: "Databases",
      icon: Database,
      skills: ["PostgreSQL", "MongoDB", "Firebase", "Prisma ORM", "Redis", "MySQL"],
      color: "from-[#5bb287] to-[#8cc9ab]"
    },
    {
      title: "AI & ML",
      icon: Brain,
      skills: ["TensorFlow.js", "Machine Learning", "NLP", "Gemini API", "NumPy", "Scikit-learn"],
      color: "from-[#4f9d7a] to-[#7fc8a5]"
    },
    {
      title: "Tools & DevOps",
      icon: Zap,
      skills: ["Git", "Docker", "VS Code", "Vercel", "GitHub", "CI/CD"],
      color: "from-[#56a984] to-[#6fc49a]"
    },
    {
      title: "Specializations",
      icon: Cpu,
      skills: ["OCR (Tesseract.js)", "3D Graphics (Three.js)", "Speech Recognition", "Real-time Chat", "Virtual Labs"],
      color: "from-[#5bb287] to-[#8cc9ab]"
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  const SkillCard = ({ category, index }) => {
    const Icon = category.icon;

    return (
      <motion.div
        variants={itemVariants}
        whileHover={{ y: -8 }}
        whileTap={{ scale: 0.98 }}
        className="group"
      >
        <div className="relative h-full bg-white/80 rounded-xl p-6 border border-[#cfe9db] shadow-[0_8px_30px_rgba(47,125,91,0.06)] hover:shadow-lg hover:shadow-[#4f9d7a]/15 transition-all duration-300 overflow-hidden backdrop-blur-sm">
          {/* Gradient background on hover */}
          <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />

          {/* Icon */}
          <motion.div
            className="mb-4"
            whileHover={{ scale: 1.1, rotate: 10 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${category.color} shadow-md shadow-[#4f9d7a]/20`}>
              <Icon className="w-6 h-6 text-white" />
            </div>
          </motion.div>

          {/* Title */}
          <h3 className="text-xl font-bold text-[#1f3d30] mb-4 group-hover:text-[#2f7d5b] transition-colors">
            {category.title}
          </h3>

          {/* Skills */}
          <div className="flex flex-wrap gap-2">
            {category.skills.map((skill, skillIndex) => (
              <motion.span
                key={skillIndex}
                className="px-3 py-1 text-sm font-medium bg-[#e3f5ea] text-[#256a4c] rounded-full hover:bg-[#d3eedf] transition-colors cursor-default border border-[#cfe9db]"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {skill}
              </motion.span>
            ))}
          </div>

          {/* Bottom accent */}
          <motion.div
            className={`absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r ${category.color}`}
            whileHover={{ width: "100%" }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </motion.div>
    );
  };

  return (
    <section id="skills" className="relative py-20 px-4 bg-gradient-to-b from-[#eef9f2] via-[#e6f6ed] to-[#eef9f2] overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/2 -left-40 w-80 h-80 bg-[#b7e4c7] rounded-full filter blur-3xl opacity-30"
          animate={{ x: [0, 50, 0], y: [0, 50, 0] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/2 -right-40 w-80 h-80 bg-[#cdeedd] rounded-full filter blur-3xl opacity-40"
          animate={{ x: [0, -50, 0], y: [0, -50, 0] }}
          transition={{ duration: 10, repeat: Infinity, delay: 1 }}
        />
      </div>

      <motion.div
        className="max-w-6xl mx-auto relative z-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div
            variants={itemVariants}
            className="inline-block mb-4"
          >
            <span className="inline-block px-4 py-2 bg-white/70 text-[#2f7d5b] rounded-full text-sm font-semibold border border-[#c6e8d5] backdrop-blur-sm shadow-sm">
              Tech Stack
            </span>
          </motion.div>

          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#2f7d5b] to-[#3f8f6b] bg-clip-text text-transparent mb-4"
          >
            Skills & Expertise
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-[#4a6b5c] text-lg max-w-2xl mx-auto"
          >
            A comprehensive toolkit built through real-world projects and continuous learning
          </motion.p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {skillCategories.map((category, index) => (
            <SkillCard key={index} category={category} index={index} />
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <p className="text-[#4a6b5c] mb-4">
            Interested in collaborating? Let's build something amazing together!
          </p>
          <motion.a
            href="#contact"
            className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-[#35845f] to-[#2f7d5b] text-white rounded-lg font-semibold shadow-lg shadow-[#4f9d7a]/25 hover:shadow-xl hover:shadow-[#4f9d7a]/30 transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Get In Touch
            <span className="ml-2">→</span>
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Skills;
