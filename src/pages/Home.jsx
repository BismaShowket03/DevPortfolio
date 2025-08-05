import { Link } from "react-router-dom";
import {
  Code,
  Globe,
  Smartphone,
  Zap,
  Github,
  Linkedin,
  Mail,
  ArrowRight,
  Star,
  Users,
  Award,
  MessageSquare,
} from "lucide-react";
import MultiStepForm from "../components/MultiStepForm";

const Home = () => {
  const skills = [
    {
      name: "React",
      icon: Code,
      color: "text-blue-500",
      gradient: "vibrant-gradient",
      description: "Modern UI development with hooks and context",
    },
    {
      name: "JavaScript",
      icon: Code,
      color: "text-yellow-500",
      gradient: "ocean-gradient",
      description: "ES6+ features and modern syntax",
    },
    {
      name: "TypeScript",
      icon: Code,
      color: "text-blue-600",
      gradient: "forest-gradient",
      description: "Type-safe development experience",
    },
    {
      name: "Tailwind CSS",
      icon: Globe,
      color: "text-cyan-500",
      gradient: "success-gradient",
      description: "Utility-first CSS framework",
    },
    {
      name: "Next.js",
      icon: Globe,
      color: "text-gray-800",
      gradient: "accent-gradient",
      description: "Full-stack React framework",
    },
    {
      name: "Responsive Design",
      icon: Smartphone,
      color: "text-green-500",
      gradient: "warning-gradient",
      description: "Mobile-first approach",
    },
    {
      name: "Node.js",
      icon: Code,
      color: "text-green-600",
      gradient: "primary-gradient",
      description: "Server-side JavaScript",
    },
    {
      name: "Git",
      icon: Code,
      color: "text-orange-500",
      gradient: "secondary-gradient",
      description: "Version control & collaboration",
    },
  ];

  const stats = [
    { label: "Projects Completed", value: "50+", icon: Code },
    { label: "Happy Clients", value: "25+", icon: Users },
    { label: "Years Experience", value: "3+", icon: Award },
    { label: "GitHub Stars", value: "100+", icon: Star },
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center vibrant-gradient overflow-hidden">
        <div className="absolute inset-0 bg-black/5"></div>

        {/* Animated background elements */}
        <div
          className="absolute top-20 left-10 floating"
          data-aos="fade-down"
          data-aos-delay="200"
        >
          <Code className="h-16 w-16 text-white/50" />
        </div>
        <div
          className="absolute top-40 right-20 floating-delay-1"
          data-aos="fade-down"
          data-aos-delay="400"
        >
          <Globe className="h-12 w-12 text-white/40" />
        </div>
        <div
          className="absolute bottom-32 left-20 floating-delay-2"
          data-aos="fade-up"
          data-aos-delay="600"
        >
          <Smartphone className="h-14 w-14 text-white/35" />
        </div>
        <div
          className="absolute bottom-20 right-10 floating"
          data-aos="fade-up"
          data-aos-delay="800"
        >
          <Zap className="h-10 w-10 text-white/55" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div data-aos="fade-up" data-aos-delay="300">
            <h1
              className="text-5xl md:text-7xl font-bold text-white mb-6"
              data-aos="slide-right"
              data-aos-delay="500"
            >
              Frontend Developer
            </h1>
            <p
              className="text-xl md:text-2xl text-white/95 mb-8 max-w-3xl mx-auto"
              data-aos="slide-left"
              data-aos-delay="700"
            >
              Crafting beautiful, responsive, and user-friendly web experiences
              with modern technologies
            </p>
            <div
              className="flex flex-col sm:flex-row gap-6 justify-center"
              data-aos="zoom-in"
              data-aos-delay="900"
            >
              <Link
                to="/projects"
                className="inline-flex items-center px-8 py-4 bg-white text-primary-600 font-semibold rounded-xl hover:bg-gray-100 transition-all duration-300 pulse-glow"
              >
                View Projects
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <a
                href="#contact"
                className="inline-flex items-center px-8 py-4 border-2 border-white text-white font-semibold rounded-xl hover:bg-white hover:text-primary-600 transition-all duration-300"
              >
                Get In Touch
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 sunset-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2
              className="text-4xl md:text-5xl font-bold text-white mb-4"
              data-aos="slide-right"
              data-aos-delay="200"
            >
              Skills & Technologies
            </h2>
            <p
              className="text-xl text-white/90 max-w-2xl mx-auto"
              data-aos="slide-left"
              data-aos-delay="400"
            >
              I specialize in modern frontend technologies and best practices
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <div
                key={skill.name}
                className="skill-card rounded-2xl p-6 text-center group bg-white/95 backdrop-blur-sm"
                data-aos="zoom-in"
                data-aos-delay={index * 100}
              >
                <div
                  className={`w-20 h-20 mx-auto mb-4 ${skill.gradient} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                >
                  <skill.icon className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {skill.name}
                </h3>
                <p className="text-gray-600 text-sm">{skill.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 forest-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="text-center"
                data-aos="fade-up"
                data-aos-delay={index * 200}
              >
                <div className="w-20 h-20 mx-auto mb-4 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <stat.icon className="h-10 w-10 text-white" />
                </div>
                <div className="text-4xl font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-white/90">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 ocean-gradient">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div data-aos="fade-up">
            <h2
              className="text-4xl md:text-5xl font-bold text-white mb-6"
              data-aos="slide-right"
              data-aos-delay="200"
            >
              Ready to Build Something Amazing?
            </h2>
            <p
              className="text-xl text-white/95 mb-8"
              data-aos="slide-left"
              data-aos-delay="400"
            >
              Let's collaborate on your next project and create something
              extraordinary together.
            </p>
            <div
              className="flex flex-col sm:flex-row gap-6 justify-center"
              data-aos="zoom-in"
              data-aos-delay="600"
            >
              <Link
                to="/projects"
                className="inline-flex items-center px-10 py-4 bg-white text-primary-600 font-semibold rounded-xl hover:bg-gray-100 transition-all duration-300 pulse-glow shadow-lg"
              >
                View My Work
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <a
                href="mailto:hello@example.com"
                className="inline-flex items-center px-10 py-4 border-2 border-white text-white font-semibold rounded-xl hover:bg-white hover:text-primary-600 transition-all duration-300"
              >
                <Mail className="mr-2 h-5 w-5" />
                Get In Touch
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 light-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
              data-aos="slide-right"
              data-aos-delay="200"
            >
              Let's Start Your Project
            </h2>
            <p
              className="text-xl text-gray-600 max-w-2xl mx-auto"
              data-aos="slide-left"
              data-aos-delay="400"
            >
              Fill out the form below and I'll get back to you within 24 hours
            </p>
          </div>

          <div
            className="bg-white rounded-3xl shadow-2xl p-8 md:p-12"
            data-aos="zoom-in"
            data-aos-delay="600"
          >
            <MultiStepForm />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="dark-gradient text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center fade-in-up">
            <div className="flex items-center space-x-3 mb-6 md:mb-0">
              <div className="p-2 bg-gradient-to-r from-primary-400 to-primary-600 rounded-xl">
                <Code className="h-8 w-8 text-white" />
              </div>
              <span className="text-2xl font-bold">DevPortfolio</span>
            </div>
            <div className="flex space-x-8">
              <a
                href="#"
                className="hover:text-primary-400 transition-all duration-300 hover:scale-110"
              >
                <Github className="h-7 w-7" />
              </a>
              <a
                href="#"
                className="hover:text-primary-400 transition-all duration-300 hover:scale-110"
              >
                <Linkedin className="h-7 w-7" />
              </a>
              <a
                href="#"
                className="hover:text-primary-400 transition-all duration-300 hover:scale-110"
              >
                <Mail className="h-7 w-7" />
              </a>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-gray-700 text-center text-gray-400">
            <p className="text-lg">
              &copy; 2024 Frontend Developer Portfolio. Built with React &
              Tailwind CSS.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
