"use client"
import React, { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ContentSlider = ({ slides }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const slideVariants = {
    enter: { opacity: 0, x: 1000 },
    center: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -1000 },
  };

  return (
    <div className="relative w-full">
      {/* Navigation Buttons */}
      <div className="absolute top-1/2 -translate-y-1/2 w-full flex justify-between z-10 px-4">
        <motion.button
          onClick={prevSlide}
          className="bg-emerald-900/60 hover:bg-emerald-800/80 text-emerald-300 p-3 rounded-full shadow-lg transition-all border border-emerald-500/30 backdrop-blur-sm"
          whileHover={{ scale: 1.2, x: -5 }}
          whileTap={{ scale: 0.9 }}
        >
          <ChevronLeft className="w-6 h-6" />
        </motion.button>
        <motion.button
          onClick={nextSlide}
          className="bg-emerald-900/60 hover:bg-emerald-800/80 text-emerald-300 p-3 rounded-full shadow-lg transition-all border border-emerald-500/30 backdrop-blur-sm"
          whileHover={{ scale: 1.2, x: 5 }}
          whileTap={{ scale: 0.9 }}
        >
          <ChevronRight className="w-6 h-6" />
        </motion.button>
      </div>

      {/* Content and Image Container */}
      <motion.div 
        className="overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-950/50 to-black/50 backdrop-blur-lg border border-emerald-500/30 shadow-2xl"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5 }}
          >
            <div className="grid lg:grid-cols-2 gap-12 p-8 md:p-12">
              {/* Image */}
              <motion.div 
                className="relative h-[500px] rounded-2xl overflow-hidden group"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <motion.div 
                  className="absolute inset-0 bg-emerald-600/10"
                  animate={{ opacity: [0.1, 0, 0.1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
                <Image
                  src={slides[currentIndex].image}
                  alt={slides[currentIndex].title}
                  width={600}
                  height={600}
                  className="w-full h-full object-cover"
                />
              </motion.div>

              {/* Content */}
              <div className="flex flex-col justify-center space-y-8">
                <motion.div 
                  className="space-y-2"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                >
                  <div className="text-emerald-600 font-medium text-lg">
                    {slides[currentIndex].subtitle}
                  </div>
                  <h2 className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">
                    {slides[currentIndex].title}
                  </h2>
                </motion.div>

                <motion.div 
                  className="prose text-gray-600 leading-relaxed"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  {slides[currentIndex].content}
                </motion.div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Dots Navigation */}
      <div className="flex justify-center gap-3 mt-8">
        {slides.map((_, index) => (
          <motion.button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`transition-all duration-300 h-3 rounded-full ${
              index === currentIndex
                ? 'w-12 bg-emerald-600'
                : 'w-3 bg-emerald-200 hover:bg-emerald-300'
            }`}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
          />
        ))}
      </div>
    </div>
  );
};

const About = () => {
  const slides = [
    {
      subtitle: "Get to know me",
      title: "Who Am I?",
      image: "/whoami.png",
      content: (
        <div className="space-y-4">
          <h5>🌿 Debug.green(whoAmI)</h5>
          <p>
            I&apos;m Prashamsa — a final-year Electronics &amp; Communication Engineering student at
            <span className="font-semibold"> Pulchowk Campus</span> who builds and evaluates AI systems.
          </p>
          <p>
            My work sits between <span className="text-green-900 font-semibold">machine learning</span> and
            full-stack engineering: network-security ML, retrieval-augmented learning tools, and real-time
            pose understanding.
          </p>
          <p>
            I&apos;m currently Chairperson of IEEE WIE Pulchowk, a Locus Hack-a-Week winner, and a
            10Con-accepted researcher. I still believe the best hex colour is
            <span className="text-green-900 font-semibold"> #00FF00</span>.
          </p>
          <a
            href="/resume.pdf"
            download
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-emerald-500 hover:shadow-lg hover:shadow-emerald-600/30"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download CV
          </a>
        </div>
      )
    },
    {
      subtitle: "My Story",
      title: "The Journey",
      image: "/o.jpeg",
      content: (
        <div className="space-y-4">
          <p>
            🚀 I started in web development — the usual weather apps and e-commerce sites — then got
            pulled into ML by a question I couldn&apos;t shake: how do you know when a network is lying to you?
          </p>
          <p>
            That became my minor project: a CNN+LSTM detector for man-in-the-middle attacks in
            software-defined networks, accepted at 10Con. Around the same time, LabSathi won
            Locus Hack-a-Week 2025, and I&apos;ve been building AI tools with real users since.
          </p>
          <p>
            I&apos;ve also interned for six months as a full-stack developer at Saubhagya Group, and
            completed Samsung Innovation Campus (Python &amp; AI) and APNIC Academy&apos;s Asia Pacific
            Internet Engineering programme.
          </p>
          <p>
            These days I oscillate between research notebooks, Django and Next.js codebases, and far
            too many terminal tabs. 👩‍💻
          </p>
        </div>
      )
    },
    {
      subtitle: "Where I've worked & trained",
      title: "Experience & Training",
      image: "/IMG_2574.JPG",
      content: (
        <div className="space-y-5">
          <div>
            <h5 className="font-semibold text-green-900">Saubhagya Group — Full-Stack Developer Intern</h5>
            <p>Six months building full-stack web features and shipping production changes with the team.</p>
          </div>
          <div>
            <h5 className="font-semibold text-green-900">Samsung Innovation Campus</h5>
            <p>Completed the Python Programming (2025) and Artificial Intelligence courses.</p>
          </div>
          <div>
            <h5 className="font-semibold text-green-900">APNIC Academy / FutureLearn</h5>
            <p>Asia Pacific Internet Engineering Program (2025), covering internet infrastructure and networking.</p>
          </div>
        </div>
      )
    },
    {
      subtitle: "Interests & Passions",
      title: "Beyond Tech",
      image: "/IMG_2578.JPG",
      content :(
      <div className="space-y-4">
          <p>
   When I&apos;m not wrestling with code 💻, you&apos;ll find me wandering mountain trails 🏔️🐐. A jack-of-all-trades bouncing between basketball courts 🏀 and impromptu karaoke sessions 🎤, mastering none but loving all!
</p>

<p>
   While coding makes my heart do its happy dance 💃, I believe in balancing tech wizardry with personal growth 🌱.
</p>
        </div>
      )
    },
    {
      subtitle: "Looking Ahead",
      title: "My Vision",
      image: "/v.jpeg",
      content: (
        <div className="space-y-4">
          <p>
            I want to build AI systems that are useful, inspectable and accessible — especially for
            students and communities who are usually the last to get new tools.
          </p>
          <p>
            That means continuing research in network security and applied ML, shipping products people
            actually use, and growing the next group of women in engineering through IEEE WIE.
          </p>
        </div>
      )
    }
  ];

  return (
    <section id="about" className="relative min-h-screen bg-gradient-to-b from-black via-slate-900 to-black pt-8 pb-20 overflow-hidden">
      
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          className="absolute top-40 -right-20 w-72 h-72 bg-emerald-600/10 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"
          animate={{ x: [0, 100, 0], y: [0, 50, 0] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        <motion.div 
          className="absolute -bottom-20 left-40 w-72 h-72 bg-teal-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"
          animate={{ x: [0, -100, 0], y: [0, -50, 0] }}
          transition={{ duration: 10, repeat: Infinity, delay: 2 }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-4 space-y-12 relative z-10">
        {/* Content Slider */}
        <ContentSlider slides={slides} />
      </div>
    </section>
  );
};

export default About;