"use client";

import {
  ChevronDown,
  Code,
  Database,
  ExternalLink,
  Github,
  Globe,
  Linkedin,
  Mail,
  Menu,
  Palette,
  Smartphone,
  Twitter,
  Zap,
} from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState("hero");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "200%"]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 },
    );

    document.querySelectorAll("section[id]").forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description:
        "フルスタックのECサイト。Next.js、TypeScript、Prismaを使用して構築。リアルタイム在庫管理とStripe決済を実装。",
      tags: ["Next.js", "TypeScript", "Prisma", "Stripe", "Tailwind"],
      github: "https://github.com/username/project1",
      demo: "https://project1-demo.com",
      category: "Full Stack",
    },
    {
      id: 2,
      title: "Real-time Chat App",
      description:
        "Socket.ioを使ったリアルタイムチャットアプリケーション。グループチャット、ファイル共有機能付き。",
      tags: ["React", "Node.js", "Socket.io", "MongoDB", "Redis"],
      github: "https://github.com/username/project2",
      demo: "https://project2-demo.com",
      category: "Real-time",
    },
    {
      id: 3,
      title: "AI Dashboard",
      description: "機械学習モデルの結果を可視化するダッシュボード。TensorFlow.jsとD3.jsを活用。",
      tags: ["Python", "FastAPI", "React", "D3.js", "TensorFlow"],
      github: "https://github.com/username/project3",
      demo: "https://project3-demo.com",
      category: "AI/ML",
    },
    {
      id: 4,
      title: "Mobile Banking App",
      description:
        "React Nativeで構築されたモバイルバンキングアプリ。生体認証とセキュアな取引機能。",
      tags: ["React Native", "TypeScript", "Firebase", "Expo"],
      github: "https://github.com/username/project4",
      demo: "https://project4-demo.com",
      category: "Mobile",
    },
    {
      id: 5,
      title: "Blockchain Voting System",
      description: "イーサリアムベースの透明で安全な投票システム。スマートコントラクトを活用。",
      tags: ["Solidity", "React", "Web3.js", "Ethereum", "IPFS"],
      github: "https://github.com/username/project5",
      demo: "https://project5-demo.com",
      category: "Blockchain",
    },
    {
      id: 6,
      title: "IoT Monitoring Platform",
      description: "IoTデバイスからのデータをリアルタイムで監視・分析するプラットフォーム。",
      tags: ["Vue.js", "Python", "MQTT", "InfluxDB", "Grafana"],
      github: "https://github.com/username/project6",
      demo: "https://project6-demo.com",
      category: "IoT",
    },
  ];

  const skills = [
    {
      name: "Frontend Development",
      icon: <Code className="w-6 h-6" />,
      technologies: ["React", "Next.js", "Vue.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
      level: 95,
    },
    {
      name: "Backend Development",
      icon: <Database className="w-6 h-6" />,
      technologies: ["Node.js", "Python", "PostgreSQL", "MongoDB", "GraphQL", "REST APIs"],
      level: 90,
    },
    {
      name: "UI/UX Design",
      icon: <Palette className="w-6 h-6" />,
      technologies: ["Figma", "Adobe XD", "Sketch", "Principle", "User Research"],
      level: 85,
    },
    {
      name: "Mobile Development",
      icon: <Smartphone className="w-6 h-6" />,
      technologies: ["React Native", "Flutter", "iOS", "Android", "Expo"],
      level: 80,
    },
    {
      name: "DevOps & Cloud",
      icon: <Globe className="w-6 h-6" />,
      technologies: ["AWS", "Docker", "Kubernetes", "CI/CD", "Terraform", "Vercel"],
      level: 75,
    },
    {
      name: "Emerging Tech",
      icon: <Zap className="w-6 h-6" />,
      technologies: ["AI/ML", "Blockchain", "WebAssembly", "WebGL", "Three.js"],
      level: 70,
    },
  ];

  const navItems = ["Home", "About", "Projects", "Skills", "Contact"];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-x-hidden">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-md border-b border-white/10"
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
            >
              Portfolio
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {navItems.map((item, index) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`hover:text-blue-400 transition-colors duration-300 relative group ${
                    activeSection === item.toLowerCase() ? "text-blue-400" : ""
                  }`}
                >
                  {item}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-400 group-hover:w-full transition-all duration-300"></span>
                </motion.a>
              ))}
            </div>

            {/* Mobile Navigation */}
            <div className="md:hidden">
              <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Menu className="w-6 h-6" />
                  </Button>
                </SheetTrigger>
                <SheetContent
                  side="right"
                  className="bg-slate-900/95 backdrop-blur-md border-white/10"
                >
                  <div className="flex flex-col space-y-6 mt-8">
                    {navItems.map((item) => (
                      <a
                        key={item}
                        href={`#${item.toLowerCase()}`}
                        onClick={() => setIsMenuOpen(false)}
                        className="text-lg hover:text-blue-400 transition-colors duration-300"
                      >
                        {item}
                      </a>
                    ))}
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center relative overflow-hidden"
      >
        <motion.div style={{ y: backgroundY }} className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-full blur-3xl"></div>
        </motion.div>

        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            style={{ y: textY }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
            >
              Hello, I'm
            </motion.h1>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-4xl md:text-6xl font-bold mb-8 text-white"
            >
              Full Stack Developer
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed"
            >
              モダンな技術スタックを使用して、美しく機能的なWebアプリケーションを構築しています。
              ユーザー体験を重視し、スケーラブルなソリューションを提供します。
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="flex flex-col sm:flex-row justify-center gap-4"
            >
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-4 text-lg"
              >
                プロジェクトを見る
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-white/20 hover:border-white/40 text-white hover:bg-white/10 px-8 py-4 text-lg"
              >
                お問い合わせ
              </Button>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <ChevronDown className="w-8 h-8 text-white/60" />
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 relative">
        <div className="container mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
            className="text-center mb-16"
          >
            <motion.h3
              variants={itemVariants}
              className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
            >
              About Me
            </motion.h3>
            <motion.p
              variants={itemVariants}
              className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed"
            >
              フルスタック開発者として5年以上の経験を持ち、スタートアップから大企業まで様々なプロジェクトに携わってきました。
              ユーザー体験を重視したWebアプリケーションの開発に情熱を注いでおり、最新の技術トレンドを常に学び続けています。
              クリーンで保守性の高いコードを書くことを心がけ、チームでの協働を大切にしています。
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 relative">
        <div className="container mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
          >
            <motion.h3
              variants={itemVariants}
              className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
            >
              Featured Projects
            </motion.h3>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8">
              {projects.map((project, index) => (
                <motion.div
                  key={project.id}
                  variants={itemVariants}
                  whileHover={{ y: -10, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="h-full"
                >
                  <Card className="bg-white/5 backdrop-blur-md border-white/10 hover:border-white/20 transition-all duration-300 h-full flex flex-col group">
                    <CardHeader>
                      <div className="flex justify-between items-start mb-2">
                        <Badge
                          variant="secondary"
                          className="bg-blue-500/20 text-blue-300 border-blue-500/30"
                        >
                          {project.category}
                        </Badge>
                      </div>
                      <CardTitle className="text-white group-hover:text-blue-400 transition-colors text-xl">
                        {project.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col flex-grow">
                      <CardDescription className="text-gray-300 mb-4 leading-relaxed flex-grow">
                        {project.description}
                      </CardDescription>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.tags.map((tag) => (
                          <Badge
                            key={tag}
                            variant="outline"
                            className="text-xs border-white/20 text-gray-300"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex space-x-4 mt-auto">
                        <Button
                          variant="ghost"
                          size="sm"
                          asChild
                          className="text-gray-300 hover:text-white"
                        >
                          <a href={project.github} target="_blank" rel="noopener noreferrer">
                            <Github className="w-4 h-4 mr-2" />
                            Code
                          </a>
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          asChild
                          className="text-gray-300 hover:text-white"
                        >
                          <a href={project.demo} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="w-4 h-4 mr-2" />
                            Demo
                          </a>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 relative">
        <div className="container mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
          >
            <motion.h3
              variants={itemVariants}
              className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
            >
              Skills & Expertise
            </motion.h3>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  variants={itemVariants}
                  whileHover={{ y: -10, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="h-full"
                >
                  <Card className="bg-white/5 backdrop-blur-md border-white/10 hover:border-white/20 transition-all duration-300 h-full flex flex-col group">
                    <CardHeader>
                      <div className="flex items-center mb-4">
                        <motion.div
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg mr-4"
                        >
                          {skill.icon}
                        </motion.div>
                        <div className="flex-grow">
                          <CardTitle className="text-white text-xl">{skill.name}</CardTitle>
                          <div className="flex items-center mt-2">
                            <div className="flex-grow bg-white/10 rounded-full h-2 mr-3">
                              <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: `${skill.level}%` }}
                                transition={{ duration: 1, delay: index * 0.1 }}
                                className="bg-gradient-to-r from-blue-400 to-purple-400 h-2 rounded-full"
                              />
                            </div>
                            <span className="text-sm text-gray-300 font-medium">
                              {skill.level}%
                            </span>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="flex flex-col flex-grow">
                      <div className="space-y-2 flex-grow">
                        {skill.technologies.map((tech, techIndex) => (
                          <motion.div
                            key={tech}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: techIndex * 0.1 }}
                            className="flex items-center space-x-3"
                          >
                            <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                            <span className="text-gray-300">{tech}</span>
                          </motion.div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 relative">
        <div className="container mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
            className="text-center mb-16"
          >
            <motion.h3
              variants={itemVariants}
              className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
            >
              Get In Touch
            </motion.h3>
            <motion.p
              variants={itemVariants}
              className="text-xl text-gray-300 max-w-2xl mx-auto mb-8"
            >
              新しいプロジェクトや協業の機会について、お気軽にお問い合わせください。
              一緒に素晴らしいものを作り上げましょう。
            </motion.p>
            <motion.div
              variants={containerVariants}
              className="flex flex-wrap justify-center gap-6"
            >
              {[
                {
                  icon: <Mail className="w-6 h-6" />,
                  label: "Email",
                  href: "mailto:contact@example.com",
                },
                {
                  icon: <Github className="w-6 h-6" />,
                  label: "GitHub",
                  href: "https://github.com",
                },
                {
                  icon: <Twitter className="w-6 h-6" />,
                  label: "Twitter",
                  href: "https://twitter.com",
                },
                {
                  icon: <Linkedin className="w-6 h-6" />,
                  label: "LinkedIn",
                  href: "https://linkedin.com",
                },
              ].map((social) => (
                <motion.div key={social.label} variants={itemVariants}>
                  <Button
                    variant="outline"
                    size="lg"
                    asChild
                    className="border-white/20 hover:border-white/40 text-white hover:bg-white/10 group"
                  >
                    <a href={social.href} target="_blank" rel="noopener noreferrer">
                      <motion.div whileHover={{ scale: 1.1, rotate: 5 }} className="mr-2">
                        {social.icon}
                      </motion.div>
                      {social.label}
                    </a>
                  </Button>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="py-8 border-t border-white/10"
      >
        <div className="container mx-auto px-6 text-center">
          <p className="text-gray-400">
            © 2025 Portfolio. Built with Next.js, Framer Motion & Tailwind CSS.
          </p>
        </div>
      </motion.footer>
    </div>
  );
};

export default Portfolio;
