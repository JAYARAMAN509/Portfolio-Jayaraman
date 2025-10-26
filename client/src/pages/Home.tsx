import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  Code, 
  Briefcase, 
  GraduationCap, 
  Award, 
  Mail, 
  MapPin, 
  Phone, 
  Globe,
  Calendar,
  Github,
  Linkedin,
  ChevronDown
} from 'lucide-react';
import { ParticleBackground } from '@/components/ParticleBackground';
import { TypingAnimation } from '@/components/TypingAnimation';
import { SkillCard } from '@/components/SkillCard';
import { ExperienceTimeline } from '@/components/ExperienceTimeline';
import { EducationCard } from '@/components/EducationCard';
import { CertificateGallery } from '@/components/CertificateGallery';
import { ContactForm } from '@/components/ContactForm';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export default function Home() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'experience', 'education', 'certificates', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const navItems = [
    { id: 'home', label: 'Home', icon: User },
    { id: 'about', label: 'About', icon: User },
    { id: 'skills', label: 'Skills', icon: Code },
    { id: 'experience', label: 'Experience', icon: Briefcase },
    { id: 'education', label: 'Education', icon: GraduationCap },
    { id: 'certificates', label: 'Certificates', icon: Award },
    { id: 'contact', label: 'Contact', icon: Mail },
  ];

  const skills = [
    { name: 'HTML', percentage: 100, icon: 'H' },
    { name: 'CSS', percentage: 90, icon: 'C' },
    { name: 'Bootstrap', percentage: 75, icon: 'B' },
    { name: 'JavaScript', percentage: 75, icon: 'J' },
    { name: 'React JS', percentage: 75, icon: 'R' },
    { name: 'JAVA', percentage: 100, icon: 'JV' },
    { name: 'Spring Boot', percentage: 100, icon: 'S' },
    { name: 'MySQL', percentage: 90, icon: 'M' },
    { name: 'Server', percentage: 75, icon: 'SV' },
    { name: 'Website Analysis', percentage: 60, icon: 'W' },
  ];

  const experiences = [
    {
      title: 'Software Engineer',
      company: 'HCL Chennai',
      duration: 'Current',
      period: 'Feb 17, 2025 - Present',
      description: 'Currently working as a Software Engineer at HCL Chennai, contributing to enterprise-level software solutions and cloud-based applications.',
      current: true,
    },
    {
      title: 'Developer',
      company: 'HEPL | House of websites, Cuddalore',
      duration: '9 Months',
      period: 'May 20, 2024 - Jan 27, 2025',
      description: 'As a Developer at HEPL, my responsibilities include developing and maintaining APIs using Java and Spring Boot, creating user interfaces with React, and handling server deployment.',
      responsibilities: [
        'Developed and maintained APIs using Java and Spring Boot',
        'Created user interfaces with React',
        'Managed website analysis and deployment processes',
        'Contributed to AWS production setups and monitored server performance',
        'Collaborated on data management and analysis',
      ],
    },
    {
      title: 'Java Programmer',
      company: 'Rocket Finance Private Limited, Chennai',
      duration: '1.1 Years',
      period: 'May 15, 2023 - May 15, 2024',
      description: 'As a Java Programmer at Rocket Finance, I am responsible for developing and maintaining Java-based applications.',
      responsibilities: [
        'Working with Spring Boot framework',
        'API development and testing with Postman',
        'MySQL database management',
        'AWS production setup and deployment',
        'Cloud Log Watch monitoring',
        'Policy preparations and data management on Google Drive',
      ],
    },
  ];

  const education = [
    {
      degree: 'MCA - Master Of Computer Application',
      institution: 'SRM Institute of Science and Technology',
      period: '2023 - Present',
      location: 'SRM Nagar, Kattankulathur, Chengalpattu District, Tamil Nadu',
      percentage: '82.9%',
    },
    {
      degree: 'BCA - Bachelor Of Computer Application',
      institution: 'Jawahar Science College',
      period: '2019 - 2022',
      location: 'Neyveli T.S, TamilNadu',
      percentage: '77.9%',
    },
    {
      degree: 'Higher Secondary School',
      institution: 'St Paul Matriculation Higher Secondary School',
      period: '2018 - 2019',
      location: 'Kurinjipadi, Cuddalore dt, TamilNadu',
      percentage: '73.3%',
    },
    {
      degree: 'Secondary School Leaving Certificate',
      institution: 'St Paul Matriculation Higher Secondary School',
      period: '2016 - 2017',
      location: 'Kurinjipadi, Cuddalore dt, TamilNadu',
      percentage: '83.3%',
    },
  ];

  const certificates = [
    {
      title: 'Java Fullstack Developer',
      institution: 'Besant Technologies, Tambaram, Chennai',
      imageUrl: 'https://jayaraman.ravichainthrin.com/besant.jpg',
      description: 'Successfully Completed Fullstack Web Development Training Program',
    },
    {
      title: 'Java Fullstack Developer - Internship',
      institution: 'Inmakes Info Tech Private LTD, Kochi, Kerala',
      imageUrl: 'https://jayaraman.ravichainthrin.com/inmakes.jpg',
      description: 'Successfully Completed Java Fullstack Development INTERNSHIP - 4 Months Experience',
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Fixed Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-lg bg-background/80 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-2xl font-bold bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent"
            >
              JAYARAMAN
            </motion.h1>

            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item, index) => (
                <Button
                  key={item.id}
                  variant={activeSection === item.id ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => scrollToSection(item.id)}
                  className="gap-2"
                  data-testid={`button-nav-${item.id}`}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </Button>
              ))}
            </div>

            <div className="md:hidden">
              <Button variant="ghost" size="icon" data-testid="button-mobile-menu">
                <Code className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <ParticleBackground />
        
        <div className="absolute inset-0 bg-gradient-radial from-primary/10 via-transparent to-transparent" />
        
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <div className="w-32 h-32 md:w-48 md:h-48 mx-auto rounded-full bg-gradient-to-r from-primary to-purple-500 p-1 mb-8 animate-pulse-glow">
              <img
                src="https://jayaraman.ravichainthrin.com/assets/img/profile-img.jpg"
                alt="Jayaraman"
                className="w-full h-full rounded-full object-cover animate-float"
                data-testid="img-profile"
              />
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6"
            data-testid="text-hero-name"
          >
            JAYARAMAN
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-xl md:text-2xl lg:text-3xl mb-8 h-12 flex items-center justify-center"
            data-testid="text-hero-role"
          >
            <span className="text-muted-foreground mr-2">I'm a</span>
            <TypingAnimation
              texts={['Full Stack Developer', 'Creator', 'Software Engineer', 'Problem Solver']}
              className="text-primary font-semibold"
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-lg md:text-xl text-foreground/70 mb-12 max-w-3xl mx-auto"
            data-testid="text-hero-description"
          >
            Passionate and results-driven with 2+ years of experience in building scalable, 
            efficient solutions using modern technologies
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <Button 
              size="lg" 
              onClick={() => scrollToSection('contact')}
              className="gap-2"
              data-testid="button-contact-me"
            >
              <Mail className="w-5 h-5" />
              Contact Me
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => scrollToSection('experience')}
              className="backdrop-blur-md bg-white/5 gap-2"
              data-testid="button-view-work"
            >
              <Briefcase className="w-5 h-5" />
              View My Work
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
            data-testid="indicator-scroll-down"
          >
            <ChevronDown className="w-8 h-8 animate-bounce text-primary" />
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4" data-testid="heading-about">About Me</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-purple-500 mx-auto" data-testid="divider-about" />
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Card className="backdrop-blur-md bg-white/5 dark:bg-white/5 border-white/10 p-8" data-testid="card-about-bio">
                <p className="text-lg leading-relaxed text-foreground/80 mb-6" data-testid="text-about-intro">
                  Hi, I'm Jayaraman, a passionate and results-driven full-stack developer with a strong foundation 
                  in software development. I am highly self-motivated, reliable, and committed to delivering 
                  high-quality, scalable, and efficient solutions.
                </p>
                <p className="text-lg leading-relaxed text-foreground/80" data-testid="text-about-expertise">
                  My expertise spans front-end and back-end technologies, and I thrive on solving complex problems 
                  through clean and optimized code. I am continuously enhancing my technical skills and staying 
                  updated with the latest advancements in full-stack development to contribute effectively to 
                  innovative and impactful projects.
                </p>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <Card className="backdrop-blur-md bg-white/5 dark:bg-white/5 border-white/10 p-8" data-testid="card-about-info">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex items-start gap-3" data-testid="info-birthday">
                    <Calendar className="w-5 h-5 text-primary mt-1" />
                    <div>
                      <p className="text-sm text-muted-foreground">Birthday</p>
                      <p className="font-medium">17 Jan 2003</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3" data-testid="info-age">
                    <User className="w-5 h-5 text-primary mt-1" />
                    <div>
                      <p className="text-sm text-muted-foreground">Age</p>
                      <p className="font-medium">22</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3" data-testid="info-web">
                    <Globe className="w-5 h-5 text-primary mt-1" />
                    <div>
                      <p className="text-sm text-muted-foreground">Web</p>
                      <p className="font-medium text-primary">jayaraman.ravichainthrin.com</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3" data-testid="info-phone">
                    <Phone className="w-5 h-5 text-primary mt-1" />
                    <div>
                      <p className="text-sm text-muted-foreground">Phone</p>
                      <p className="font-medium">+91 96003 77859</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3" data-testid="info-city">
                    <MapPin className="w-5 h-5 text-primary mt-1" />
                    <div>
                      <p className="text-sm text-muted-foreground">City</p>
                      <p className="font-medium">Cuddalore dt, TamilNadu</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3" data-testid="info-degree">
                    <GraduationCap className="w-5 h-5 text-primary mt-1" />
                    <div>
                      <p className="text-sm text-muted-foreground">Degree</p>
                      <p className="font-medium">BCA, MCA</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 sm:col-span-2" data-testid="info-email">
                    <Mail className="w-5 h-5 text-primary mt-1" />
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <p className="font-medium text-primary">jayaramanravi2003@gmail.com</p>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-6 bg-muted/5 relative">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4" data-testid="heading-skills">Technical Skills</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-purple-500 mx-auto mb-4" data-testid="divider-skills" />
            <p className="text-muted-foreground text-lg" data-testid="text-skills-subtitle">My expertise across various technologies</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <SkillCard
                key={skill.name}
                name={skill.name}
                percentage={skill.percentage}
                icon={skill.icon}
                delay={index * 50}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4" data-testid="heading-experience">Work Experience</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-purple-500 mx-auto mb-4" data-testid="divider-experience" />
            <p className="text-muted-foreground text-lg" data-testid="text-experience-subtitle">2+ Years of Professional Experience</p>
          </motion.div>

          <ExperienceTimeline experiences={experiences} />
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-24 px-6 bg-muted/5 relative">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4" data-testid="heading-education">Education</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-purple-500 mx-auto mb-4" data-testid="divider-education" />
            <p className="text-muted-foreground text-lg" data-testid="text-education-subtitle">My academic journey</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {education.map((edu, index) => (
              <EducationCard key={index} {...edu} delay={index * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* Certificates Section */}
      <section id="certificates" className="py-24 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4" data-testid="heading-certificates">Certifications</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-purple-500 mx-auto mb-4" data-testid="divider-certificates" />
            <p className="text-muted-foreground text-lg" data-testid="text-certificates-subtitle">Professional training and certifications</p>
          </motion.div>

          <CertificateGallery certificates={certificates} />
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 bg-muted/5 relative">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4" data-testid="heading-contact">Get In Touch</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-purple-500 mx-auto mb-4" data-testid="divider-contact" />
            <p className="text-muted-foreground text-lg" data-testid="text-contact-subtitle">Let's discuss your next project</p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <Card className="backdrop-blur-md bg-white/5 dark:bg-white/5 border-white/10 p-6 hover-elevate" data-testid="card-contact-location">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Location</h3>
                    <p className="text-foreground/70" data-testid="text-location">27 Anna Nagar Kurinjipadi, Cuddalore dt, TamilNadu</p>
                  </div>
                </div>
              </Card>

              <Card className="backdrop-blur-md bg-white/5 dark:bg-white/5 border-white/10 p-6 hover-elevate" data-testid="card-contact-email">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Email</h3>
                    <p className="text-primary" data-testid="text-email">jayaramanravi2003@gmail.com</p>
                  </div>
                </div>
              </Card>

              <Card className="backdrop-blur-md bg-white/5 dark:bg-white/5 border-white/10 p-6 hover-elevate" data-testid="card-contact-phone">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Call</h3>
                    <p className="text-foreground/70" data-testid="text-phone">+91 96003 77859</p>
                  </div>
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <ContactForm />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-white/10" data-testid="footer">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-muted-foreground" data-testid="text-copyright">
            © {new Date().getFullYear()} Jayaraman. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground mt-2" data-testid="text-built-with">
            Built with React, Framer Motion, and passion
          </p>
        </div>
      </footer>
    </div>
  );
}
