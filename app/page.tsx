export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-xl font-bold text-slate-900 dark:text-white">
              Prabakaran
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#about" className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">About</a>
              <a href="#experience" className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Experience</a>
              <a href="#projects" className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Projects</a>
              <a href="#contact" className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-slate-900 dark:text-white mb-6">
            Hi, Im <span className="text-blue-600 dark:text-blue-400">Prabakaran</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 mb-8 max-w-3xl mx-auto">
            Experienced Flutter Developer specializing in crafting high-performance, cross-platform mobile applications
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#contact"
              className="px-8 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors font-medium"
            >
              Get In Touch
            </a>
            <a
              href="#projects"
              className="px-8 py-3 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-full border-2 border-slate-300 dark:border-slate-600 hover:border-blue-600 dark:hover:border-blue-400 transition-colors font-medium"
            >
              View Projects
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 md:p-12">
          <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">Profile</h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-8">
            Experienced Flutter developer specializing in crafting high-performance, cross-platform mobile applications. 
            Driven by clean code, seamless user experience, and a strong willingness to learn and adapt to new technologies.
          </p>
          
          <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-6 mt-12">Education</h3>
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-slate-700 dark:to-slate-600 rounded-xl p-6 mb-6">
            <h4 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
              Bachelor of Engineering in Electronics and Communication Engineering
            </h4>
            <p className="text-slate-600 dark:text-slate-300">2019 - 2023</p>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-12 text-center">Work Experience</h2>
        
        <div className="space-y-8">
          {/* Senior Flutter Developer */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 md:p-10 hover:shadow-2xl transition-shadow">
            <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
              <div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                  Senior Flutter Developer
                </h3>
                <p className="text-lg text-blue-600 dark:text-blue-400 font-semibold">
                  NEXTENTI PVT LTD, Hyderabad
                </p>
              </div>
              <span className="text-slate-600 dark:text-slate-300 mt-2 md:mt-0">April 2025 - Present</span>
            </div>
            <ul className="space-y-3 mt-6">
              <li className="flex items-start">
                <span className="text-blue-600 dark:text-blue-400 mr-3 mt-1">•</span>
                <span className="text-slate-600 dark:text-slate-300">
                  Led end-to-end development of the Nextenti healthcare staffing platform, enabling 10,000+ professionals to connect with organizations.
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 dark:text-blue-400 mr-3 mt-1">•</span>
                <span className="text-slate-600 dark:text-slate-300">
                  Executed intelligent job matching (skills, availability, location) that reduced hiring time by 40%.
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 dark:text-blue-400 mr-3 mt-1">•</span>
                <span className="text-slate-600 dark:text-slate-300">
                  Optimized UI/UX for mobile and tablet, improving user retention by 25%.
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 dark:text-blue-400 mr-3 mt-1">•</span>
                <span className="text-slate-600 dark:text-slate-300">
                  Enforced secure authentication and role-based access control, ensuring 100% HIPAA compliance.
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 dark:text-blue-400 mr-3 mt-1">•</span>
                <span className="text-slate-600 dark:text-slate-300">
                  Upgraded scalability with modular APIs, supporting onboarding of 1k+ healthcare institutions seamlessly.
                </span>
              </li>
            </ul>
          </div>

          {/* Product Engineer */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 md:p-10 hover:shadow-2xl transition-shadow">
            <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
              <div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                  Product Engineer (Flutter Developer)
                </h3>
                <p className="text-lg text-blue-600 dark:text-blue-400 font-semibold">
                  Smartail PVT LTD, Chennai
                </p>
              </div>
              <span className="text-slate-600 dark:text-slate-300 mt-2 md:mt-0">Oct 2024 - Mar 2025</span>
            </div>
            <ul className="space-y-3 mt-6">
              <li className="flex items-start">
                <span className="text-blue-600 dark:text-blue-400 mr-3 mt-1">•</span>
                <span className="text-slate-600 dark:text-slate-300">
                  Expanded features of the Nextenti platform, integrating Firebase (Auth, Firestore, Cloud Functions) for real-time updates, reducing app crashes by 30%.
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 dark:text-blue-400 mr-3 mt-1">•</span>
                <span className="text-slate-600 dark:text-slate-300">
                  Refined app performance and responsiveness, cutting load times by 40%.
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 dark:text-blue-400 mr-3 mt-1">•</span>
                <span className="text-slate-600 dark:text-slate-300">
                  Built additional modules for analytics and reporting, improving operational efficiency.
                </span>
              </li>
            </ul>
          </div>

          {/* Software Developer */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 md:p-10 hover:shadow-2xl transition-shadow">
            <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
              <div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                  Software Developer
                </h3>
                <p className="text-lg text-blue-600 dark:text-blue-400 font-semibold">
                  Nashi Informatics Solutions Pvt Ltd, Chennai
                </p>
              </div>
              <span className="text-slate-600 dark:text-slate-300 mt-2 md:mt-0">May 2023 - Sep 2024</span>
            </div>
            <ul className="space-y-3 mt-6">
              <li className="flex items-start">
                <span className="text-blue-600 dark:text-blue-400 mr-3 mt-1">•</span>
                <span className="text-slate-600 dark:text-slate-300">
                  Delivered cross-platform apps with smooth API integrations and 99.9% crash-free rate.
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 dark:text-blue-400 mr-3 mt-1">•</span>
                <span className="text-slate-600 dark:text-slate-300">
                  Improved UI/UX to increase customer satisfaction scores by 20%.
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 dark:text-blue-400 mr-3 mt-1">•</span>
                <span className="text-slate-600 dark:text-slate-300">
                  Applied efficient state management approaches (Provider/GetX), reducing bug reports by 35%.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-12 text-center">Projects</h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          {/* NEXTENTI Project */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-shadow">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
              NEXTENTI (Healthcare Staffing Platform)
            </h3>
            <p className="text-slate-600 dark:text-slate-300 mb-6">
              Developed a platform connecting healthcare professionals with organizations to streamline recruitment and enable flexible work opportunities.
            </p>
            <ul className="space-y-2">
              <li className="flex items-start">
                <span className="text-blue-600 dark:text-blue-400 mr-3 mt-1">•</span>
                <span className="text-slate-600 dark:text-slate-300 text-sm">
                  Executed intelligent job matching based on skills, preferences, and availability
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 dark:text-blue-400 mr-3 mt-1">•</span>
                <span className="text-slate-600 dark:text-slate-300 text-sm">
                  Optimized UI/UX for mobile and tablet with scalable architecture using GetX
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 dark:text-blue-400 mr-3 mt-1">•</span>
                <span className="text-slate-600 dark:text-slate-300 text-sm">
                  Enforced secure authentication and role-based access control, ensuring HIPAA compliance
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 dark:text-blue-400 mr-3 mt-1">•</span>
                <span className="text-slate-600 dark:text-slate-300 text-sm">
                  Upgraded system scalability with modular APIs, enabling seamless onboarding of 1k+ healthcare institutions
                </span>
              </li>
            </ul>
          </div>

          {/* Beauty Sleep Project */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-shadow">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
              Beauty Sleep (IoT-Integrated Smart Sleep System)
            </h3>
            <p className="text-slate-600 dark:text-slate-300 mb-6">
              Planned a smart sleep ecosystem integrating devices like smart beds, wearables, and sensors.
            </p>
            <ul className="space-y-2">
              <li className="flex items-start">
                <span className="text-blue-600 dark:text-blue-400 mr-3 mt-1">•</span>
                <span className="text-slate-600 dark:text-slate-300 text-sm">
                  Built a Flutter-based app to monitor sleep patterns, provide insights, and control IoT devices
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 dark:text-blue-400 mr-3 mt-1">•</span>
                <span className="text-slate-600 dark:text-slate-300 text-sm">
                  Applied real-time notifications and analytics, improving user engagement by 20%
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl shadow-xl p-8 md:p-12 text-center">
          <h2 className="text-4xl font-bold text-white mb-8">Get In Touch</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Im always open to discussing new opportunities and interesting projects.
          </p>
          <div className="flex flex-col md:flex-row justify-center items-center gap-6 text-white">
            <a
              href="tel:+916381617900"
              className="flex items-center gap-3 hover:text-blue-200 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span>+91 6381617900</span>
            </a>
            <a
              href="mailto:prabakaranm210@gmail.com"
              className="flex items-center gap-3 hover:text-blue-200 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span>prabakaranm210@gmail.com</span>
          </a>
          <a
              href="https://www.linkedin.com/in/prabakaranm210"
            target="_blank"
            rel="noopener noreferrer"
              className="flex items-center gap-3 hover:text-blue-200 transition-colors"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              <span>LinkedIn</span>
            </a>
          </div>
          <div className="mt-8 text-blue-100">
            <p>No 4/5, F3 First Floor, 1st Street, Telephone Colony, Adambakkam, Chennai</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-700 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-slate-600 dark:text-slate-400">
          <p>© {new Date().getFullYear()} Prabakaran. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
