import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Mail, Phone, MapPin, Download, Github, Linkedin, Code2, Brain, Users, Clock, MessageSquare } from 'lucide-react';
import profileImg from '../imports/pp.jpg';

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 300], [0.3, 0]);
  const heroScale = useTransform(scrollY, [0, 300], [1, 1.1]);

  useEffect(() => {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setIsDark(prefersDark);
  }, []);

  const skills = [
    { name: 'Coding', icon: Code2 },
    { name: 'Computer Skills', icon: Code2 },
    { name: 'Leadership', icon: Users },
    { name: 'Communication', icon: MessageSquare },
    { name: 'Time Management', icon: Clock }
  ];

  const education = [
    {
      degree: 'Bachelor Degree',
      institution: 'Informatics College Pokhara',
      year: 'Present',
      status: 'Currently Pursuing'
    },
    {
      degree: 'School Leaving Certificate',
      institution: 'Prativa Secondary School',
      location: 'Palikhe Chowk, Pokhara',
      year: '2024',
      gpa: '3.20'
    },
    {
      degree: 'Secondary Education Examination',
      institution: 'Vindhyaswori Adarsha Boarding School',
      location: 'Mohariya Tole, Pokhara',
      year: '2022',
      gpa: '3.10'
    }
  ];

  return (
    <div className={isDark ? 'dark' : ''}>
      <div className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 transition-colors">
        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800">
          <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
            <a href="#hero" className="text-xl font-semibold">Aayushika Bataju</a>
            <div className="flex gap-8 items-center">
              <a href="#about" className="hover:text-zinc-600 dark:hover:text-zinc-400 transition-colors">About</a>
              <a href="#skills" className="hover:text-zinc-600 dark:hover:text-zinc-400 transition-colors">Skills</a>
              <a href="#education" className="hover:text-zinc-600 dark:hover:text-zinc-400 transition-colors">Education</a>
              <a href="#contact" className="hover:text-zinc-600 dark:hover:text-zinc-400 transition-colors">Contact</a>
              <button
                onClick={() => setIsDark(!isDark)}
                className="p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                aria-label="Toggle theme"
              >
                {isDark ? '☀️' : '🌙'}
              </button>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
          {/* Background Image with Blend */}
          <motion.div
            className="absolute inset-0 z-0"
            style={{ opacity: heroOpacity, scale: heroScale }}
          >
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat mix-blend-soft-light dark:mix-blend-overlay opacity-20"
              style={{ backgroundImage: `url(${profileImg})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10" />
          </motion.div>

          <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-7xl md:text-8xl font-bold mb-6 tracking-tight">
                Aayushika Bataju
              </h1>
              <p className="text-xl md:text-2xl text-zinc-600 dark:text-zinc-400 mb-12 max-w-2xl mx-auto">
                Computer Science Student at Informatics College Pokhara
              </p>
              <div className="flex gap-4 justify-center flex-wrap">
                <a
                  href="#contact"
                  className="px-8 py-4 bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-900 rounded-full hover:scale-105 transition-transform"
                >
                  Get in Touch
                </a>
                <a
                  href="/src/imports/Resume.pdf"
                  download
                  className="px-8 py-4 border-2 border-zinc-900 dark:border-zinc-50 rounded-full hover:bg-zinc-900 hover:text-white dark:hover:bg-zinc-50 dark:hover:text-zinc-900 transition-all flex items-center gap-2"
                >
                  <Download size={20} />
                  Download CV
                </a>
              </div>
            </motion.div>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="w-6 h-10 border-2 border-zinc-400 dark:border-zinc-600 rounded-full flex justify-center pt-2">
              <div className="w-1.5 h-2 bg-zinc-400 dark:bg-zinc-600 rounded-full" />
            </div>
          </motion.div>
        </section>

        {/* About Section */}
        <section id="about" className="py-32 px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-5xl font-bold mb-8">About</h2>
              <div className="space-y-6 text-lg text-zinc-600 dark:text-zinc-400">
                <p>
                  Hello! I'm Aayushika Bataju, a dedicated computer science student currently pursuing my Bachelor's degree at Informatics College Pokhara. Based in Devis Fall, Pokhara, Nepal, I'm passionate about technology and continuously expanding my knowledge in the field.
                </p>
                <p>
                  With a strong foundation in coding and computer skills, I bring a combination of technical expertise and soft skills including leadership, communication, and time management. I'm committed to leveraging technology to create meaningful solutions and contribute to innovative projects.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-32 px-6 bg-zinc-50 dark:bg-zinc-900">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-5xl font-bold mb-16">Skills & Expertise</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {skills.map((skill, index) => {
                  const Icon = skill.icon;
                  return (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      whileHover={{ scale: 1.05 }}
                      className="p-6 bg-white dark:bg-zinc-800 rounded-2xl border border-zinc-200 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-500 transition-all cursor-default"
                    >
                      <Icon className="mb-4 text-zinc-600 dark:text-zinc-400" size={32} />
                      <h3 className="text-xl font-semibold">{skill.name}</h3>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="py-32 px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-5xl font-bold mb-16">Education</h2>
              <div className="space-y-8">
                {education.map((edu, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="relative pl-8 border-l-2 border-zinc-300 dark:border-zinc-700 pb-8 last:pb-0"
                  >
                    <div className="absolute left-0 top-0 -translate-x-[9px] w-4 h-4 rounded-full bg-zinc-900 dark:bg-zinc-50" />
                    <div className="text-sm text-zinc-500 dark:text-zinc-500 mb-1">{edu.year}</div>
                    <h3 className="text-2xl font-semibold mb-2">{edu.degree}</h3>
                    <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-1">{edu.institution}</p>
                    {edu.location && (
                      <p className="text-sm text-zinc-500 dark:text-zinc-500 mb-2">{edu.location}</p>
                    )}
                    {edu.gpa && (
                      <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">GPA: {edu.gpa}</p>
                    )}
                    {edu.status && (
                      <p className="text-sm font-medium text-blue-600 dark:text-blue-400">{edu.status}</p>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Resume Section */}
        <section className="py-32 px-6 bg-zinc-50 dark:bg-zinc-900">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-5xl font-bold mb-8">Resume</h2>
              <p className="text-xl text-zinc-600 dark:text-zinc-400 mb-12">
                Download my complete CV to learn more about my background and qualifications
              </p>
              <a
                href="/src/imports/Resume.pdf"
                download
                className="inline-flex items-center gap-3 px-10 py-5 bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-900 rounded-full hover:scale-105 transition-transform text-lg font-medium"
              >
                <Download size={24} />
                Download CV (PDF)
              </a>
            </motion.div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-32 px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-5xl font-bold mb-16">Get in Touch</h2>
              <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-8">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-zinc-100 dark:bg-zinc-800 rounded-lg">
                      <Mail size={24} className="text-zinc-600 dark:text-zinc-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Email</h3>
                      <a href="mailto:aayusikab@gmail.com" className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">
                        aayusikab@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-zinc-100 dark:bg-zinc-800 rounded-lg">
                      <Phone size={24} className="text-zinc-600 dark:text-zinc-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Phone</h3>
                      <a href="tel:9819140183" className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">
                        9819140183
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-zinc-100 dark:bg-zinc-800 rounded-lg">
                      <MapPin size={24} className="text-zinc-600 dark:text-zinc-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Location</h3>
                      <p className="text-zinc-600 dark:text-zinc-400">
                        Devis Fall, Pokhara, Nepal
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <form className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block mb-2 font-medium">Name</label>
                      <input
                        type="text"
                        id="name"
                        className="w-full px-4 py-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-zinc-400 dark:focus:ring-zinc-600 transition-all"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block mb-2 font-medium">Email</label>
                      <input
                        type="email"
                        id="email"
                        className="w-full px-4 py-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-zinc-400 dark:focus:ring-zinc-600 transition-all"
                        placeholder="your@email.com"
                      />
                    </div>
                    <div>
                      <label htmlFor="message" className="block mb-2 font-medium">Message</label>
                      <textarea
                        id="message"
                        rows={5}
                        className="w-full px-4 py-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-zinc-400 dark:focus:ring-zinc-600 transition-all resize-none"
                        placeholder="Your message..."
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full px-8 py-4 bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-900 rounded-full hover:scale-105 transition-transform font-medium"
                    >
                      Send Message
                    </button>
                  </form>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-6 border-t border-zinc-200 dark:border-zinc-800">
          <div className="max-w-7xl mx-auto text-center text-zinc-600 dark:text-zinc-400">
            <p>© 2026 Aayushika Bataju. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
