import { useState } from "react";
import {
  ExternalLink,
  Github,
  Code,
  Globe,
  Smartphone,
  Zap,
  ArrowLeft,
  Star,
  Eye,
} from "lucide-react";
import { Link } from "react-router-dom";

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", name: "All Projects" },
    { id: "web", name: "Web Apps" },
    { id: "mobile", name: "Mobile Apps" },
    { id: "ui", name: "UI/UX" },
  ];

  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description:
        "A modern e-commerce platform built with React, Node.js, and Stripe integration. Features include user authentication, product management, and secure payment processing.",
      image:
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&h=300&fit=crop",
      category: "web",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true,
    },
    {
      id: 2,
      title: "Task Management App",
      description:
        "A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.",
      image:
        "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=500&h=300&fit=crop",
      category: "web",
      technologies: ["React", "TypeScript", "Firebase", "Tailwind CSS"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true,
    },
    {
      id: 3,
      title: "Fitness Tracking App",
      description:
        "A mobile-first fitness tracking application with workout planning, progress tracking, and social features.",
      image:
        "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=300&fit=crop",
      category: "mobile",
      technologies: ["React Native", "Expo", "Redux", "Firebase"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false,
    },
    {
      id: 4,
      title: "Portfolio Website",
      description:
        "A modern, responsive portfolio website showcasing creative work with smooth animations and interactive elements.",
      image:
        "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=500&h=300&fit=crop",
      category: "ui",
      technologies: ["React", "Framer Motion", "Tailwind CSS", "GSAP"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false,
    },
    {
      id: 5,
      title: "Weather Dashboard",
      description:
        "A beautiful weather dashboard with real-time data, interactive maps, and detailed weather forecasts.",
      image:
        "https://images.unsplash.com/photo-1592210454359-9043f067919b?w=500&h=300&fit=crop",
      category: "web",
      technologies: ["React", "OpenWeather API", "Chart.js", "CSS Grid"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false,
    },
    {
      id: 6,
      title: "Social Media Dashboard",
      description:
        "A comprehensive social media management dashboard with analytics, scheduling, and content management.",
      image:
        "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=500&h=300&fit=crop",
      category: "web",
      technologies: ["React", "Node.js", "PostgreSQL", "Chart.js"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false,
    },
  ];

  const filteredProjects =
    selectedCategory === "all"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <div className="pt-16">
      {/* Header */}
      <section className="vibrant-gradient text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center mb-8" data-aos="fade-up">
            <Link
              to="/"
              className="flex items-center text-white/90 hover:text-white transition-all duration-300 hover:scale-105"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Home
            </Link>
          </div>
          <div className="text-center" data-aos="fade-up" data-aos-delay="200">
            <h1
              className="text-5xl md:text-6xl font-bold mb-6"
              data-aos="slide-right"
              data-aos-delay="400"
            >
              My Projects
            </h1>
            <p
              className="text-xl text-white/95 max-w-2xl mx-auto"
              data-aos="slide-left"
              data-aos-delay="600"
            >
              Explore my latest work and creative solutions for modern web
              applications
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-16 sunset-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="flex flex-wrap justify-center gap-4"
            data-aos="fade-up"
          >
            {categories.map((category, index) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:scale-105 ${
                  selectedCategory === category.id
                    ? "vibrant-gradient text-white shadow-xl"
                    : "bg-white text-gray-700 hover:bg-gray-100 shadow-lg"
                }`}
                data-aos="zoom-in"
                data-aos-delay={index * 100}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <div
                key={project.id}
                className="bg-white rounded-2xl shadow-xl overflow-hidden card-hover"
                data-aos="zoom-in"
                data-aos-delay={index * 100}
              >
                {/* Project Image */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                  {project.featured && (
                    <div className="absolute top-4 left-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                      ⭐ Featured
                    </div>
                  )}
                </div>

                {/* Project Content */}
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mb-6 line-clamp-3 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-3 mb-8">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-4 py-2 bg-primary-100 text-primary-700 text-sm font-medium rounded-full shadow-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4">
                    <a
                      href={project.liveUrl}
                      className="flex-1 flex items-center justify-center px-6 py-3 vibrant-gradient text-white rounded-xl hover:shadow-lg transition-all duration-300 font-semibold"
                    >
                      <Eye className="h-5 w-5 mr-2" />
                      Live Demo
                    </a>
                    <a
                      href={project.githubUrl}
                      className="flex items-center justify-center px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 hover:border-primary-300 transition-all duration-300"
                    >
                      <Github className="h-5 w-5" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <Code className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                No projects found
              </h3>
              <p className="text-gray-500">
                Try selecting a different category to see more projects.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 forest-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { value: `${projects.length}+`, label: "Projects Completed" },
              { value: "100%", label: "Client Satisfaction" },
              { value: "24/7", label: "Support Available" },
            ].map((stat, index) => (
              <div
                key={stat.label}
                className="text-white"
                data-aos="fade-up"
                data-aos-delay={index * 200}
              >
                <div className="text-5xl font-bold mb-3">{stat.value}</div>
                <div className="text-white/90 text-lg font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 ocean-gradient text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div data-aos="fade-up">
            <h2
              className="text-4xl md:text-5xl font-bold mb-6"
              data-aos="slide-right"
              data-aos-delay="200"
            >
              Ready to Start Your Project?
            </h2>
            <p
              className="text-xl text-white/95 mb-8"
              data-aos="slide-left"
              data-aos-delay="400"
            >
              Let's work together to bring your ideas to life with cutting-edge
              technology and creative design.
            </p>
            <div
              className="flex flex-col sm:flex-row gap-6 justify-center"
              data-aos="zoom-in"
              data-aos-delay="600"
            >
              <a
                href="mailto:hello@example.com"
                className="inline-flex items-center px-10 py-4 bg-white text-primary-600 font-semibold rounded-xl hover:bg-gray-100 transition-all duration-300 pulse-glow shadow-lg"
              >
                Start a Project
              </a>
              <Link
                to="/"
                className="inline-flex items-center px-10 py-4 border-2 border-white text-white font-semibold rounded-xl hover:bg-white hover:text-primary-600 transition-all duration-300"
              >
                View More Work
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;
