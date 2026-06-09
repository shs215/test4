/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Github,
  Mail,
  FileText,
  Check,
  ExternalLink,
  Send,
  Smartphone,
  Globe,
  Sparkles,
  Palette,
  Briefcase,
  GraduationCap,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Download,
  User,
  Code,
  Wrench,
  BookOpen,
  Clock,
} from 'lucide-react';
import { personalInfo, skillsData, projectsData, timelineData } from './data';
import { Project, ContactMessage } from './types';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'web' | 'app' | 'ai' | 'design'>('all');
  const [expandedProject, setExpandedProject] = useState<string | null>(null);
  const [resumeDownloading, setResumeDownloading] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [showProgressCompleted, setShowProgressCompleted] = useState(false);
  
  // Contact form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const [messageLogs, setMessageLogs] = useState<ContactMessage[]>([]);

  // Load message logs from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('about_me_messages');
    if (saved) {
      try {
        setMessageLogs(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse message logs", e);
      }
    }
  }, []);

  const handleDownloadResume = () => {
    if (resumeDownloading) return;
    setResumeDownloading(true);
    setDownloadProgress(0);
    setShowProgressCompleted(false);

    const interval = setInterval(() => {
      setDownloadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setResumeDownloading(false);
            setShowProgressCompleted(true);
            setTimeout(() => setShowProgressCompleted(false), 3000);
          }, 400);
          return 100;
        }
        return prev + 10;
      });
    }, 120);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      alert("이름, 이메일, 본문 내용을 모두 입력해주세요.");
      return;
    }

    setSubmitting(true);

    // Simulate mock API request
    setTimeout(() => {
      const newMessage: ContactMessage = {
        id: `msg_${Date.now()}`,
        name,
        email,
        subject: subject || "일반 문의",
        message,
        timestamp: new Date().toLocaleString('ko-KR')
      };

      const updatedLogs = [newMessage, ...messageLogs];
      setMessageLogs(updatedLogs);
      localStorage.setItem('about_me_messages', JSON.stringify(updatedLogs));

      setSubmitting(false);
      setSubmittedSuccess(true);
      
      // Reset form fields
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');

      setTimeout(() => {
        setSubmittedSuccess(false);
      }, 5000);
    }, 1500);
  };

  const filteredProjects = selectedCategory === 'all'
    ? projectsData
    : projectsData.filter(p => p.category === selectedCategory);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'web': return <Globe className="w-4 h-4" id="cat-web-icon" />;
      case 'app': return <Smartphone className="w-4 h-4" id="cat-app-icon" />;
      case 'ai': return <Sparkles className="w-4 h-4" id="cat-ai-icon" />;
      case 'design': return <Palette className="w-4 h-4" id="cat-design-icon" />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-[#e0e0e0] font-sans selection:bg-[#c5a47e]/30 selection:text-white" id="app-root">
      
      {/* Subtle Top Ambient Light Gradient */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent w-full" id="root-top-bar" />

      {/* HEADER / NAVIGATION */}
      <header className="border-b border-white/5 sticky top-0 bg-[#0d0d0d]/80 backdrop-blur-md z-40" id="header-navigation-wrapper">
        <nav className="max-w-4xl mx-auto px-6 py-6 flex justify-between items-center" id="navigation-bar">
          <div className="text-[10px] tracking-[0.4em] font-medium uppercase text-white/50 font-display">Portfolio / MMXXVI</div>
          <div className="flex gap-6 sm:gap-8 text-[9px] tracking-[0.2em] uppercase text-white/50">
            <a href="#about-section" className="hover:text-[#c5a47e] transition-colors">About</a>
            <a href="#skills-section" className="hover:text-[#c5a47e] transition-colors">Skills</a>
            <a href="#projects-section" className="hover:text-[#c5a47e] transition-colors">Projects</a>
            <a href="#contact-section" className="hover:text-[#c5a47e] transition-colors">Contact</a>
          </div>
        </nav>
      </header>

      {/* Main Container */}
      <main className="max-w-4xl mx-auto px-6 py-12 md:py-20" id="main-container">
        
        {/* HERO SECTION */}
        <section className="mb-16 md:mb-24" id="hero-section">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 md:gap-16">
            
            {/* Introduction & Bio Hero Text */}
            <div className="flex-1 text-center md:text-left order-2 md:order-1" id="hero-text-block">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                id="hero-header-meta"
              >
                <div className="space-y-1">
                  <p className="text-[#c5a47e] text-xs tracking-[0.3em] font-medium uppercase font-display">
                    {personalInfo.title}
                  </p>
                  <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif tracking-tight text-white italic leading-tight" id="profile-name">
                    {personalInfo.name}
                  </h1>
                </div>
                
                <span className="text-[10px] font-mono tracking-widest text-[#c5a47e]/80 uppercase block mt-1.5" id="profile-eng-name">
                  {personalInfo.englishName}
                </span>
                
                <p className="text-white/70 mt-5 leading-relaxed max-w-xl text-sm md:text-[15px] font-light" id="profile-subtitle">
                  {personalInfo.subtitle}
                </p>
              </motion.div>

              {/* Action Buttons & Links */}
              <motion.div 
                className="flex flex-wrap justify-center md:justify-start items-center gap-3 mt-8"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                id="hero-actions-container"
              >
                <a 
                  href={`mailto:${personalInfo.links.email}`}
                  className="bg-[#c5a47e] hover:bg-[#d9b891] active:bg-[#c5a47e] text-[#0d0d0d] text-[10px] tracking-widest uppercase font-bold py-2.5 px-5 rounded-lg shadow-sm transition-all flex items-center gap-2"
                  id="actions-email-link"
                >
                  <Mail className="w-3.5 h-3.5" />
                  이메일 문의
                </a>
                
                <button
                  onClick={handleDownloadResume}
                  disabled={resumeDownloading}
                  className="border border-white/25 text-white hover:border-[#c5a47e] hover:text-[#c5a47e] hover:bg-white/5 text-[10px] tracking-wider uppercase font-semibold py-2.5 px-4 rounded-lg transition-all flex items-center gap-2 relative overflow-hidden"
                  id="actions-resume-btn"
                >
                  {resumeDownloading ? (
                    <>
                      <div className="absolute left-0 top-0 bottom-0 bg-white/10 z-0 transition-all duration-100" style={{ width: `${downloadProgress}%` }} />
                      <span className="relative z-10 flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 animate-spin" />
                        받는 중... {downloadProgress}%
                      </span>
                    </>
                  ) : showProgressCompleted ? (
                    <span className="text-emerald-400 flex items-center gap-2">
                      <Check className="w-3.5 h-3.5" />
                      이력서 완료
                    </span>
                  ) : (
                    <>
                      <Download className="w-3.5 h-3.5" />
                      이력서 받기
                    </>
                  )}
                </button>

                <div className="flex items-center gap-3 ml-2 border-l border-white/10 pl-4" id="social-links">
                  <a 
                    href={personalInfo.links.github} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="p-2 text-white/50 hover:text-white transition-colors"
                    aria-label="GitHub Repository"
                    id="social-github"
                  >
                    <Github className="w-4.5 h-4.5" />
                  </a>
                  <a 
                    href={personalInfo.links.blog} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-white/50 hover:text-[#c5a47e] text-[10px] tracking-[0.2em] uppercase font-mono transition-colors flex items-center"
                    id="social-blog"
                  >
                    BLOG <ArrowRight className="inline w-3 h-3 ml-1" />
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Avatar / Portrait Frame with Sophisticated Border offset */}
            <motion.div 
              className="relative w-36 h-36 md:w-48 md:h-48 shrink-0 self-center md:self-auto order-1 md:order-2"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              id="avatar-container"
            >
              <div className="absolute inset-0 border border-white/10 translate-x-3 translate-y-3" />
              <div className="absolute inset-0 bg-[#161616] border border-white/20 overflow-hidden flex items-center justify-center">
                <img
                  src={personalInfo.avatar}
                  alt={personalInfo.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700 filter grayscale contrast-110 hover:grayscale-0"
                  id="profile-img"
                />
              </div>
              <span className="absolute -top-2 -right-2 bg-emerald-950/90 text-emerald-300 border border-emerald-500/30 text-[9px] font-mono tracking-widest px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow-md backdrop-blur-sm" id="status-badge">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                ACTIVE
              </span>
            </motion.div>

          </div>

          {/* Quick Realist Stats Frame matching theme */}
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 bg-[#121212] border border-white/5 p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            id="stats-bento-grid"
          >
            {personalInfo.stats.map((stat, i) => (
              <div key={i} className="text-center md:text-left border-r last:border-0 border-white/5 last:border-r-0 pl-1" id={`stat-col-${i}`}>
                <div className="text-[10px] uppercase tracking-[0.22em] text-white/40" id={`stat-lbl-${i}`}>
                  {stat.label}
                </div>
                <div className="text-xl md:text-2xl font-serif text-[#c5a47e] italic mt-1.5 font-medium" id={`stat-val-${i}`}>
                  {stat.value}
                </div>
              </div>
            ))}
          </motion.div>
        </section>

        {/* CORE ABOUT / BIO SECTION */}
        <section className="mb-16 md:mb-24 scroll-mt-24" id="about-section">
          <div className="flex items-center gap-3 mb-6 border-b border-white/5 pb-3" id="about-header">
            <User className="text-[#c5a47e] w-4.5 h-4.5" />
            <h3 className="text-xs uppercase tracking-[0.25em] font-display font-medium text-white/90" id="about-title">소개 (About Me)</h3>
          </div>
          <div className="space-y-4 text-sm md:text-[15px] text-white/70 leading-relaxed font-light" id="about-paragraphs">
            {personalInfo.bio.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section className="mb-16 md:mb-24 scroll-mt-24" id="skills-section">
          <div className="flex items-center gap-3 mb-8 border-b border-white/5 pb-3" id="skills-header">
            <Code className="text-[#c5a47e] w-4.5 h-4.5" />
            <h3 className="text-xs uppercase tracking-[0.25em] font-display font-medium text-white/90" id="skills-title">기술 명세 (Skills)</h3>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6" id="skills-categories-grid">
            {skillsData.map((categoryObj, catIdx) => (
              <div 
                key={catIdx} 
                className="bg-[#121212] border border-white/5 p-6 hover:border-white/10 transition-all duration-300 flex flex-col justify-between"
                id={`skill-cat-card-${catIdx}`}
              >
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#c5a47e] border-b border-white/5 pb-3 mb-5" id={`skill-cat-title-${catIdx}`}>
                    {categoryObj.category}
                  </h4>
                  <div className="space-y-5" id={`skill-cat-items-${catIdx}`}>
                    {categoryObj.items.map((skill, skIdx) => (
                      <div key={skIdx} className="space-y-1.5" id={`skill-item-${catIdx}-${skIdx}`}>
                        <div className="flex items-center justify-between text-xs" id={`skill-meta-${catIdx}-${skIdx}`}>
                          <span className="font-medium text-white/90" id={`skill-name-${catIdx}-${skIdx}`}>{skill.name}</span>
                          <span className="font-mono text-[10px] text-white/40" id={`skill-level-${catIdx}-${skIdx}`}>{skill.level}%</span>
                        </div>
                        
                        {/* Elegant Minimalist Gold Progress Bar */}
                        <div className="h-1 bg-white/5 overflow-hidden" id={`skill-bar-frame-${catIdx}-${skIdx}`}>
                          <motion.div 
                            className="h-full bg-gradient-to-r from-[#c5a47e]/80 to-[#e6cfb3]"
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.2, delay: skIdx * 0.08, ease: "easeOut" }}
                            id={`skill-bar-fill-${catIdx}-${skIdx}`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="mt-6 pt-3 border-t border-white/5 text-[10px] text-white/40 font-mono tracking-wider uppercase flex items-center gap-1.5" id={`skill-cat-footer-${catIdx}`}>
                  <Wrench className="w-3 h-3 text-[#c5a47e]" />
                  VERIFIED PRODUCTION CAPABLE
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* WORK EXPERIENCE / TIMELINE */}
        <section className="mb-16 md:mb-24 scroll-mt-24" id="timeline-section">
          <div className="flex items-center gap-3 mb-8 border-b border-white/5 pb-3" id="timeline-header">
            <Briefcase className="text-[#c5a47e] w-4.5 h-4.5" />
            <h3 className="text-xs uppercase tracking-[0.25em] font-display font-medium text-white/90" id="timeline-title">경력 & 학력 (Experience)</h3>
          </div>

          <div className="relative border-l border-white/10 ml-4 pl-6 md:pl-8 space-y-12" id="timeline-journey">
            {timelineData.map((item, idx) => (
              <motion.div 
                key={item.id}
                className="relative"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                id={`timeline-item-${idx}`}
              >
                {/* Brass Signature Node */}
                <div className="absolute -left-[31px] md:-left-[35px] top-1.5 w-3.5 h-3.5 rounded-full border border-white/20 bg-[#0d0d0d] flex items-center justify-center" id={`timeline-node-${idx}`}>
                  <div className="w-1.5 h-1.5 rounded-full bg-[#c5a47e]" />
                  {idx === 0 && <span className="absolute w-3.5 h-3.5 rounded-full border border-[#c5a47e]/50 animate-ping" />}
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs font-mono mb-1.5" id={`timeline-meta-${idx}`}>
                  <time className="text-[#c5a47e] font-semibold text-[11px] tracking-wider" id={`timeline-period-${idx}`}>
                    {item.period}
                  </time>
                  <span className="text-white/30" id={`timeline-org-sep-${idx}`}>|</span>
                  <span className="text-white/60 font-sans font-medium" id={`timeline-org-${idx}`}>
                    {item.organization}
                  </span>
                </div>

                <h4 className="text-sm md:text-base font-serif text-white italic tracking-wide" id={`timeline-title-text-${idx}`}>
                  {item.title}
                </h4>
                
                <p className="text-xs md:text-sm text-white/60 mt-2.5 leading-relaxed font-light" id={`timeline-desc-${idx}`}>
                  {item.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mt-4" id={`timeline-tags-container-${idx}`}>
                  {item.tags.map((tag, tagIdx) => (
                    <span 
                      key={tagIdx} 
                      className="text-[9px] font-mono tracking-wider uppercase bg-white/5 border border-white/5 text-white/50 px-2 py-0.5 rounded-full"
                      id={`timeline-tag-${idx}-${tagIdx}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section className="mb-16 md:mb-24 scroll-mt-24" id="projects-section">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 border-b border-white/5 pb-3" id="projects-header">
            <div className="flex items-center gap-3">
              <BookOpen className="text-[#c5a47e] w-4.5 h-4.5" />
              <h3 className="text-xs uppercase tracking-[0.25em] font-display font-medium text-white/90" id="projects-title">대표 프로젝트 (Projects)</h3>
            </div>

            {/* Filter buttons in Refined Minimalist Style */}
            <div className="flex flex-wrap gap-1.5" id="projects-filters">
              {(['all', 'web', 'app', 'ai', 'design'] as const).map((catName) => (
                <button
                  key={catName}
                  onClick={() => {
                    setSelectedCategory(catName);
                    setExpandedProject(null); // Close accordion on change
                  }}
                  className={`text-[9.5px] font-mono tracking-widest uppercase px-3 py-1.5 rounded-md transition-all cursor-pointer ${
                    selectedCategory === catName
                      ? 'bg-[#c5a47e] text-[#0d0d0d] font-bold shadow-sm'
                      : 'bg-transparent text-white/40 border border-white/10 hover:border-white/25 hover:text-white'
                  }`}
                  id={`filter-btn-${catName}`}
                >
                  {catName === 'all' ? '전체' : catName}
                </button>
              ))}
            </div>
          </div>

          {/* Projects list */}
          <div className="grid gap-6" id="projects-grid">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.45 }}
                  className="bg-[#121212] border border-white/5 overflow-hidden hover:border-white/15 transition-all duration-300"
                  id={`project-card-${project.id}`}
                >
                  <div className="flex flex-col md:flex-row" id={`project-row-${project.id}`}>
                    
                    {/* Project Thumbnail Image with Subtle Overlay */}
                    <div className="md:w-2/5 relative h-44 md:h-auto shrink-0 md:border-r border-white/5 bg-[#1a1a1a]" id={`project-img-frame-${project.id}`}>
                      <img
                        src={project.image}
                        alt={project.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover filter grayscale contrast-115 mix-blend-luminosity brightness-90 hover:grayscale-0 hover:mix-blend-normal transition-all duration-500"
                        id={`project-img-thumb-${project.id}`}
                      />
                      <div className="absolute top-3 left-3 bg-[#0d0d0d]/80 text-[#c5a47e] text-[9px] font-mono uppercase tracking-widest px-2 py-0.5 rounded border border-white/10 flex items-center gap-1.5 backdrop-blur-md" id={`project-category-${project.id}`}>
                        {getCategoryIcon(project.category)}
                        {project.category}
                      </div>
                    </div>

                    {/* Project Brief Info */}
                    <div className="p-6 flex-1 flex flex-col justify-between" id={`project-brief-${project.id}`}>
                      <div id={`project-desc-block-${project.id}`}>
                        <span className="text-[10px] font-mono text-white/40 tracking-wider" id={`project-period-${project.id}`}>
                          {project.period}
                        </span>
                        <h4 className="text-base font-serif text-white italic tracking-wide mt-1" id={`project-title-text-${project.id}`}>
                          {project.title}
                        </h4>
                        <p className="text-xs md:text-sm text-white/60 mt-2.5 leading-relaxed font-light" id={`project-summary-${project.id}`}>
                          {project.description}
                        </p>
                      </div>

                      <div className="mt-6" id={`project-tags-and-cta-${project.id}`}>
                        {/* Tags */}
                        <div className="flex flex-wrap gap-1 mb-4" id={`project-tags-${project.id}`}>
                          {project.tags.map((tag, idx) => (
                            <span 
                              key={idx} 
                              className="text-[9px] font-mono tracking-wider uppercase bg-white/5 text-white/50 px-2 py-0.5 "
                              id={`project-tag-${project.id}-${idx}`}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        {/* Expand and Links */}
                        <div className="flex items-center justify-between border-t border-white/5 pt-3 mt-2" id={`project-footer-${project.id}`}>
                          <button
                            onClick={() => setExpandedProject(expandedProject === project.id ? null : project.id)}
                            className="text-xs font-semibold text-[#c5a47e] hover:text-[#d9b891] flex items-center gap-1 cursor-pointer transition-colors"
                            id={`project-toggle-${project.id}`}
                          >
                            {expandedProject === project.id ? (
                              <>
                                상세 정보 접기 <ChevronUp className="w-3.5 h-3.5" />
                              </>
                            ) : (
                              <>
                                상세 성과 & 아키텍처 보기 <ChevronDown className="w-3.5 h-3.5" />
                              </>
                            )}
                          </button>

                          <div className="flex items-center gap-2" id={`project-links-${project.id}`}>
                            {project.github && (
                              <a 
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-1 px-2.5 text-white/50 hover:text-white bg-white/5 hover:bg-white/10 rounded font-mono text-[10px] uppercase tracking-wider transition-all flex items-center gap-1"
                                id={`project-github-link-${project.id}`}
                              >
                                <Github className="w-3 h-3" /> GitHub
                              </a>
                            )}
                            {project.link && (
                              <a 
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-1 px-2.1 bg-[#c5a47e]/10 border border-[#c5a47e]/30 text-[#c5a47e] hover:bg-[#c5a47e] hover:text-[#0d0d0d] font-bold rounded font-mono text-[10px] uppercase tracking-widest transition-all flex items-center gap-1"
                                id={`project-demo-link-${project.id}`}
                              >
                                Live Demo <ExternalLink className="w-3 h-3" />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Expandable Highlight Section inside matching frame */}
                  <AnimatePresence>
                    {expandedProject === project.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden border-t border-white/5 bg-[#171717]/40"
                        id={`project-expanded-${project.id}`}
                      >
                        <div className="p-6 md:px-8 text-xs md:text-sm text-white/70 space-y-3" id={`project-expanded-body-${project.id}`}>
                          <h5 className="font-bold text-[#c5a47e] uppercase tracking-widest text-[10px] mb-3 border-l-2 border-[#c5a47e] pl-2 font-mono">
                            주요 개발 성과 및 기술적 실적 (Core Achieved Highlights)
                          </h5>
                          <ul className="list-disc pl-5 space-y-2 leading-relaxed font-light" id={`project-highlights-list-${project.id}`}>
                            {project.highlights.map((highlight, idx) => (
                              <li key={idx} id={`project-highlight-${project.id}-${idx}`}>
                                {highlight}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </section>

        {/* INTERACTIVE CONTACT FORM */}
        <section className="mb-16 md:mb-12 scroll-mt-24" id="contact-section">
          <div className="flex items-center gap-3 mb-6 border-b border-white/5 pb-3" id="contact-header">
            <Send className="text-[#c5a47e] w-4.5 h-4.5" />
            <h3 className="text-xs uppercase tracking-[0.25em] font-display font-medium text-white/90" id="contact-title">문의 남기기 (Contact)</h3>
          </div>

          <div className="bg-[#121212] border border-white/5 p-6 md:p-8" id="contact-form-card">
            
            <form onSubmit={handleContactSubmit} className="space-y-5" id="contact-form">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4" id="form-grid-names">
                <div className="space-y-1.5" id="form-field-name">
                  <label htmlFor="input-name" className="text-[10px] font-bold tracking-widest uppercase text-white/50">
                    성함 <span className="text-amber-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="input-name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="홍길동"
                    className="w-full bg-[#0d0d0d] border border-white/10 px-4 py-3 text-xs md:text-sm focus:outline-none focus:ring-1 focus:ring-[#c5a47e] focus:border-[#c5a47e] transition-all text-white placeholder:text-white/20"
                  />
                </div>
                <div className="space-y-1.5" id="form-field-email">
                  <label htmlFor="input-email" className="text-[10px] font-bold tracking-widest uppercase text-white/50">
                    이메일 주소 <span className="text-amber-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="input-email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="email@example.com"
                    className="w-full bg-[#0d0d0d] border border-white/10 px-4 py-3 text-xs md:text-sm focus:outline-none focus:ring-1 focus:ring-[#c5a47e] focus:border-[#c5a47e] transition-all text-white placeholder:text-white/20"
                  />
                </div>
              </div>

              <div className="space-y-1.5" id="form-field-subject">
                <label htmlFor="input-subject" className="text-[10px] font-bold tracking-widest uppercase text-white/50">
                  문의 목적 / 제목
                </label>
                <input
                  type="text"
                  id="input-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="예: 프로젝트 제안, 오퍼 문의 등"
                  className="w-full bg-[#0d0d0d] border border-white/10 px-4 py-3 text-xs md:text-sm focus:outline-none focus:ring-1 focus:ring-[#c5a47e] focus:border-[#c5a47e] transition-all text-white placeholder:text-white/20"
                />
              </div>

              <div className="space-y-1.5" id="form-field-message">
                <label htmlFor="input-message" className="text-[10px] font-bold tracking-widest uppercase text-white/50">
                  자세한 메시지 <span className="text-amber-500">*</span>
                </label>
                <textarea
                  id="input-message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="제안 주시는 상세 프로젝트 개요와 기대하시는 역할을 적어주세요."
                  className="w-full bg-[#0d0d0d] border border-white/10 px-4 py-3 text-xs md:text-sm focus:outline-none focus:ring-1 focus:ring-[#c5a47e] focus:border-[#c5a47e] transition-all text-white placeholder:text-white/20 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full mt-2 bg-[#c5a47e] hover:bg-[#d9b891] active:bg-[#c5a47e] disabled:bg-neutral-800 text-[#0d0d0d] text-[10px] tracking-[0.25em] font-bold uppercase py-3.5 transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer"
                id="submit-form-btn"
              >
                {submitting ? (
                  <>
                    <Clock className="w-4 h-4 animate-spin" />
                    메시지 발송 상태 전송 처리 중...
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    메시지 보증 전송하기
                  </>
                )}
              </button>
            </form>

            {/* Live Client Side Confirmation Success Alert */}
            <AnimatePresence>
              {submittedSuccess && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="mt-4 p-4 bg-emerald-950/40 border border-emerald-500/20 text-emerald-300 rounded flex items-center gap-3"
                  id="send-success-alert"
                >
                  <div className="p-1 bg-emerald-900/50 border border-emerald-500/30 rounded-full text-emerald-400" id="success-alert-icon-wrap">
                    <Check className="w-4 h-4" />
                  </div>
                  <div id="success-alert-text">
                    <p className="text-xs font-bold font-sans">메시지가 정상적으로 전달 / 기록되었습니다!</p>
                    <p className="text-[11px] text-emerald-400/70 mt-0.5">아래의 문의 로그 목록에 실시간 기록되어 브라우저 유지 보수 훅으로 바로 보여집니다.</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Dynamic LocalStorage Message Logs Showcase in Sophisticated Frame */}
            {messageLogs.length > 0 && (
              <div className="mt-8 pt-6 border-t border-white/5" id="message-logs-container">
                <div className="flex items-center justify-between mb-4" id="message-logs-header">
                  <h4 className="text-[9.5px] font-mono tracking-widest font-bold text-[#c5a47e] uppercase">
                    실시간 전송 로그 수집기 ({messageLogs.length}건)
                  </h4>
                  <button 
                    onClick={() => {
                      if (confirm("이 브라우저에 기록된 메시지 내역을 전부 비우시겠습니까?")) {
                        setMessageLogs([]);
                        localStorage.removeItem('about_me_messages');
                      }
                    }}
                    className="text-[9px] font-mono uppercase tracking-wider text-rose-400 hover:underline cursor-pointer"
                    id="clear-logs-btn"
                  >
                    내역 제거
                  </button>
                </div>

                <div className="space-y-3 max-h-48 overflow-y-auto pr-1" id="message-logs-scroller">
                  {messageLogs.map((msgRef) => (
                    <div 
                      key={msgRef.id} 
                      className="bg-[#0e0e0e] border border-white/5 p-4 text-xs flex flex-col gap-2 hover:border-white/10 transition-colors"
                      id={`message-log-card-${msgRef.id}`}
                    >
                      <div className="flex items-center justify-between" id={`message-log-top-${msgRef.id}`}>
                        <span className="font-bold text-white/95" id={`message-log-sender-${msgRef.id}`}>
                          {msgRef.name}님 ({msgRef.email})
                        </span>
                        <time className="text-[10px] font-mono text-white/40" id={`message-log-time-${msgRef.id}`}>
                          {msgRef.timestamp}
                        </time>
                      </div>
                      <div className="text-white/60 font-light" id={`message-log-subject-${msgRef.id}`}>
                        <span className="border-r border-white/10 pr-2 mr-2 font-mono text-[9px] text-[#c5a47e] uppercase tracking-wider">
                          TITLE
                        </span>
                        {msgRef.subject}
                      </div>
                      <div className="text-white/80 leading-relaxed font-light p-2.5 bg-black/40 rounded select-all" id={`message-log-body-${msgRef.id}`}>
                        {msgRef.message}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/5 py-12 bg-[#0c0c0c] text-center" id="footer-section">
        <p className="text-[10px] text-white/30 font-mono tracking-widest uppercase" id="footer-copyright">
          &copy; {new Date().getFullYear()} {personalInfo.name}. Built with aesthetic precision & Sophisticated Dark.
        </p>
      </footer>
    </div>
  );
}
