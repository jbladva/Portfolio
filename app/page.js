/*
Jaydeep Ladva's Portfolio - Enhanced with animations and interactivity
Features: animated sections, interactive project cards, dark mode, categorized skills
*/

'use client';

import React, { useState, useEffect } from 'react';

const skillCategories = [
  {
    category: 'Backend & Frameworks',
    skills: ['Java', 'Spring Boot', 'Hibernate', 'REST', 'gRPC'],
    color: 'from-blue-500 to-cyan-500'
  },
  {
    category: 'Messaging & Streaming',
    skills: ['Kafka', 'Redis', 'AWS SQS', 'AWS SNS'],
    color: 'from-purple-500 to-pink-500'
  },
  {
    category: 'Cloud & DevOps',
    skills: ['AWS Lambda', 'AWS S3', 'AWS RDS', 'Flyway', 'OpenSearch'],
    color: 'from-orange-500 to-red-500'
  },
  {
    category: 'Observability',
    skills: ['Micrometer', 'Prometheus', 'Logging', 'Metrics'],
    color: 'from-green-500 to-emerald-500'
  }
];

const experience = [
  {
    title: 'Software Development Engineer — Electronic Arts (via P99SOFT)',
    date: 'Jun 2024 – Present',
    bullets: [
      'Developed AWS Lambda handlers for petition workflows in the Bifrost platform.',
      'Built CTD image moderation using gRPC and AWS S3 pre-signed URLs.',
      'Migrated APIs from Sovereign to GI-NexGen Spring Boot microservices.',
      'Integrated Micrometer & Prometheus in Kafka streaming service; refactored Redis caching.'
    ]
  },
  {
    title: 'Associate Software Engineer — DRC Systems Pvt. Ltd.',
    date: 'Nov 2022 – Jun 2024',
    bullets: [
      'Built REST APIs using Spring Boot and Hibernate.',
      'Contributed to SID (Skill India Digital) user service and caching optimizations.'
    ]
  },
  {
    title: 'Junior Software Engineer — Axelor Technologies',
    date: 'Aug 2021 – Oct 2022',
    bullets: [
      'Worked on open-source ERP modules (Java, PostgreSQL).',
      'Developed reporting workflows and debugged Gradle-based modules.'
    ]
  }
];

const projects = [
  {
    name: 'GI-NexGen (Sovereign API Migration)',
    company: 'Electronic Arts',
    desc: 'Migrated legacy monolithic APIs to modular Spring Boot microservices to improve modularity and cloud readiness.',
    tech: ['Spring Boot', 'REST', 'AWS', 'Microservices'],
    highlights: [
      'Decomposed monolithic architecture into 12+ microservices',
      'Reduced API response time by 40%',
      'Implemented circuit breakers and retry mechanisms',
      'Created comprehensive API documentation with OpenAPI'
    ],
    color: 'from-blue-600 to-cyan-600'
  },
  {
    name: 'Sovereign Moderation Platform',
    company: 'Electronic Arts',
    desc: 'Maintained and enhanced RESTEasy-based moderation system; Flyway migrations and game onboarding.',
    tech: ['RESTEasy', 'Flyway', 'PostgreSQL', 'Docker'],
    highlights: [
      'Managed content moderation for 50+ games',
      'Zero-downtime schema migrations using Flyway',
      'Built automated game onboarding pipeline',
      'Improved moderation queue throughput by 60%'
    ],
    color: 'from-purple-600 to-pink-600'
  },
  {
    name: 'Kafka Streaming Service',
    company: 'Electronic Arts',
    desc: 'Added Micrometer & Prometheus instrumentation for end-to-end monitoring of event streams.',
    tech: ['Kafka', 'Micrometer', 'Prometheus', 'Grafana'],
    highlights: [
      'Instrumented 20+ Kafka consumers and producers',
      'Built custom Grafana dashboards for real-time monitoring',
      'Reduced mean time to detection (MTTD) by 75%',
      'Implemented alerting for lag and error rates'
    ],
    color: 'from-orange-600 to-red-600'
  },
  {
    name: 'Bifrost Lambda Platform',
    company: 'Electronic Arts',
    desc: 'Serverless lambdas for offensive image petitions, gRPC CTD flow, S3 pre-signed URLs.',
    tech: ['AWS Lambda', 'gRPC', 'S3', 'Python'],
    highlights: [
      'Processed 1M+ image moderation requests monthly',
      'Implemented gRPC for low-latency service communication',
      'Built S3 pre-signed URL generation for secure uploads',
      'Achieved 99.9% uptime with Lambda auto-scaling'
    ],
    color: 'from-green-600 to-emerald-600'
  },
  {
    name: 'SID (Skill India Digital)',
    company: 'DRC Systems',
    desc: 'Implemented user-service features and Guava-based caching optimizations.',
    tech: ['Spring Boot', 'Guava Cache', 'MySQL', 'Redis'],
    highlights: [
      'Served 10M+ users nationwide',
      'Implemented multi-level caching strategy',
      'Reduced database load by 70% with Guava cache',
      'Built user authentication and authorization flows'
    ],
    color: 'from-indigo-600 to-blue-600'
  }
];

