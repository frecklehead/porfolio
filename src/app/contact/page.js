"use client"
import React from 'react';
import { Mail, Linkedin, Github, Youtube, MapPin, Phone, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact = () => {
  const socialLinks = [
    {
      icon: Mail,
      link: "mailto:prashamsa35np@gmail.com",
      label: "Email",
      text: "prashamsa35np@gmail.com",
      color: "from-[#35845f] to-[#2f7d5b]"
    },
    {
      icon: Linkedin,
      link: "https://www.linkedin.com/in/prashamsa-aryal-07840224b/",
      label: "LinkedIn",
      text: "Connect on LinkedIn",
      color: "from-[#56a984] to-[#7fc8a5]"
    },
    {
      icon: Github,
      link: "https://github.com/frecklehead",
      label: "GitHub",
      text: "github.com/frecklehead",
      color: "from-[#5bb287] to-[#8cc9ab]"
    },
    {
      icon: Youtube,
      link: "https://www.youtube.com/@afreck",
      label: "YouTube",
      text: "Subscribe on YouTube",
      color: "from-[#4f9d7a] to-[#7fc8a5]"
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

  return (
    <footer id="contact" className="relative bg-gradient-to-b from-[#eef9f2] via-[#e6f6ed] to-[#eef9f2] py-20 px-4 overflow-hidden border-t border-[#d3ecdd]">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 -right-40 w-80 h-80 bg-[#b7e4c7] rounded-full filter blur-3xl opacity-40"
          animate={{ x: [0, -50, 0], y: [0, 50, 0] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 -left-40 w-80 h-80 bg-[#cdeedd] rounded-full filter blur-3xl opacity-50"
          animate={{ x: [0, 50, 0], y: [0, -50, 0] }}
          transition={{ duration: 10, repeat: Infinity, delay: 1 }}
        />
      </div>

      <motion.div
        className="max-w-6xl mx-auto relative z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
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
              Get In Touch
            </span>
          </motion.div>

          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#2f7d5b] to-[#3f8f6b] bg-clip-text text-transparent mb-4"
          >
            Let's Create Something Amazing
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-[#4a6b5c] text-lg max-w-2xl mx-auto"
          >
            Have a project in mind? Want to collaborate on something exciting? I'd love to hear from you!
          </motion.p>
        </motion.div>

        {/* Contact Info & Social Links */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Quick Info */}
          <motion.div
            variants={itemVariants}
            className="relative overflow-hidden rounded-xl border border-[#cfe9db] bg-white/80 backdrop-blur-sm p-8 shadow-[0_8px_30px_rgba(47,125,91,0.06)] hover:border-[#8cc9ab] transition-all duration-300"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#b7e4c7]/15 to-transparent opacity-60" />
            <div className="relative">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-[#2f7d5b] to-[#3f8f6b] bg-clip-text text-transparent mb-6">Quick Contact</h3>
              
              <div className="space-y-4">
                <motion.div
                  className="flex items-start gap-4"
                  whileHover={{ x: 5 }}
                >
                  <div className="flex-shrink-0 mt-1">
                    <Mail className="w-6 h-6 text-[#3f8f6b]" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#1f3d30]">Email</p>
                    <a href="mailto:prashamsa35np@gmail.com" className="text-[#2f7d5b] hover:text-[#256a4c] transition-colors">
                      prashamsa35np@gmail.com
                    </a>
                  </div>
                </motion.div>

                <motion.div
                  className="flex items-start gap-4"
                  whileHover={{ x: 5 }}
                >
                  <div className="flex-shrink-0 mt-1">
                    <MapPin className="w-6 h-6 text-[#3f8f6b]" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-200">Location</p>
                    <p className="text-gray-400">Kathmandu, Nepal</p>
                  </div>
                </motion.div>

                <motion.div
                  className="flex items-start gap-4"
                  whileHover={{ x: 5 }}
                >
                  <div className="flex-shrink-0 mt-1">
                    <Phone className="w-6 h-6 text-[#3f8f6b]" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-200">Phone</p>
                    <a href="tel:+977984739007" className="text-gray-400 hover:text-emerald-300 transition-colors">
                      +977-984739007
                    </a>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={itemVariants}
            className="relative overflow-hidden rounded-xl border border-[#cfe9db] bg-white/80 backdrop-blur-sm p-8 shadow-[0_8px_30px_rgba(47,125,91,0.06)] hover:border-[#8cc9ab] transition-all duration-300"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#b7e4c7]/15 to-transparent opacity-60" />
            <div className="relative">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-[#2f7d5b] to-[#3f8f6b] bg-clip-text text-transparent mb-6">Connect</h3>
              
              <div className="grid grid-cols-2 gap-4">
                {socialLinks.map((social, idx) => (
                  <motion.a
                    key={idx}
                    href={social.link}
                    aria-label={social.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative p-4 rounded-xl bg-white/70 border border-[#d3ecdd] hover:border-[#8cc9ab] transition-all duration-300 overflow-hidden shadow-sm backdrop-blur-sm"
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${social.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                    
                    <div className="relative">
                      <social.icon className="w-6 h-6 text-emerald-400 group-hover:text-emerald-300 mb-2 transition-colors" aria-hidden="true" />
                      <p className="font-semibold text-sm text-gray-200">{social.label}</p>
                      <p className="text-xs text-gray-400 group-hover:text-emerald-400 transition-colors mt-1">
                        {social.text}
                      </p>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          className="text-center pt-8 border-t border-[#d3ecdd]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <p className="text-[#4a6b5c] mb-4">
            Or directly visit my socials for real-time updates on projects and insights
          </p>
          <motion.a
            href="https://www.linkedin.com/in/prashamsa-aryal-07840224b/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-[#35845f] to-[#2f7d5b] text-white rounded-lg font-semibold shadow-lg shadow-[#4f9d7a]/25 hover:shadow-2xl hover:shadow-[#4f9d7a]/30 transition-all duration-300 border border-[#4f9d7a]"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View LinkedIn Profile
            <ArrowRight className="ml-2 w-5 h-5" />
          </motion.a>
        </motion.div>
      </motion.div>
    </footer>
  );
};

export default Contact;
