import React, { useState, useEffect } from 'react';
import './App.css';
import { Moon, Sun, Github, Linkedin, Mail, ExternalLink, MapPin, GraduationCap, Code, Server, Database, Cloud, Brain, Shield } from 'lucide-react';
import { Button } from './components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from './components/ui/card';
import { Badge } from './components/ui/badge';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const projects = [
    {
      name: 'Cloud Computing Visualization',
      description: 'Full-stack application for cloud computing data visualization with interactive dashboards and real-time analytics.',
      tech: ['JavaScript', 'React', 'Node.js', 'Cloud'],
      github: 'https://github.com/mrizkips/cc-visualization-fe',
      icon: Cloud
    },
    {
      name: 'SIKPS - Information System',
      description: 'Comprehensive information system for academic management built with modern PHP architecture.',
      tech: ['PHP', 'MySQL', 'Laravel', 'Bootstrap'],
      github: 'https://github.com/mrizkips/sikps',
      icon: Server
    },
    {
      name: 'AWS Notes Backend',
      description: 'Scalable serverless backend for notes application deployed on AWS infrastructure.',
      tech: ['JavaScript', 'AWS Lambda', 'DynamoDB', 'API Gateway'],
      github: 'https://github.com/mrizkips/notes-app-backend-aws',
      icon: Database
    },
    {
      name: 'Firebase Tutorial App',
      description: 'Android application demonstrating Firebase integration for authentication and real-time database.',
      tech: ['Kotlin', 'Firebase', 'Android', 'MVVM'],
      github: 'https://github.com/mrizkips/firebase-tutorial',
      icon: Code
    },
    {
      name: 'HAEPE ML Recommendation',
      description: 'Machine learning recommendation system using collaborative filtering and content-based algorithms.',
      tech: ['Python', 'TensorFlow', 'Pandas', 'NumPy'],
      github: 'https://github.com/mrizkips/haepe-recomendation',
      icon: Brain
    },
    {
      name: 'Computer Vision Project',
      description: 'OpenCV-based computer vision application for image processing and object detection.',
      tech: ['Python', 'OpenCV', 'NumPy', 'Machine Learning'],
      github: 'https://github.com/mrizkips/uas_opencv',
      icon: Shield
    }
  ];

  const skills = [
    'Python', 'JavaScript', 'PHP', 'Kotlin',
    'React', 'Node.js', 'Laravel', 'FastAPI',
    'TensorFlow', 'PyTorch', 'OpenCV',
    'AWS', 'Google Cloud', 'Docker', 'Kubernetes',
    'MongoDB', 'PostgreSQL', 'MySQL',
    'Git', 'CI/CD', 'Microservices'
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-[#0A192F] transition-colors duration-300">
      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/80 dark:bg-[#0A192F]/80 backdrop-blur-md shadow-sm' : 'bg-transparent'
      }`}>
        <nav className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="logo-container">
            <div className="logo-text text-2xl font-bold text-[#0A192F] dark:text-white transition-transform hover:scale-105">
              RP
            </div>
          </div>
          
          <div className="flex items-center gap-8">
            <button onClick={() => scrollToSection('home')} className="nav-link text-[#0A192F] dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              Home
            </button>
            <button onClick={() => scrollToSection('about')} className="nav-link text-[#0A192F] dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              About
            </button>
            <button onClick={() => scrollToSection('projects')} className="nav-link text-[#0A192F] dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              Projects
            </button>
            <button onClick={() => scrollToSection('contact')} className="nav-link text-[#0A192F] dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              Contact
            </button>
            
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun className="w-5 h-5 text-gray-300" /> : <Moon className="w-5 h-5 text-[#0A192F]" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="max-w-4xl text-center space-y-8 hero-content">
          <h1 className="text-6xl md:text-7xl font-light text-[#0A192F] dark:text-white leading-tight">
            Building intelligent and<br />secure systems through<br />clean code.
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 font-light max-w-2xl mx-auto">
            Software Developer · AI Researcher · Cybersecurity Enthusiast
          </p>
          <div className="flex gap-4 justify-center pt-8">
            <Button
              onClick={() => scrollToSection('projects')}
              size="lg"
              className="bg-[#0A192F] dark:bg-white text-white dark:text-[#0A192F] hover:bg-blue-900 dark:hover:bg-gray-100 transition-all hover:scale-105"
            >
              View My Projects
            </Button>
            <Button
              onClick={() => scrollToSection('contact')}
              size="lg"
              variant="outline"
              className="border-[#0A192F] dark:border-white text-[#0A192F] dark:text-white hover:bg-[#0A192F] hover:text-white dark:hover:bg-white dark:hover:text-[#0A192F] transition-all hover:scale-105"
            >
              Contact Me
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6 bg-[#F5F5F5] dark:bg-[#112240]">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-5xl font-light text-[#0A192F] dark:text-white mb-16 text-center">About Me</h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="relative group">
                <div className="absolute inset-0 bg-blue-600 rounded-lg transform translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform"></div>
                <img
                  src="https://avatars.githubusercontent.com/u/23288645?v=4"
                  alt="Rizki Pratama"
                  className="relative rounded-lg w-full shadow-lg"
                />
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                <GraduationCap className="w-5 h-5" />
                <span>STMIK Bandung</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                <MapPin className="w-5 h-5" />
                <span>Bandung, Indonesia</span>
              </div>
              
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                I am a passionate software developer and AI researcher with a strong foundation in building intelligent, secure, and scalable systems. As a Bangkit Academy 2022 graduate and Associate Cloud Engineer, I combine technical expertise with a curiosity-driven approach to problem-solving.
              </p>
              
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                My experience spans full-stack development, machine learning research, and cloud infrastructure. I specialize in creating clean, maintainable code that powers modern applications—from serverless architectures on AWS to computer vision systems using OpenCV and TensorFlow.
              </p>
              
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                I believe in continuous learning and collaboration. Whether it's developing AI-powered recommendation systems or securing information systems, I approach every project with professionalism, attention to detail, and a commitment to excellence.
              </p>

              <div className="pt-6">
                <h3 className="text-xl font-semibold text-[#0A192F] dark:text-white mb-4">Technical Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill, index) => (
                    <Badge key={index} variant="secondary" className="bg-white dark:bg-[#0A192F] text-[#0A192F] dark:text-white border border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-light text-[#0A192F] dark:text-white mb-8 text-center">Featured Projects</h2>
          <p className="text-center text-gray-600 dark:text-gray-400 mb-16 max-w-2xl mx-auto">
            A selection of projects showcasing my expertise in software development, AI/ML, and cloud technologies.
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => {
              const IconComponent = project.icon;
              return (
                <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-white dark:bg-[#112240] border-gray-200 dark:border-gray-800">
                  <CardHeader>
                    <div className="flex justify-between items-start mb-4">
                      <div className="p-3 bg-[#F5F5F5] dark:bg-[#0A192F] rounded-lg group-hover:bg-blue-100 dark:group-hover:bg-blue-900 transition-colors">
                        <IconComponent className="w-6 h-6 text-[#0A192F] dark:text-white" />
                      </div>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                      >
                        <Github className="w-5 h-5" />
                      </a>
                    </div>
                    <CardTitle className="text-xl text-[#0A192F] dark:text-white">{project.name}</CardTitle>
                    <CardDescription className="text-gray-600 dark:text-gray-400 leading-relaxed">
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, techIndex) => (
                        <span key={techIndex} className="text-xs text-blue-600 dark:text-blue-400 font-mono">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
          
          <div className="text-center mt-16">
            <a
              href="https://github.com/mrizkips?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline" size="lg" className="border-[#0A192F] dark:border-white text-[#0A192F] dark:text-white hover:bg-[#0A192F] hover:text-white dark:hover:bg-white dark:hover:text-[#0A192F] transition-all group">
                View All Projects
                <ExternalLink className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 bg-[#F5F5F5] dark:bg-[#112240]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-light text-[#0A192F] dark:text-white mb-8">Get In Touch</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-16 max-w-2xl mx-auto leading-relaxed">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. Feel free to reach out through any of the channels below.
          </p>
          
          <div className="flex justify-center gap-6 mb-12">
            <a
              href="https://github.com/mrizkips"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 bg-white dark:bg-[#0A192F] rounded-full hover:shadow-lg transition-all hover:-translate-y-1 group"
            >
              <Github className="w-6 h-6 text-[#0A192F] dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" />
            </a>
            <a
              href="https://www.linkedin.com/in/mrizkips/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 bg-white dark:bg-[#0A192F] rounded-full hover:shadow-lg transition-all hover:-translate-y-1 group"
            >
              <Linkedin className="w-6 h-6 text-[#0A192F] dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" />
            </a>
            <a
              href="mailto:mrizkips@gmail.com"
              className="p-4 bg-white dark:bg-[#0A192F] rounded-full hover:shadow-lg transition-all hover:-translate-y-1 group"
            >
              <Mail className="w-6 h-6 text-[#0A192F] dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" />
            </a>
          </div>
          
          <a href="mailto:mrizkips@gmail.com">
            <Button size="lg" className="bg-[#0A192F] dark:bg-white text-white dark:text-[#0A192F] hover:bg-blue-900 dark:hover:bg-gray-100 transition-all hover:scale-105">
              Send Me an Email
            </Button>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-6xl mx-auto text-center text-gray-600 dark:text-gray-400 text-sm">
          © 2025 Rizki Pratama — Crafted with AI.
        </div>
      </footer>
    </div>
  );
}

export default App;