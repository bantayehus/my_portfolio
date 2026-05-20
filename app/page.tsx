'use client';
import { useState } from 'react';
import { Phone, Mail, Download, Calendar } from 'lucide-react';

export default function BantayehuPortfolio() {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-gray-900/95 backdrop-blur-md z-50 border-b border-gray-800">
        <div className="max-w-6xl mx-auto px-6 py-5 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center text-2xl font-bold">BM</div>
            <div>
              <h1 className="text-2xl font-bold text-orange-500">Bantayehu Mandefro</h1>
              <p className="text-sm text-gray-400 -mt-1">Senior Software Engineer</p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <a href="#about" className="hover:text-orange-500 hidden md:block">About</a>
            <a href="#experience" className="hover:text-orange-500 hidden md:block">Experience</a>
            <a href="#projects" className="hover:text-orange-500 hidden md:block">Projects</a>
            <a href="#skills" className="hover:text-orange-500 hidden md:block">Skills</a>
            <a href="#contact" className="hover:text-orange-500 hidden md:block">Contact</a>

            <a href="tel:+251941513286" className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-2xl font-medium flex items-center gap-2">
              <Phone size={18} /> Contact Me
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-28 pb-20 bg-gradient-to-br from-gray-900 to-black">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-5xl md:text-7xl font-bold mb-6">Bantayehu Mandefro</h2>
          <p className="text-3xl text-orange-500 mb-6">Senior Software Engineer</p>
          <p className="max-w-3xl mx-auto text-lg text-gray-300">
            Skilled Software Engineer with extensive experience in API development, system integration, and fintech solutions.
          </p>
        </div>
      </section>

      {/* About / Professional Profile */}
      <section id="about" className="py-20">
        <div className="max-w-5xl mx-auto px-6">
          <h3 className="text-4xl font-bold mb-8 text-center">Professional Profile</h3>
          <div className="card text-lg leading-relaxed">
            I am a skilled Software Engineer with extensive experience in API development, system integration, 
            plugin development, mobile App development and web development. I have proven ability to lead 
            and implement complex solutions, particularly within the banking and financial technology sectors. 
            I have strong background in system administration, network configuration, and database management. 
            Adept at delivering innovative solutions that enhance operational efficiency.
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="py-20 bg-gray-900">
        <div className="max-w-5xl mx-auto px-6">
          <h3 className="text-4xl font-bold mb-12 text-center">Professional Experience</h3>

          {/* Awash Bank */}
          <div className="card mb-12">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h4 className="text-2xl font-bold">Software Engineer</h4>
                <p className="text-orange-500">Awash Bank</p>
              </div>
              <p className="text-gray-400">August 2022 – Present</p>
            </div>
            <ul className="space-y-4 text-gray-300">
              <li>• Lead API development and integration projects to enhance banking services and fintech partnerships.</li>
              <li>• Develop complex system like payment portal system and plugin development.</li>
              <li>• Successfully integrated several platforms with Awash Core banking system and Awash Birr Pro.</li>
              <li>• Built a Flutter-based mobile application for commerce, banking service and supply chain financing.</li>
            </ul>
          </div>

          {/* CNET */}
          <div className="card">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h4 className="text-2xl font-bold">System Administrator</h4>
                <p className="text-orange-500">CNET Software Technology</p>
              </div>
              <p className="text-gray-400">September 2021 – August 2022</p>
            </div>
            <ul className="space-y-3 text-gray-300">
              <li>• Managed ERP system administration and provided end-to-end support for enterprise software solutions.</li>
              <li>• Configured and maintained network infrastructure, including switches, routers, and modems.</li>
              <li>• Administered server systems and managed database configurations to ensure optimal performance and uptime.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Projects & Integrations */}
      <section id="projects" className="py-20">
        <div className="max-w-5xl mx-auto px-6">
          <h3 className="text-4xl font-bold mb-12 text-center">Core System Projects & Integrations</h3>

          <div className="space-y-10">
            <div className="card">
              <h4 className="text-xl font-bold mb-4">Payment Portal System</h4>
              <p className="text-gray-400 mb-4">Awash Bank</p>
              <p className="text-gray-300">
                Designed and developed a teller portal with <strong>20+ functional modules</strong> enabling bill payments, 
                transfers, and transaction monitoring.
              </p>
            </div>

            <div className="card">
              <h4 className="text-xl font-bold mb-4">Remittance APIs and Branch Portal</h4>
              <p className="text-gray-400 mb-4">Awash Bank</p>
              <p className="text-gray-300">
                Enabled cross-border financial services with enhanced UX for branch-level remittance processing.
              </p>
            </div>

            <div className="card">
              <h4 className="text-xl font-bold mb-4">Monetization API</h4>
              <p className="text-gray-400 mb-4">Awash Bank</p>
              <p className="text-gray-300">
                Developed monetization logic for processing and revenue tracking of incoming transactions.
              </p>
            </div>

            <div className="card">
              <h4 className="text-xl font-bold mb-4">Flutter Mobile Application</h4>
              <p className="text-gray-400 mb-4">Awash Bank</p>
              <p className="text-gray-300">
                Built a Flutter-based application for commerce, banking service and supply chain financing which allows customers to buy goods now and pay later, 
                transfer money, apply for loans, and perform any kind of transaction.
              </p>
            </div>
          </div>

          <div className="mt-16">
            <h4 className="text-2xl font-bold mb-6 text-center">Third-Party System Integrations</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-gray-300">
              <p>• Dangote Cement Integration</p>
              <p>• Wallet Microfinance Integration</p>
              <p>• eQUB Microfinance Integration</p>
              <p>• Derash Bill Payment Integration</p>
              <p>• Kacha Microfinance Integration</p>
              <p>• SolutionAe Remittance Integration</p>
              <p>• ETSwitch Integration</p>
              <p>• Brana Software Integration</p>
              <p>• YayaWallet Microfinance Integration</p>
              <p>• YagotPay Integration</p>
              <p>• Ethiotelecom Landasura Integration</p>
              <p>• Digital Equb Integration</p>
              <p>• StartPay Integration</p>
              <p>• Tripway Integration</p>
              <p>• Wallet to wallet integration via PSS</p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-20 bg-gray-900">
        <div className="max-w-6xl mx-auto px-6">
          <h3 className="text-4xl font-bold mb-12 text-center">Key Skills</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card">
              <h4 className="font-bold mb-4">Software Development</h4>
              <p className="text-gray-300">Expertise in developing and implementing robust software solutions.</p>
            </div>
            <div className="card">
              <h4 className="font-bold mb-4">API Development</h4>
              <p className="text-gray-300">Proficient in Spring Boot, ASP.NET Core MVC Web API, and WSO2.</p>
            </div>
            <div className="card">
              <h4 className="font-bold mb-4">Web Development</h4>
              <p className="text-gray-300">Advanced skills in ASP.NET Core MVC and React.js.</p>
            </div>
            <div className="card">
              <h4 className="font-bold mb-4">Mobile Development</h4>
              <p className="text-gray-300">Skilled in developing mobile apps using Flutter.</p>
            </div>
            <div className="card">
              <h4 className="font-bold mb-4">Database & System Admin</h4>
              <p className="text-gray-300">Database management, ERP configuration, network setup, and server administration.</p>
            </div>
            <div className="card">
              <h4 className="font-bold mb-4">Programming Languages</h4>
              <p className="text-gray-300">Java (Spring Boot), ASP.NET Core MVC, WSO2, Flutter, React JS</p>
            </div>
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h3 className="text-4xl font-bold mb-8">Education</h3>
          <div className="card inline-block max-w-2xl">
            <h4 className="text-2xl font-bold">Bachelor of Science (BSc) in Software Engineering</h4>
            <p className="text-orange-500 mt-3">Adigrat University</p>
            <p className="text-gray-400 mt-1">CGPA: 3.83</p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 bg-gray-900">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h3 className="text-4xl font-bold mb-10">Get In Touch</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <a href="mailto:bantayehuman@gmail.com" className="card p-10 hover:border-orange-500 flex flex-col items-center gap-4">
              <Mail size={40} className="text-orange-500" />
              <p>bantayehuman@gmail.com</p>
            </a>
            <a href="tel:+251941513286" className="card p-10 hover:border-orange-500 flex flex-col items-center gap-4">
              <Phone size={40} className="text-orange-500" />
              <p>+251 941 513 286</p>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}