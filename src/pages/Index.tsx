import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Github, Linkedin, Mail, ArrowRight, Code2, Database, Globe, Brain, Award, Calendar, MapPin, ExternalLink, Sparkles, ChevronDown, Menu } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { useToast } from "@/hooks/use-toast";
import { Drawer, DrawerContent, DrawerTrigger } from "@/components/ui/drawer";
import AOS from 'aos';
import 'aos/dist/aos.css';
import { motion } from 'framer-motion';

const Index = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  // Initialize EmailJS
  useEffect(() => {
    emailjs.init('s4WTGD8umcX8JVkfp');
  }, []);

  // Initialize AOS
  useEffect(() => {
    AOS.init({
      duration: 900,
      once: true,
      easing: 'ease-out-cubic',
      offset: 60,
    });
  }, []);

  // Smooth scrolling function
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Error",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      await emailjs.send(
        'service_70v6o8p',
        'template_qj9d9n4',
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
        },
        's4WTGD8umcX8JVkfp'
      );

      toast({
        title: "Success!",
        description: "Your message has been sent successfully. I'll get back to you soon!",
      });

      // Reset form
      setFormData({
        name: '',
        email: '',
        message: ''
      });
    } catch (error) {
      console.error('EmailJS error:', error);
      toast({
        title: "Error",
        description: "Failed to send message. Please try again or contact me directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const skills = [{
    name: 'C++',
    icon: Code2
  }, {
    name: 'JavaScript',
    icon: Code2
  }, {
    name: 'Node.js',
    icon: Globe
  }, {
    name: 'Express',
    icon: Globe
  }, {
    name: 'MongoDB',
    icon: Database
  }, {
    name: 'SQL',
    icon: Database
  }, {
    name: 'React',
    icon: Code2
  }, {
    name: 'AI & ML',
    icon: Brain
  }];

  const projects = [{
    title: 'E-commerce Platform',
    description: 'Built an Amazon-like store with product listings, shopping cart, user authentication, and payments using Node.js, Express, and MongoDB.',
    techStack: ['Node.js', 'Express', 'MongoDB', 'React', 'JavaScript'],
    image: '/lovable-uploads/photo-1461749280684-dccba630e2f6',
    repo: 'https://github.com/srajan2026/ecommerce-platform',
    demo: ''
  }, {
    title: 'CGC Study Hub',
    description: 'Collaborative learning platform for CGC Landran students with notes, discussion forums, study groups, and event scheduling.',
    techStack: ['React', 'Node.js', 'MongoDB', 'TypeScript'],
    image: '/lovable-uploads/photo-study-hub',
    repo: 'https://github.com/srajan2026/cgc-study-hub',
    demo: 'https://cgcstudyhub.in/'
  }, {
    title: 'Doctors Appointment',
    description: 'Appointment booking and management app for clinics with calendar integration, patient records, and email notifications.',
    techStack: ['React', 'Express', 'SQL', 'Tailwind CSS'],
    image: '/lovable-uploads/photo-doctors-appointment',
    repo: 'https://github.com/srajan2026/doctors-appointment',
    demo: ''
  }];

  // Animation variants
  const heroStagger = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.13,
        delayChildren: 0.2,
      },
    },
  };
  const breakCombine = {
    hidden: { opacity: 0, y: 60, scale: 0.8, rotate: -10 },
    visible: { opacity: 1, y: 0, scale: 1, rotate: 0, transition: { type: 'spring' as const, stiffness: 40, damping: 18 } },
  };
  const sectionVariant = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 }
  };
  const cardStagger = {
    visible: { transition: { staggerChildren: 0.15 } }
  };
  const cardVariant = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 }
  };

  return <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-slate-900/80 backdrop-blur-md border-b border-purple-500/20">
        <div className="container mx-auto px-4 sm:px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="text-xl font-bold text-purple-400">Srajan Gupta</div>
            {/* Desktop Nav */}
            <div className="hidden md:flex space-x-8">
              <button onClick={() => scrollToSection('home')} className="hover:text-purple-400 transition-colors cursor-pointer">Home</button>
              <button onClick={() => scrollToSection('about')} className="hover:text-purple-400 transition-colors cursor-pointer">About</button>
              <button onClick={() => scrollToSection('portfolio')} className="hover:text-purple-400 transition-colors cursor-pointer">Portfolio</button>
              <button onClick={() => scrollToSection('contact')} className="hover:text-purple-400 transition-colors cursor-pointer">Contact</button>
            </div>
            {/* Mobile Hamburger */}
            <div className="md:hidden">
              <Drawer>
                <DrawerTrigger asChild>
                  <button aria-label="Open navigation menu" className="p-2 rounded-md hover:bg-purple-500/10 focus:outline-none focus:ring-2 focus:ring-purple-400">
                    <Menu className="h-7 w-7 text-purple-400" />
                  </button>
                </DrawerTrigger>
                <DrawerContent className="bg-slate-900 border-t border-purple-500/20">
                  <div className="flex flex-col space-y-6 py-8 px-6">
                    <button onClick={() => { scrollToSection('home'); const el = document.activeElement as HTMLElement; el && el.blur(); }} className="text-lg font-medium text-white hover:text-purple-400 transition-colors text-left">Home</button>
                    <button onClick={() => { scrollToSection('about'); const el = document.activeElement as HTMLElement; el && el.blur(); }} className="text-lg font-medium text-white hover:text-purple-400 transition-colors text-left">About</button>
                    <button onClick={() => { scrollToSection('portfolio'); const el = document.activeElement as HTMLElement; el && el.blur(); }} className="text-lg font-medium text-white hover:text-purple-400 transition-colors text-left">Portfolio</button>
                    <button onClick={() => { scrollToSection('contact'); const el = document.activeElement as HTMLElement; el && el.blur(); }} className="text-lg font-medium text-white hover:text-purple-400 transition-colors text-left">Contact</button>
                  </div>
                </DrawerContent>
              </Drawer>
            </div>
          </div>
        </div>
      </nav>

      {/* Enhanced Hero Section */}
      <motion.section
        id="home"
        className="relative pt-24 pb-16 px-4 sm:px-6 overflow-hidden"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={heroStagger}
      >
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-40 h-40 sm:w-64 sm:h-64 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute top-3/4 right-1/4 w-60 h-60 sm:w-96 sm:h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 sm:w-32 sm:h-32 bg-blue-500/10 rounded-full blur-2xl animate-pulse delay-500"></div>
        </div>
        
        <div className="container mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[70vh] sm:min-h-[85vh]">
            <motion.div className="space-y-8 animate-fade-in" variants={heroStagger}>
              {/* Status Badge */}
              <motion.div variants={breakCombine}>
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-sm border border-purple-500/30 rounded-full px-4 py-2 text-sm">
                  <Sparkles className="h-4 w-4 text-purple-400" />
                  <span className="text-purple-300">Available for Full-time Opportunities</span>
                </div>
              </motion.div>

              {/* Main Heading with Enhanced Typography */}
              <motion.div className="space-y-4" variants={breakCombine}>
                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black leading-tight tracking-tight">
                  Hi, I'm{' '}
                  <span className="relative">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-purple-600 animate-pulse">
                      Srajan
                    </span>
                    <div className="absolute -inset-1 bg-gradient-to-r from-purple-400 to-pink-600 rounded-lg opacity-20 blur"></div>
                  </span>
                </h1>
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-gray-200 leading-relaxed">
                  Full-Stack Developer (MERN)
                  <span className="block text-lg sm:text-xl lg:text-2xl text-purple-300 mt-2">
                    & AI Enthusiast — building scalable, production-ready web apps
                  </span>
                </h2>
              </motion.div>

              {/* Enhanced Description */}
              <motion.div variants={breakCombine}>
                <p className="text-base sm:text-lg lg:text-xl text-gray-300 leading-relaxed max-w-2xl">
                  I'm a <span className="text-purple-400 font-semibold">Final year Computer Science student</span> at CGC Landran. 
                  I build scalable web applications with expertise in full-stack development and 
                  <span className="text-pink-400 font-semibold"> modern web technologies</span>.
                </p>
              </motion.div>

              {/* Enhanced Stats */}
              <motion.div className="flex flex-wrap gap-6 py-4" variants={breakCombine}>
                <div className="text-center min-w-[80px]">
                  <div className="text-xl sm:text-2xl font-bold text-purple-400">2+</div>
                  <div className="text-xs sm:text-sm text-gray-400">Years Coding</div>
                </div>
                <div className="text-center min-w-[80px]">
                  <div className="text-xl sm:text-2xl font-bold text-pink-400">5+</div>
                  <div className="text-xs sm:text-sm text-gray-400">Projects Built</div>
                </div>
                <div className="text-center min-w-[80px]">
                  <div className="text-xl sm:text-2xl font-bold text-blue-400">8+</div>
                  <div className="text-xs sm:text-sm text-gray-400">Tech Skills</div>
                </div>
              </motion.div>

              {/* Enhanced Action Button */}
              <motion.div className="flex flex-col sm:flex-row gap-4 pt-4 w-full max-w-xs sm:max-w-none" variants={breakCombine}>
                <Button onClick={() => scrollToSection('portfolio')} className="group bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105 text-base sm:text-lg px-6 sm:px-8 py-3 shadow-lg shadow-purple-500/25 w-full sm:w-auto">
                  <span>View My Work</span>
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </motion.div>

              {/* Social Links */}
              <motion.div className="flex gap-4 pt-4" variants={breakCombine}>
                <a href="https://github.com/srajan2026" target="_blank" rel="noopener noreferrer" className="group p-3 bg-slate-800/50 hover:bg-purple-500/20 border border-purple-500/30 rounded-full transition-all duration-300 hover:scale-110">
                  <Github className="h-6 w-6 text-purple-400 group-hover:text-white transition-colors" />
                </a>
                <a href="https://www.linkedin.com/in/srajanguptaa/" target="_blank" rel="noopener noreferrer" className="group p-3 bg-slate-800/50 hover:bg-blue-500/20 border border-blue-500/30 rounded-full transition-all duration-300 hover:scale-110">
                  <Linkedin className="h-6 w-6 text-blue-400 group-hover:text-white transition-colors" />
                </a>
                <a href="mailto:srajan2026@gmail.com" className="group p-3 bg-slate-800/50 hover:bg-pink-500/20 border border-pink-500/30 rounded-full transition-all duration-300 hover:scale-110">
                  <Mail className="h-6 w-6 text-pink-400 group-hover:text-white transition-colors" />
                </a>
              </motion.div>
            </motion.div>

            {/* Enhanced Profile Section with Adjusted Image Position */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative group">
                {/* Outer Glow Ring */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-500/30 to-pink-500/30 blur-xl group-hover:blur-2xl transition-all duration-500 animate-pulse"></div>
                
                {/* Main Profile Container */}
                <div className="relative w-48 h-48 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-sm border border-purple-500/30 flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                  {/* Profile Image - Adjusted position to show hair better */}
                  <div className="w-40 h-40 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden shadow-2xl group-hover:shadow-purple-500/50 transition-all duration-500 border-4 border-gradient-to-br from-purple-400 to-pink-400 relative">
                    <img 
                      src="https://i.postimg.cc/LsK9xPYG/portfolio-image-2.jpg" 
                      alt="Srajan Gupta" 
                      className="w-full h-full object-cover object-top"
                      style={{ objectPosition: '50% 20%' }}
                    />
                    {/* Dark overlay for theme compatibility */}
                    <div className="absolute inset-0 bg-gradient-to-br from-slate-900/40 via-purple-900/30 to-slate-900/40 mix-blend-multiply"></div>
                  </div>
                  
                  {/* Floating Elements */}
                  <div className="absolute top-4 right-4 sm:top-8 sm:right-8 p-2 bg-purple-500/20 backdrop-blur-sm border border-purple-400/50 rounded-lg animate-bounce delay-300">
                    <Code2 className="h-5 w-5 sm:h-6 sm:w-6 text-purple-300" />
                  </div>
                  <div className="absolute bottom-6 left-4 sm:bottom-12 sm:left-8 p-2 bg-pink-500/20 backdrop-blur-sm border border-pink-400/50 rounded-lg animate-bounce delay-700">
                    <Brain className="h-5 w-5 sm:h-6 sm:w-6 text-pink-300" />
                  </div>
                  <div className="absolute top-10 left-2 sm:top-20 sm:left-4 p-2 bg-blue-500/20 backdrop-blur-sm border border-blue-400/50 rounded-lg animate-bounce delay-1000">
                    <Database className="h-5 w-5 sm:h-6 sm:w-6 text-blue-300" />
                  </div>
                </div>
                
                {/* Rotating Ring */}
                <div className="absolute inset-2 sm:inset-4 rounded-full border-2 border-gradient-to-r from-purple-500/0 via-purple-500/50 to-purple-500/0 animate-spin" style={{
                animationDuration: '8s'
              }}></div>
              </div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <ChevronDown className="h-8 w-8 text-purple-400" />
          </div>
        </div>
      </motion.section>

      {/* About Section */}
      <motion.section
        id="about"
        className="py-16 px-4 sm:px-6 bg-slate-800/50"
        variants={sectionVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <div className="container mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
            About Me
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
                I am a Computer Science student and Full Stack Developer with a strong focus on building scalable, real-world web applications. I design and develop end-to-end solutions—from well-structured backend APIs to clean, responsive user interfaces—while prioritizing performance, security, and maintainability.
              </p>
              <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
                My primary technical expertise lies in the MERN stack, where I build production-ready systems using clean architecture, efficient data flow, and modern development practices. I approach development with a problem-solving mindset, focusing on solutions that scale beyond demos into real-world usage.
              </p>
            </div>
            <div className="space-y-6">
              <h3 className="text-xl sm:text-2xl font-semibold text-purple-400">Education Timeline</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-4 p-4 bg-slate-700/50 rounded-lg">
                  <Calendar className="h-6 w-6 text-purple-400" />
                  <div>
                    <div className="font-semibold">2022 - Present</div>
                    <div className="text-gray-400">B.Tech in Computer Science & Engineering</div>
                    <div className="text-sm text-gray-500">CGC Landran (8th semester)</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4 p-4 bg-slate-700/50 rounded-lg">
                  <Award className="h-6 w-6 text-purple-400" />
                  <div>
                    <div className="font-semibold">2021</div>
                    <div className="text-gray-400">Completed 12th Grade</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Skills Section - Removed Services */}
      <motion.section
        className="py-16 px-4 sm:px-6"
        variants={sectionVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <div className="container mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
            Technical Skills
          </h2>
          
          {/* Skills Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {skills.map(skill => <Card key={skill.name} className="bg-slate-800/50 border-purple-500/20 hover:border-purple-500/50 transition-all duration-300 hover:scale-105">
                <CardContent className="p-6 text-center">
                  <skill.icon className="h-8 w-8 mx-auto mb-3 text-purple-400" />
                  <div className="font-semibold text-white">{skill.name}</div>
                </CardContent>
              </Card>)}
          </div>
        </div>
      </motion.section>

      {/* Portfolio Section */}
      <motion.section
        id="portfolio"
        className="py-16 px-4 sm:px-6 bg-slate-800/50"
        variants={sectionVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <div className="container mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
            Recent Projects
          </h2>
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-2 gap-8"
            variants={cardStagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {projects.map((project, index) => (
              <motion.div key={project.title} variants={cardVariant} transition={{ type: 'spring', stiffness: 60 }}>
                <Card className="bg-slate-700/50 border-purple-500/20 hover:border-purple-500/50 transition-all duration-300 hover:scale-105 overflow-hidden">
                  <div className="h-32 sm:h-48 bg-gradient-to-br from-purple-600/20 to-pink-600/20 flex items-center justify-center">
                    <Code2 className="h-12 w-12 sm:h-16 sm:w-16 text-purple-400" />
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-lg sm:text-xl font-semibold mb-3 text-white">{project.title}</h3>
                    <p className="text-gray-400 mb-4">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.techStack.map(tech => <Badge key={tech} variant="secondary" className="bg-purple-500/20 text-purple-300">
                          {tech}
                        </Badge>)}
                    </div>
                    <div className="flex gap-3 flex-col sm:flex-row">
                      <Button 
                        size="sm" 
                        className="bg-purple-500 hover:bg-purple-600 w-full sm:w-auto"
                        onClick={() => window.open('https://github.com/Srajan24?tab=repositories', '_blank')}
                      >
                        <Github className="h-4 w-4 mr-2" />
                        Code
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="border-purple-500 text-purple-400 hover:bg-purple-500 hover:text-white w-full sm:w-auto"
                        onClick={() => project.demo ? window.open(project.demo, '_blank') : window.open(project.repo, '_blank')}
                      >
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Live Demo
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
          
          {/* More Projects Button */}
          <div className="text-center mt-12">
            <Button 
              onClick={() => window.open('https://github.com/Srajan24?tab=repositories', '_blank')}
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-base sm:text-lg px-6 sm:px-8 py-3"
            >
              <Github className="h-5 w-5 mr-2" />
              View More Projects
            </Button>
          </div>
        </div>
      </motion.section>

      {/* Experience Section */}
      <motion.section
        className="py-16 px-4 sm:px-6"
        variants={sectionVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <div className="container mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
            Experience & Achievements
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="bg-slate-800/50 border-purple-500/20" data-aos="fade-up">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  <Globe className="h-6 w-6 text-purple-400 mr-3" />
                  <h3 className="text-lg sm:text-xl font-semibold text-white">New Gen IT Services</h3>
                </div>
                <div className="text-purple-400 mb-3">Full Stack Developer Intern — Remote / Hybrid</div>
                <div className="text-gray-400 mb-4">June 2025 – July 2025</div>
                <ul className="text-gray-300 space-y-2 text-sm sm:text-base">
                  <li>• Developed and optimized RESTful APIs using Node.js and Express, reducing database query latency by 20%.</li>
                  <li>• Collaborated on migrating legacy SQL schemas to optimized MongoDB collections for improved scalability.</li>
                  <li>• Implemented secure user authentication modules using JWT and bcrypt for client-facing applications.</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-purple-500/20" data-aos="fade-up" >
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  <Code2 className="h-6 w-6 text-purple-400 mr-3" />
                  <h3 className="text-lg sm:text-xl font-semibold text-white">Makes 360</h3>
                </div>
                <div className="text-purple-400 mb-3">Web Development Intern</div>
                <div className="text-gray-400 mb-4">May 2024 – July 2024</div>
                <ul className="text-gray-300 space-y-2 text-sm sm:text-base">
                  <li>• Built responsive UI components using HTML, CSS, and JavaScript, ensuring cross-browser compatibility.</li>
                  <li>• Assisted in backend logic development for internal tools, utilizing Node.js for server-side processing.</li>
                  <li>• Participated in daily stand-ups and code reviews, maintaining high-quality documentation for project modules.</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-purple-500/20" data-aos="fade-right">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  <MapPin className="h-6 w-6 text-purple-400 mr-3" />
                  <h3 className="text-lg sm:text-xl font-semibold text-white">Bharat Intern</h3>
                </div>
                <div className="text-purple-400 mb-3">Full-Stack Web Development Intern</div>
                <div className="text-gray-400 mb-4">2-month internship</div>
                <ul className="text-gray-300 space-y-2 text-sm sm:text-base">
                  <li>• Developed responsive web applications using modern frameworks</li>
                  <li>• Collaborated with senior developers on client projects</li>
                  <li>• Gained hands-on experience with database design and API development</li>
                </ul>
              </CardContent>
            </Card>
            
            <Card className="bg-slate-800/50 border-purple-500/20" data-aos="fade-left">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  <Award className="h-6 w-6 text-purple-400 mr-3" />
                  <h3 className="text-lg sm:text-xl font-semibold text-white">Smart India Hackathon</h3>
                </div>
                <div className="text-purple-400 mb-3">Participant</div>
                <div className="text-gray-400 mb-4">National Level Competition</div>
                <ul className="text-gray-300 space-y-2 text-sm sm:text-base">
                  <li>• Competed in India's largest innovation challenge</li>
                  <li>• Developed innovative solutions for real-world problems</li>
                  <li>• Collaborated with cross-functional teams under time constraints</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </motion.section>

      {/* Contact Section */}
      <motion.section
        id="contact"
        className="py-16 px-4 sm:px-6 bg-slate-800/50"
        variants={sectionVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <div className="container mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
            Get In Touch
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div>
                <h3 className="text-xl sm:text-2xl font-semibold mb-4 text-white">Let's Connect</h3>
                <p className="text-gray-400 mb-6 text-base sm:text-lg">
                  I'm always excited to discuss new opportunities, collaborate on projects, or just chat about technology and innovation.
                </p>
              </div>
              
              <div className="space-y-4">
                <a href="mailto:srajan2026@gmail.com" className="flex items-center space-x-4 p-4 bg-slate-700/50 rounded-lg hover:bg-slate-700 transition-colors">
                  <Mail className="h-6 w-6 text-purple-400" />
                  <span className="text-white">srajan2026@gmail.com</span>
                </a>
                
                <a href="https://www.linkedin.com/in/srajanguptaa/" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-4 p-4 bg-slate-700/50 rounded-lg hover:bg-slate-700 transition-colors">
                  <Linkedin className="h-6 w-6 text-purple-400" />
                  <span className="text-white">LinkedIn Profile</span>
                </a>
                
                <a href="https://github.com/srajan2026" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-4 p-4 bg-slate-700/50 rounded-lg hover:bg-slate-700 transition-colors">
                  <Github className="h-6 w-6 text-purple-400" />
                  <span className="text-white">GitHub Profile</span>
                </a>
              </div>
            </div>
            
            <Card className="bg-slate-700/50 border-purple-500/20" data-aos="zoom-in">
              <CardContent className="p-8">
                <h3 className="text-xl sm:text-2xl font-semibold mb-6 text-white">Send a Message</h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Input 
                      placeholder="Your Name" 
                      value={formData.name} 
                      onChange={e => setFormData({
                        ...formData,
                        name: e.target.value
                      })} 
                      className="bg-slate-600/50 border-purple-500/30 text-white placeholder:text-gray-400"
                      required
                    />
                  </div>
                  <div>
                    <Input 
                      type="email" 
                      placeholder="Your Email" 
                      value={formData.email} 
                      onChange={e => setFormData({
                        ...formData,
                        email: e.target.value
                      })} 
                      className="bg-slate-600/50 border-purple-500/30 text-white placeholder:text-gray-400"
                      required
                    />
                  </div>
                  <div>
                    <Textarea 
                      placeholder="Your Message" 
                      rows={4} 
                      value={formData.message} 
                      onChange={e => setFormData({
                        ...formData,
                        message: e.target.value
                      })} 
                      className="bg-slate-600/50 border-purple-500/30 text-white placeholder:text-gray-400"
                      required
                    />
                  </div>
                  <Button 
                    type="submit" 
                    className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </motion.section>

      {/* Footer */}
      <motion.footer
        className="py-8 px-4 sm:px-6 border-t border-purple-500/20"
        variants={sectionVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <div className="container mx-auto text-center">
          <p className="text-gray-400 text-sm sm:text-base">
            © 2024 Srajan Gupta. All rights reserved.
          </p>
        </div>
      </motion.footer>
    </div>;
};

export default Index;
