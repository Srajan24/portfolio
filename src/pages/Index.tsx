import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { 
  Github, 
  Linkedin, 
  Mail, 
  ArrowRight,
  Code2,
  Database,
  Globe,
  Brain,
  Award,
  Calendar,
  MapPin,
  ExternalLink,
  Download,
  Sparkles,
  ChevronDown
} from 'lucide-react';

const Index = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission here
  };

  const skills = [
    { name: 'C++', icon: Code2 },
    { name: 'JavaScript', icon: Code2 },
    { name: 'Node.js', icon: Globe },
    { name: 'Express', icon: Globe },
    { name: 'MongoDB', icon: Database },
    { name: 'SQL', icon: Database },
    { name: 'Python', icon: Code2 },
    { name: 'AI & ML', icon: Brain }
  ];

  const projects = [
    {
      title: 'E-commerce Platform',
      description: 'Built an Amazon-like store with product listings, shopping cart, user authentication, and payments using Node.js, Express, and MongoDB.',
      techStack: ['Node.js', 'Express', 'MongoDB', 'React', 'JavaScript'],
      image: '/lovable-uploads/photo-1461749280684-dccba630e2f6'
    },
    {
      title: 'Spotify Clone',
      description: 'Developed a music streaming UI with playlist management, search, and media controls using React, Node.js, and SQL.',
      techStack: ['React', 'Node.js', 'SQL', 'JavaScript', 'CSS'],
      image: '/lovable-uploads/photo-1487058792275-0ad4aaf24ca7'
    }
  ];

  const services = [
    {
      title: 'Web Development',
      description: 'Full-stack web applications using MERN stack, SQL databases, and Python backends.',
      icon: Globe
    },
    {
      title: 'Algorithm & DSA Coaching',
      description: 'Guidance for coding interviews and competitive programming.',
      icon: Code2
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-slate-900/80 backdrop-blur-md border-b border-purple-500/20">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="text-xl font-bold text-purple-400">Srajan Gupta</div>
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="hover:text-purple-400 transition-colors">Home</a>
              <a href="#about" className="hover:text-purple-400 transition-colors">About</a>
              <a href="#portfolio" className="hover:text-purple-400 transition-colors">Portfolio</a>
              <a href="#contact" className="hover:text-purple-400 transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Enhanced Hero Section */}
      <section id="home" className="relative pt-20 pb-16 px-6 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl animate-pulse delay-500"></div>
        </div>
        
        <div className="container mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[85vh]">
            <div className="space-y-8 animate-fade-in">
              {/* Status Badge */}
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-sm border border-purple-500/30 rounded-full px-4 py-2 text-sm">
                <Sparkles className="h-4 w-4 text-purple-400" />
                <span className="text-purple-300">Available for Full-time Opportunities</span>
              </div>

              {/* Main Heading with Enhanced Typography */}
              <div className="space-y-4">
                <h1 className="text-6xl lg:text-7xl font-black leading-tight tracking-tight">
                  Hi, I'm{' '}
                  <span className="relative">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-purple-600 animate-pulse">
                      Srajan
                    </span>
                    <div className="absolute -inset-1 bg-gradient-to-r from-purple-400 to-pink-600 rounded-lg opacity-20 blur"></div>
                  </span>
                </h1>
                <h2 className="text-2xl lg:text-3xl font-semibold text-gray-200 leading-relaxed">
                  Aspiring Full-Stack Developer
                  <span className="block text-xl lg:text-2xl text-purple-300 mt-2">
                    & AI Enthusiast
                  </span>
                </h2>
              </div>

              {/* Enhanced Description */}
              <p className="text-lg lg:text-xl text-gray-300 leading-relaxed max-w-2xl">
                I'm a <span className="text-purple-400 font-semibold">3rd-year Computer Science student</span> at CGC Landran. 
                I build scalable web applications and compete in hackathons, with expertise in full-stack development and 
                <span className="text-pink-400 font-semibold"> modern web technologies</span>.
              </p>

              {/* Enhanced Stats */}
              <div className="flex flex-wrap gap-6 py-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-400">2+</div>
                  <div className="text-sm text-gray-400">Years Coding</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-pink-400">5+</div>
                  <div className="text-sm text-gray-400">Projects Built</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-400">8+</div>
                  <div className="text-sm text-gray-400">Tech Skills</div>
                </div>
              </div>

              {/* Enhanced Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button className="group bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105 text-lg px-8 py-3 shadow-lg shadow-purple-500/25">
                  <span>View My Work</span>
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button variant="outline" className="group border-2 border-purple-500 text-purple-400 hover:bg-purple-500 hover:text-white transition-all duration-300 text-lg px-8 py-3">
                  <Download className="mr-2 h-5 w-5 group-hover:animate-bounce" />
                  <span>Download CV</span>
                </Button>
              </div>

              {/* Social Links */}
              <div className="flex gap-4 pt-4">
                <a 
                  href="https://github.com/srajan2026" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group p-3 bg-slate-800/50 hover:bg-purple-500/20 border border-purple-500/30 rounded-full transition-all duration-300 hover:scale-110"
                >
                  <Github className="h-6 w-6 text-purple-400 group-hover:text-white transition-colors" />
                </a>
                <a 
                  href="https://www.linkedin.com/in/srajanguptaa/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group p-3 bg-slate-800/50 hover:bg-blue-500/20 border border-blue-500/30 rounded-full transition-all duration-300 hover:scale-110"
                >
                  <Linkedin className="h-6 w-6 text-blue-400 group-hover:text-white transition-colors" />
                </a>
                <a 
                  href="mailto:srajan2026@gmail.com"
                  className="group p-3 bg-slate-800/50 hover:bg-pink-500/20 border border-pink-500/30 rounded-full transition-all duration-300 hover:scale-110"
                >
                  <Mail className="h-6 w-6 text-pink-400 group-hover:text-white transition-colors" />
                </a>
              </div>
            </div>

            {/* Enhanced Profile Section with Your Image */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative group">
                {/* Outer Glow Ring */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-500/30 to-pink-500/30 blur-xl group-hover:blur-2xl transition-all duration-500 animate-pulse"></div>
                
                {/* Main Profile Container */}
                <div className="relative w-96 h-96 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-sm border border-purple-500/30 flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                  {/* Profile Image */}
                  <div className="w-80 h-80 rounded-full overflow-hidden shadow-2xl group-hover:shadow-purple-500/50 transition-all duration-500 border-4 border-gradient-to-br from-purple-400 to-pink-400 relative">
                    <img 
                      src="https://i.postimg.cc/LsK9xPYG/portfolio-image-2.jpg" 
                      alt="Srajan Gupta" 
                      className="w-full h-full object-cover"
                    />
                    {/* Dark overlay for theme compatibility */}
                    <div className="absolute inset-0 bg-gradient-to-br from-slate-900/40 via-purple-900/30 to-slate-900/40 mix-blend-multiply"></div>
                  </div>
                  
                  {/* Floating Elements */}
                  <div className="absolute top-8 right-8 p-2 bg-purple-500/20 backdrop-blur-sm border border-purple-400/50 rounded-lg animate-bounce delay-300">
                    <Code2 className="h-6 w-6 text-purple-300" />
                  </div>
                  <div className="absolute bottom-12 left-8 p-2 bg-pink-500/20 backdrop-blur-sm border border-pink-400/50 rounded-lg animate-bounce delay-700">
                    <Brain className="h-6 w-6 text-pink-300" />
                  </div>
                  <div className="absolute top-20 left-4 p-2 bg-blue-500/20 backdrop-blur-sm border border-blue-400/50 rounded-lg animate-bounce delay-1000">
                    <Database className="h-6 w-6 text-blue-300" />
                  </div>
                </div>
                
                {/* Rotating Ring */}
                <div className="absolute inset-4 rounded-full border-2 border-gradient-to-r from-purple-500/0 via-purple-500/50 to-purple-500/0 animate-spin" style={{ animationDuration: '8s' }}></div>
              </div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <ChevronDown className="h-8 w-8 text-purple-400" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 px-6 bg-slate-800/50">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
            About Me
          </h2>
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <p className="text-lg text-gray-300 leading-relaxed">
                I'm currently entering my 7th semester, honing my data structures & algorithms skills and preparing for major tech competitions like SIH. I interned at Bharat Intern for two months and am eager to contribute to a leading tech team.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                My passion lies in creating innovative solutions that bridge the gap between complex backend systems and intuitive user experiences. I'm particularly interested in AI applications and their potential to revolutionize web development.
              </p>
            </div>
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-purple-400">Education Timeline</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-4 p-4 bg-slate-700/50 rounded-lg">
                  <Calendar className="h-6 w-6 text-purple-400" />
                  <div>
                    <div className="font-semibold">2021 - Present</div>
                    <div className="text-gray-400">B.Tech in Computer Science & Engineering</div>
                    <div className="text-sm text-gray-500">CGC Landran (7th semester from July 2025)</div>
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
      </section>

      {/* Skills Section */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
            Skills & Services
          </h2>
          
          {/* Skills Grid */}
          <div className="mb-16">
            <h3 className="text-2xl font-semibold text-center mb-8 text-purple-400">Technical Skills</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {skills.map((skill) => (
                <Card key={skill.name} className="bg-slate-800/50 border-purple-500/20 hover:border-purple-500/50 transition-all duration-300 hover:scale-105">
                  <CardContent className="p-6 text-center">
                    <skill.icon className="h-8 w-8 mx-auto mb-3 text-purple-400" />
                    <div className="font-semibold text-white">{skill.name}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-2xl font-semibold text-center mb-8 text-purple-400">Services</h3>
            <div className="grid md:grid-cols-2 gap-8">
              {services.map((service) => (
                <Card key={service.title} className="bg-slate-800/50 border-purple-500/20 hover:border-purple-500/50 transition-all duration-300 hover:scale-105">
                  <CardContent className="p-8">
                    <service.icon className="h-12 w-12 mb-4 text-purple-400" />
                    <h4 className="text-xl font-semibold mb-3 text-white">{service.title}</h4>
                    <p className="text-gray-400">{service.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-16 px-6 bg-slate-800/50">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
            Recent Projects
          </h2>
          <div className="grid lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card key={project.title} className="bg-slate-700/50 border-purple-500/20 hover:border-purple-500/50 transition-all duration-300 hover:scale-105 overflow-hidden">
                <div className="h-48 bg-gradient-to-br from-purple-600/20 to-pink-600/20 flex items-center justify-center">
                  <Code2 className="h-16 w-16 text-purple-400" />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-3 text-white">{project.title}</h3>
                  <p className="text-gray-400 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.techStack.map((tech) => (
                      <Badge key={tech} variant="secondary" className="bg-purple-500/20 text-purple-300">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    <Button size="sm" className="bg-purple-500 hover:bg-purple-600">
                      <Github className="h-4 w-4 mr-2" />
                      Code
                    </Button>
                    <Button size="sm" variant="outline" className="border-purple-500 text-purple-400 hover:bg-purple-500 hover:text-white">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Live Demo
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
            Experience & Achievements
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-slate-800/50 border-purple-500/20">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  <MapPin className="h-6 w-6 text-purple-400 mr-3" />
                  <h3 className="text-xl font-semibold text-white">Bharat Intern</h3>
                </div>
                <div className="text-purple-400 mb-3">Full-Stack Web Development Intern</div>
                <div className="text-gray-400 mb-4">2-month internship</div>
                <ul className="text-gray-300 space-y-2">
                  <li>• Developed responsive web applications using modern frameworks</li>
                  <li>• Collaborated with senior developers on client projects</li>
                  <li>• Gained hands-on experience with database design and API development</li>
                </ul>
              </CardContent>
            </Card>
            
            <Card className="bg-slate-800/50 border-purple-500/20">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  <Award className="h-6 w-6 text-purple-400 mr-3" />
                  <h3 className="text-xl font-semibold text-white">Smart India Hackathon</h3>
                </div>
                <div className="text-purple-400 mb-3">Participant</div>
                <div className="text-gray-400 mb-4">National Level Competition</div>
                <ul className="text-gray-300 space-y-2">
                  <li>• Competed in India's largest innovation challenge</li>
                  <li>• Developed innovative solutions for real-world problems</li>
                  <li>• Collaborated with cross-functional teams under time constraints</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-6 bg-slate-800/50">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
            Get In Touch
          </h2>
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold mb-4 text-white">Let's Connect</h3>
                <p className="text-gray-400 mb-6">
                  I'm always excited to discuss new opportunities, collaborate on projects, or just chat about technology and innovation.
                </p>
              </div>
              
              <div className="space-y-4">
                <a 
                  href="mailto:srajan2026@gmail.com" 
                  className="flex items-center space-x-4 p-4 bg-slate-700/50 rounded-lg hover:bg-slate-700 transition-colors"
                >
                  <Mail className="h-6 w-6 text-purple-400" />
                  <span className="text-white">srajan2026@gmail.com</span>
                </a>
                
                <a 
                  href="https://www.linkedin.com/in/srajanguptaa/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center space-x-4 p-4 bg-slate-700/50 rounded-lg hover:bg-slate-700 transition-colors"
                >
                  <Linkedin className="h-6 w-6 text-purple-400" />
                  <span className="text-white">LinkedIn Profile</span>
                </a>
                
                <a 
                  href="https://github.com/srajan2026" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center space-x-4 p-4 bg-slate-700/50 rounded-lg hover:bg-slate-700 transition-colors"
                >
                  <Github className="h-6 w-6 text-purple-400" />
                  <span className="text-white">GitHub Profile</span>
                </a>
              </div>
            </div>
            
            <Card className="bg-slate-700/50 border-purple-500/20">
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold mb-6 text-white">Send a Message</h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Input
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="bg-slate-600/50 border-purple-500/30 text-white placeholder:text-gray-400"
                    />
                  </div>
                  <div>
                    <Input
                      type="email"
                      placeholder="Your Email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="bg-slate-600/50 border-purple-500/30 text-white placeholder:text-gray-400"
                    />
                  </div>
                  <div>
                    <Textarea
                      placeholder="Your Message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      className="bg-slate-600/50 border-purple-500/30 text-white placeholder:text-gray-400"
                    />
                  </div>
                  <Button 
                    type="submit" 
                    className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                  >
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-purple-500/20">
        <div className="container mx-auto text-center">
          <p className="text-gray-400">
            © 2024 Srajan Gupta. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
