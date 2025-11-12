import React from 'react';
import { motion } from 'framer-motion';
import { 
  Heart, 
  Zap, 
  Shield, 
  Users, 
  Bookmark, 
  BarChart3,
  Sparkles,
  Globe,
  Code,
  Palette,
  Database,
  Smartphone,
  Github,
  Twitter,
  Linkedin,
  Mail,
  Star,
  ArrowRight
} from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: <Bookmark className="w-8 h-8" />,
      title: "Smart Organization",
      description: "AI-powered automatic categorization of your bookmarks into intuitive genres",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Lightning Fast",
      description: "Instant search and filtering across thousands of bookmarks",
      color: "from-yellow-500 to-orange-500"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Secure & Private",
      description: "Your data is encrypted and never shared with third parties",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Analytics Dashboard",
      description: "Beautiful insights into your browsing habits and preferences",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Cross-Platform",
      description: "Access your bookmarks from any device, anywhere, anytime",
      color: "from-indigo-500 to-blue-500"
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Beautiful UI",
      description: "Stunning animations and modern design that delights users",
      color: "from-pink-500 to-rose-500"
    }
  ];

  const techStack = [
    { name: "React", icon: "⚛️", color: "from-blue-500 to-cyan-500" },
    { name: "Node.js", icon: "🟢", color: "from-green-500 to-emerald-500" },
    { name: "MongoDB", icon: "🍃", color: "from-green-600 to-green-700" },
    { name: "Express", icon: "🚀", color: "from-gray-600 to-gray-700" },
    { name: "Tailwind CSS", icon: "🎨", color: "from-cyan-500 to-blue-500" },
    { name: "Framer Motion", icon: "✨", color: "from-purple-500 to-pink-500" },
    { name: "OpenAI API", icon: "🤖", color: "from-emerald-500 to-teal-500" },
    { name: "JWT", icon: "🔐", color: "from-orange-500 to-red-500" }
  ];

  const team = [
    {
      name: "Rishi Singh",
      role: "Full Stack Developer",
      avatar: "👨‍💻",
      bio: "Passionate about creating beautiful, functional web applications",
      social: { github: "https://github.com/Risheeshh", twitter: "#", linkedin: "#" }
    }
  ];

  const socialLinks = [
    { name: "GitHub", icon: <Github className="w-5 h-5" />, url: "#", color: "hover:bg-gray-800" },
    { name: "Twitter", icon: <Twitter className="w-5 h-5" />, url: "#", color: "hover:bg-blue-500" },
    { name: "LinkedIn", icon: <Linkedin className="w-5 h-5" />, url: "#", color: "hover:bg-blue-700" },
    { name: "Email", icon: <Mail className="w-5 h-5" />, url: "mailto:hello@bookmarksorter.com", color: "hover:bg-red-500" }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-900 via-dark-900 to-secondary-900 pt-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-center"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-8"
            >
              <div className="w-24 h-24 mx-auto bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center mb-6">
                <Bookmark className="w-12 h-12 text-white" />
              </div>
            </motion.div>
            
            <h1 className="text-5xl md:text-7xl font-bold gradient-text mb-6">
              About ARKIVE
            </h1>
            
            <h2 className="text-xl md:text-2xl font-bold text-white/80 mb-4">
              AI Knowledge Curator V2.0
            </h2>
            
            <p className="text-xl md:text-2xl text-white/70 mb-8 max-w-3xl mx-auto">
              The next-generation bookmark management platform that combines AI-powered organization 
              with stunning visual design to transform how you save and discover content.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-wrap justify-center gap-4"
            >
              <button className="btn-primary">
                Get Started
                <ArrowRight className="w-4 h-4 ml-2" />
              </button>
              <button className="btn-ghost">
                View Demo
              </button>
            </motion.div>
          </motion.div>
        </div>

        {/* Floating Elements */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, 0]
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-r from-primary-500/20 to-secondary-500/20 rounded-full blur-xl"
        />
        <motion.div
          animate={{
            y: [0, 20, 0],
            rotate: [0, -5, 0]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-40 right-20 w-32 h-32 bg-gradient-to-r from-secondary-500/20 to-primary-500/20 rounded-full blur-xl"
        />
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">
              Why Choose BookmarkSorter?
            </h2>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              We've built the ultimate bookmark management experience with cutting-edge technology 
              and thoughtful design.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="card p-8 group hover:scale-105 transition-transform duration-300"
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <div className="text-white">
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{feature.title}</h3>
                <p className="text-white/70">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="py-20 bg-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">
              Built with Modern Tech
            </h2>
            <p className="text-xl text-white/70">
              We use the latest technologies to ensure performance, security, and scalability.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {techStack.map((tech, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="card p-6 text-center group hover:scale-105 transition-transform duration-300"
              >
                <div className={`w-12 h-12 bg-gradient-to-r ${tech.color} rounded-lg flex items-center justify-center mb-4 mx-auto text-2xl`}>
                  {tech.icon}
                </div>
                <h3 className="text-white font-semibold">{tech.name}</h3>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">
              Meet Our Team
            </h2>
            <p className="text-xl text-white/70">
              The passionate developers and designers behind BookmarkSorter.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {team.map((member, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="card p-8 text-center group hover:scale-105 transition-transform duration-300"
              >
                <div className="w-24 h-24 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">
                  {member.avatar}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{member.name}</h3>
                <p className="text-primary-400 mb-4">{member.role}</p>
                <p className="text-white/70 mb-6">{member.bio}</p>
                
                <div className="flex justify-center space-x-4">
                  {Object.entries(member.social).map(([platform, url]) => (
                    <motion.a
                      key={platform}
                      href={url}
                      className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white/60 hover:text-white hover:bg-white/20 transition-colors"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      {platform === 'github' && <Github className="w-5 h-5" />}
                      {platform === 'twitter' && <Twitter className="w-5 h-5" />}
                      {platform === 'linkedin' && <Linkedin className="w-5 h-5" />}
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { number: "10K+", label: "Active Users" },
              { number: "1M+", label: "Bookmarks Saved" },
              { number: "99.9%", label: "Uptime" },
              { number: "24/7", label: "Support" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-4xl md:text-5xl font-bold gradient-text mb-2"
                >
                  {stat.number}
                </motion.div>
                <p className="text-white/70">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">
              Get in Touch
            </h2>
            <p className="text-xl text-white/70 mb-8">
              Have questions or suggestions? We'd love to hear from you!
            </p>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex flex-wrap justify-center gap-4"
            >
              {socialLinks.map((link, index) => (
                <motion.a
                  key={index}
                  href={link.url}
                  variants={itemVariants}
                  className={`w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-white/60 hover:text-white transition-colors ${link.color}`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {link.icon}
                </motion.a>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="mt-12"
            >
              <p className="text-white/60 mb-4">
                Made with <Heart className="inline w-4 h-4 text-red-500" /> by the ARKIVE team
              </p>
              <p className="text-white/40 text-sm">
                © 2024 ARKIVE. All rights reserved.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About; 