export default function Portfolio() {
  const [darkMode, setDarkMode] = useState(false);
  const [expandedProject, setExpandedProject] = useState(null);
  const [isVisible, setIsVisible] = useState({});

  useEffect(() => {
    // Load dark mode preference
    const savedMode = localStorage.getItem('darkMode') === 'true';
    setDarkMode(savedMode);
    
    // Animate sections on mount
    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
      setTimeout(() => {
        setIsVisible(prev => ({ ...prev, [index]: true }));
      }, index * 100);
    });
  }, []);

  useEffect(() => {
    // Save dark mode preference
    localStorage.setItem('darkMode', darkMode);
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleProject = (index) => {
    setExpandedProject(expandedProject === index ? null : index);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-gray-900 text-gray-100' : 'bg-neutral-50 text-neutral-900'}`}>
      <header className="max-w-4xl mx-auto p-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent animate-fade-in pb-1">
              Jaydeep Ladva
            </h1>
            <p className="mt-3 text-sm text-neutral-500 dark:text-neutral-400">Java Developer — Backend & Cloud-native systems</p>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg bg-neutral-200 dark:bg-gray-800 hover:bg-neutral-300 dark:hover:bg-gray-700 transition-all duration-200"
              aria-label="Toggle dark mode"
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
            <div className="text-right text-sm">
              <p>Hyderabad, India</p>
              <p className="mt-1">j.ladva0@gmail.com</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-8 space-y-12">
        {/* Hero / Summary */}
        <section className={`bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 ${isVisible[0] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-1 h-8 bg-gradient-to-b from-blue-600 to-purple-600 rounded-full"></div>
            <h2 className="text-2xl font-bold text-neutral-900 dark:text-gray-100">Summary</h2>
          </div>
          <p className="mt-3 text-neutral-700 dark:text-neutral-300 leading-relaxed">
            Java Developer with 4+ years building robust, scalable, cloud-first backend systems. Strong
            experience with Spring Boot, gRPC integrations, Kafka streaming, Redis caching, and AWS
            serverless architectures. I focus on shipping production-ready services with safe DB migrations,
            observability, and clear operational runbooks.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <a className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:shadow-lg transition-all duration-200 transform hover:scale-105" 
               href="https://www.linkedin.com/in/jaydeep-ladva-443230193/" target="_blank" rel="noopener noreferrer">
              🔗 LinkedIn
            </a>
            <a className="px-4 py-2 bg-gradient-to-r from-gray-700 to-gray-900 dark:from-gray-600 dark:to-gray-800 text-white rounded-lg hover:shadow-lg transition-all duration-200 transform hover:scale-105" 
               href="https://github.com/jla-axelor" target="_blank" rel="noopener noreferrer">
              💻 GitHub
            </a>
            <a className="px-4 py-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg hover:shadow-lg transition-all duration-200 transform hover:scale-105" 
               href="https://leetcode.com/jb_ladva/" target="_blank" rel="noopener noreferrer">
              🧩 LeetCode
            </a>
          </div>
        </section>

        {/* Skills */}
        <section className={`bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 ${isVisible[1] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-8 bg-gradient-to-b from-blue-600 to-purple-600 rounded-full"></div>
            <h2 className="text-2xl font-bold text-neutral-900 dark:text-gray-100">Skills</h2>
          </div>
          <div className="space-y-6">
            {skillCategories.map((category, idx) => (
              <div key={category.category} className="animate-fade-in" style={{ animationDelay: `${idx * 100}ms` }}>
                <h3 className={`text-sm font-semibold mb-3 bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}>
                  {category.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`px-4 py-2 rounded-lg text-sm font-medium bg-gradient-to-r ${category.color} text-white shadow-sm hover:shadow-md transition-all duration-200 transform hover:scale-105 cursor-default`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section className={`bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 ${isVisible[2] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-8 bg-gradient-to-b from-blue-600 to-purple-600 rounded-full"></div>
            <h2 className="text-2xl font-bold text-neutral-900 dark:text-gray-100">Experience</h2>
          </div>
          <div className="space-y-8">
            {experience.map((e, idx) => (
              <article key={e.title} className="relative pl-8 border-l-2 border-blue-200 dark:border-blue-900 hover:border-blue-500 transition-colors duration-300">
                <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-gradient-to-r from-blue-600 to-purple-600"></div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-2">
                  <h3 className="font-semibold text-lg text-neutral-900 dark:text-gray-100">{e.title}</h3>
                  <span className="text-sm text-neutral-500 dark:text-neutral-400 whitespace-nowrap">{e.date}</span>
                </div>
                <ul className="mt-3 space-y-2 text-neutral-700 dark:text-neutral-300">
                  {e.bullets.map((b, bulletIdx) => (
                    <li key={bulletIdx} className="flex items-start gap-2">
                      <span className="text-blue-600 dark:text-blue-400 mt-1">▹</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className={`bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 ${isVisible[3] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-8 bg-gradient-to-b from-blue-600 to-purple-600 rounded-full"></div>
            <h2 className="text-2xl font-bold text-neutral-900 dark:text-gray-100">Selected Projects</h2>
          </div>
          <div className="grid gap-6">
            {projects.map((p, idx) => (
              <div
                key={p.name}
                className={`group relative overflow-hidden rounded-xl border-2 transition-all duration-300 cursor-pointer
                  ${expandedProject === idx 
                    ? 'border-transparent shadow-2xl scale-[1.02]' 
                    : 'border-neutral-200 dark:border-gray-700 hover:border-neutral-300 dark:hover:border-gray-600 hover:shadow-lg'
                  }`}
                onClick={() => toggleProject(idx)}
              >
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${p.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                
                <div className="relative p-6">
                  {/* Header */}
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex-1">
                      <h4 className={`text-xl font-bold mb-1 bg-gradient-to-r ${p.color} bg-clip-text text-transparent`}>
                        {p.name}
                      </h4>
                      <p className="text-sm text-neutral-500 dark:text-neutral-400">{p.company}</p>
                    </div>
                    <div className={`transform transition-transform duration-300 ${expandedProject === idx ? 'rotate-180' : ''}`}>
                      <svg className="w-6 h-6 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>

                  {/* Tech Stack Badges */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {p.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs font-medium rounded-full bg-neutral-100 dark:bg-gray-700 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-gray-600"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Description */}
                  <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed mb-4">
                    {p.desc}
                  </p>

                  {/* Expandable Content */}
                  <div
                    className={`overflow-hidden transition-all duration-500 ${
                      expandedProject === idx ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className={`pt-4 border-t border-neutral-200 dark:border-gray-700`}>
                      <h5 className="font-semibold text-sm mb-3 flex items-center gap-2 text-neutral-900 dark:text-gray-100">
                        <span className={`w-2 h-2 rounded-full bg-gradient-to-r ${p.color}`}></span>
                        Key Highlights
                      </h5>
                      <ul className="space-y-2">
                        {p.highlights.map((highlight, hIdx) => (
                          <li key={hIdx} className="flex items-start gap-2 text-sm text-neutral-600 dark:text-neutral-400">
                            <span className={`mt-1 text-lg bg-gradient-to-r ${p.color} bg-clip-text text-transparent`}>•</span>
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Click hint */}
                  {expandedProject !== idx && (
                    <p className="text-xs text-neutral-400 dark:text-neutral-500 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      Click to see highlights →
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Callouts: Certs & Education */}
        <section className={`grid grid-cols-1 sm:grid-cols-2 gap-6 transition-all duration-300 ${isVisible[4] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-orange-500">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🏆</span>
              <h3 className="font-bold text-lg text-neutral-900 dark:text-gray-100">Certifications</h3>
            </div>
            <ul className="space-y-2 text-neutral-700 dark:text-neutral-300">
              <li className="flex items-start gap-2">
                <span className="text-orange-500 mt-1">✓</span>
                <span>Problem Solving (Basic) — HackerRank</span>
              </li>
            </ul>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-green-500">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🎓</span>
              <h3 className="font-bold text-lg text-neutral-900 dark:text-gray-100">Education</h3>
            </div>
            <div className="text-neutral-700 dark:text-neutral-300">
              <p className="font-semibold text-neutral-900 dark:text-gray-100">B.E. (Information Technology)</p>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">Government Engineering College, Gandhinagar</p>
              <p className="text-sm font-semibold text-green-600 dark:text-green-400 mt-2">CGPA: 8.90</p>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className={`bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-900 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-blue-100 dark:border-gray-700 ${isVisible[5] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-1 h-8 bg-gradient-to-b from-blue-600 to-purple-600 rounded-full"></div>
            <h2 className="text-2xl font-bold text-neutral-900 dark:text-gray-100">Get In Touch</h2>
          </div>
          <p className="text-neutral-700 dark:text-neutral-300 mb-4">
            I'm always interested in hearing about new opportunities and collaborations.
          </p>
          <a 
            href="mailto:j.ladva0@gmail.com"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-200 transform hover:scale-105"
          >
            <span>📧</span>
            <span>j.ladva0@gmail.com</span>
          </a>
        </section>

        {/* Footer / Resume download */}
        {/* <section className="text-center text-sm text-neutral-500">
          <p>Download resume: <a className="underline" href="/Copy%20of%20Jaydeep%20resume.pdf" download>Copy of Jaydeep resume.pdf</a></p>
        </section> */}

      </main>

      <footer className="max-w-4xl mx-auto p-6 text-center text-xs text-neutral-500 dark:text-neutral-400">
        <p className="mb-2">Built with Next.js, React, and TailwindCSS</p>
        <p>© 2025 Jaydeep Ladva. All rights reserved.</p>
      </footer>
    </div>
  );
}
