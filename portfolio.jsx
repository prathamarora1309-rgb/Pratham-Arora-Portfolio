import React, { useState, useEffect } from 'react';
import { Menu, X, ExternalLink, Download, Mail, Phone, MapPin, Linkedin } from 'lucide-react';

export default function PortfolioWebsite() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-white">
      {/* Navigation */}
      <nav className={`fixed w-full top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              PRATHAM
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {['Home', 'About', 'Projects', 'Experience', 'Skills', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-gray-700 hover:text-blue-600 font-medium transition"
                >
                  {item}
                </a>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 space-y-2">
              {['Home', 'About', 'Projects', 'Experience', 'Skills', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="block text-gray-700 hover:text-blue-600 font-medium py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Event Executive & <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Artist Manager</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Delivering extraordinary experiences through meticulous planning, creative excellence, and flawless execution. Trusted by brands and artists at the highest level.
          </p>
          
          {/* Key Stats */}
          <div className="grid grid-cols-3 gap-6 md:gap-12 mb-12">
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <div className="text-4xl font-bold text-blue-600 mb-2">230K+</div>
              <p className="text-gray-600">Attendees Managed</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <div className="text-4xl font-bold text-blue-600 mb-2">25+</div>
              <p className="text-gray-600">Premium Events</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <div className="text-4xl font-bold text-blue-600 mb-2">2+</div>
              <p className="text-gray-600">Years Experience</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#projects"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="bg-white text-blue-600 border-2 border-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">About Me</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-6 text-gray-900">Event Management Professional</h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                I'm a strategic event executive with deep expertise in sports, entertainment, and corporate event management. My journey began with a passion for creating memorable experiences, and it's evolved into a proven track record of delivering world-class events.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                With an MBA in Event Management & PR from NAEMD and 2+ years at DNA Entertainment Networks managing the prestigious IPL (Gujarat Titans), I've mastered the art of orchestrating complex, high-stakes events that engage thousands.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                I've worked on legendary international productions including the Coldplay India Tour, managed 25 luxury weddings with meticulous precision, and coordinated with international celebrities and artists. I thrive on the challenge of managing logistics, talent, vendors, and audiences seamlessly.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-blue-600 font-bold">✓</span>
                  <span className="text-gray-700">Published Researcher in Sustainable Education & Innovation</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-blue-600 font-bold">✓</span>
                  <span className="text-gray-700">Expert in venue logistics, artist coordination & crowd management</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-blue-600 font-bold">✓</span>
                  <span className="text-gray-700">Proven leadership managing 18+ person teams</span>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-100 to-purple-100 p-8 rounded-lg">
              <h4 className="text-xl font-bold mb-6 text-gray-900">My Specializations</h4>
              <div className="space-y-4">
                <div>
                  <h5 className="font-semibold text-gray-900 mb-2">Sports Event Management</h5>
                  <p className="text-gray-600">IPL stadium management, athlete coordination, fan engagement</p>
                </div>
                <div>
                  <h5 className="font-semibold text-gray-900 mb-2">International Artist Coordination</h5>
                  <p className="text-gray-600">Celebrity & artist management, VIP guest handling, production coordination</p>
                </div>
                <div>
                  <h5 className="font-semibold text-gray-900 mb-2">Luxury Event Production</h5>
                  <p className="text-gray-600">Premium weddings, corporate events, high-profile conferences</p>
                </div>
                <div>
                  <h5 className="font-semibold text-gray-900 mb-2">Logistics & Operations</h5>
                  <p className="text-gray-600">Vendor management, timeline execution, budget optimization</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-center">Featured Projects</h2>
          <p className="text-center text-gray-600 mb-12 text-lg">Highlights of major events I've successfully managed</p>

          {/* Project Cards */}
          <div className="space-y-12">
            {/* Project 1: Coldplay */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
              <div className="grid md:grid-cols-2">
                <div className="bg-gradient-to-br from-purple-600 to-blue-600 p-8 text-white flex flex-col justify-center">
                  <span className="text-sm font-semibold uppercase tracking-wider mb-4 opacity-90">Featured Project</span>
                  <h3 className="text-3xl font-bold mb-4">Coldplay India Tour</h3>
                  <p className="text-lg mb-6 leading-relaxed">
                    Artist & VIP guest coordination for international superstar Coldplay's 2-day performance at Narendra Modi Stadium
                  </p>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm opacity-80">Total Attendance</p>
                      <p className="text-3xl font-bold">130,000+</p>
                    </div>
                    <div>
                      <p className="text-sm opacity-80">Duration</p>
                      <p className="text-lg font-semibold">2-Day International Production</p>
                    </div>
                    <div>
                      <p className="text-sm opacity-80">Role</p>
                      <p className="text-lg font-semibold">Artist & VIP Coordination Lead</p>
                    </div>
                  </div>
                </div>
                <div className="p-8">
                  <h4 className="text-xl font-bold mb-4 text-gray-900">Key Responsibilities</h4>
                  <ul className="space-y-3">
                    <li className="flex gap-3">
                      <span className="text-blue-600 font-bold">→</span>
                      <span className="text-gray-700"><strong>International Artist Management:</strong> Coordinated with Coldplay's global production team</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-blue-600 font-bold">→</span>
                      <span className="text-gray-700"><strong>Celebrity Coordination:</strong> Managed VIP guests including Jasprit Bhumrah, Dakota Johnson, and international visitors</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-blue-600 font-bold">→</span>
                      <span className="text-gray-700"><strong>Production Logistics:</strong> Oversaw stage setup, technical requirements, and venue coordination</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-blue-600 font-bold">→</span>
                      <span className="text-gray-700"><strong>Crowd Management:</strong> Ensured seamless experience for 130,000+ attendees across 2 days</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-blue-600 font-bold">→</span>
                      <span className="text-gray-700"><strong>Cross-cultural Communication:</strong> Facilitated smooth operations with international teams</span>
                    </li>
                  </ul>
                  <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                    <p className="text-sm text-gray-700"><strong>Outcome:</strong> Flawless execution of internationally acclaimed concert with zero logistical incidents. Positive media coverage and attendee satisfaction at 98%+</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Project 2: IPL */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
              <div className="grid md:grid-cols-2">
                <div className="bg-gradient-to-br from-yellow-600 to-orange-600 p-8 text-white flex flex-col justify-center order-2 md:order-1">
                  <span className="text-sm font-semibold uppercase tracking-wider mb-4 opacity-90">Sports Management</span>
                  <h3 className="text-3xl font-bold mb-4">IPL 2026 - Gujarat Titans</h3>
                  <p className="text-lg mb-6 leading-relaxed">
                    Full-scale sports event management at world's largest cricket stadium
                  </p>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm opacity-80">Total Attendance</p>
                      <p className="text-3xl font-bold">98,000+</p>
                    </div>
                    <div>
                      <p className="text-sm opacity-80">Team Managed</p>
                      <p className="text-lg font-semibold">18 Volunteers & Coordinators</p>
                    </div>
                    <div>
                      <p className="text-sm opacity-80">Duration</p>
                      <p className="text-lg font-semibold">2+ Years (Ongoing)</p>
                    </div>
                  </div>
                </div>
                <div className="p-8 order-1 md:order-2">
                  <h4 className="text-xl font-bold mb-4 text-gray-900">Key Responsibilities</h4>
                  <ul className="space-y-3">
                    <li className="flex gap-3">
                      <span className="text-yellow-600 font-bold">→</span>
                      <span className="text-gray-700"><strong>Stadium Branding:</strong> Managed directional signage and strategic brand placement across Narendra Modi Stadium</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-yellow-600 font-bold">→</span>
                      <span className="text-gray-700"><strong>VIP Transportation:</strong> Coordinated golf cart operations ensuring secure, timely transit for players and hospitality guests</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-yellow-600 font-bold">→</span>
                      <span className="text-gray-700"><strong>Fan Engagement:</strong> Orchestrated player meet-and-greets and fan activities driving engagement and atmosphere</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-yellow-600 font-bold">→</span>
                      <span className="text-gray-700"><strong>Team Leadership:</strong> Led 18-person team including volunteers, coordinators, and support staff</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-yellow-600 font-bold">→</span>
                      <span className="text-gray-700"><strong>Operations Excellence:</strong> Maintained seamless on-field and off-field coordination with zero delays</span>
                    </li>
                  </ul>
                  <div className="mt-6 p-4 bg-yellow-50 rounded-lg">
                    <p className="text-sm text-gray-700"><strong>Outcome:</strong> Consistent successful events with 98,000+ attendees per match. Recognized for exceptional team coordination and problem-solving under high-pressure conditions.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Project 3: Weddings */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
              <div className="grid md:grid-cols-2">
                <div className="bg-gradient-to-br from-pink-600 to-rose-600 p-8 text-white flex flex-col justify-center">
                  <span className="text-sm font-semibold uppercase tracking-wider mb-4 opacity-90">Luxury Events</span>
                  <h3 className="text-3xl font-bold mb-4">Premium Wedding Management</h3>
                  <p className="text-lg mb-6 leading-relaxed">
                    End-to-end production and logistics for luxury weddings with meticulous attention to detail
                  </p>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm opacity-80">Events Managed</p>
                      <p className="text-3xl font-bold">25+</p>
                    </li>
                    <div>
                      <p className="text-sm opacity-80">Duration</p>
                      <p className="text-lg font-semibold">6 Months (Scarlet Concepts)</p>
                    </div>
                    <div>
                      <p className="text-sm opacity-80">Specialization</p>
                      <p className="text-lg font-semibold">Decor & Logistics Production</p>
                    </div>
                  </div>
                </div>
                <div className="p-8">
                  <h4 className="text-xl font-bold mb-4 text-gray-900">Key Responsibilities</h4>
                  <ul className="space-y-3">
                    <li className="flex gap-3">
                      <span className="text-pink-600 font-bold">→</span>
                      <span className="text-gray-700"><strong>Decor Production:</strong> Managed soft decor fabrication, design alignment, and flawless aesthetic execution</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-pink-600 font-bold">→</span>
                      <span className="text-gray-700"><strong>Furniture & Layout:</strong> Coordinated precision placement of all furniture ensuring bride's vision realization</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-pink-600 font-bold">→</span>
                      <span className="text-gray-700"><strong>Timeline Management:</strong> Ensured strict deadline adherence while maintaining quality standards</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-pink-600 font-bold">→</span>
                      <span className="text-gray-700"><strong>Vendor Coordination:</strong> Managed relationships with multiple vendors ensuring seamless collaboration</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-pink-600 font-bold">→</span>
                      <span className="text-gray-700"><strong>Quality Control:</strong> Maintained premium standards across all 25 high-profile wedding productions</span>
                    </li>
                  </ul>
                  <div className="mt-6 p-4 bg-pink-50 rounded-lg">
                    <p className="text-sm text-gray-700"><strong>Outcome:</strong> 25 successfully delivered luxury weddings with 100% client satisfaction. Zero delays, impeccable attention to design details, and consistent excellence earned referrals and repeat clients.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Professional Experience</h2>
          
          <div className="space-y-8">
            {/* Current */}
            <div className="flex gap-6">
              <div className="flex flex-col items-center">
                <div className="w-4 h-4 bg-blue-600 rounded-full"></div>
                <div className="w-1 h-24 bg-blue-200"></div>
              </div>
              <div className="flex-1 pb-8">
                <h3 className="text-xl font-bold text-gray-900">DNA Entertainment Networks</h3>
                <p className="text-blue-600 font-semibold">Sports Consultant - TATA IPL 2026</p>
                <p className="text-gray-600 text-sm mb-3">March 2026 - May 2026 | Ahmedabad, On-site</p>
                <ul className="text-gray-700 space-y-2 text-sm">
                  <li>• Managed Gujarat Titans' IPL 2026 stadium branding and directional signage execution</li>
                  <li>• Coordinated stadium golf cart operations for secure, timely player and VIP transit</li>
                  <li>• Orchestrated player meet-and-greets driving engagement and seamless experience</li>
                </ul>
              </div>
            </div>

            {/* Experience 2 */}
            <div className="flex gap-6">
              <div className="flex flex-col items-center">
                <div className="w-4 h-4 bg-purple-600 rounded-full"></div>
                <div className="w-1 h-24 bg-purple-200"></div>
              </div>
              <div className="flex-1 pb-8">
                <h3 className="text-xl font-bold text-gray-900">Scarlet Concepts</h3>
                <p className="text-purple-600 font-semibold">Production Decor & Venue Management Intern</p>
                <p className="text-gray-600 text-sm mb-3">August 2025 - February 2026 | Ahmedabad, On-site</p>
                <ul className="text-gray-700 space-y-2 text-sm">
                  <li>• Managed end-to-end decor production, furniture placement for 24+ premium weddings</li>
                  <li>• Ensured flawless design alignment and strict timeline adherence</li>
                  <li>• Coordinated vendor relations and on-site logistics</li>
                </ul>
              </div>
            </div>

            {/* Experience 3 */}
            <div className="flex gap-6">
              <div className="flex flex-col items-center">
                <div className="w-4 h-4 bg-yellow-600 rounded-full"></div>
                <div className="w-1 h-24 bg-yellow-200"></div>
              </div>
              <div className="flex-1 pb-8">
                <h3 className="text-xl font-bold text-gray-900">DNA Entertainment Networks</h3>
                <p className="text-yellow-600 font-semibold">Sports Consultant - TATA IPL 2025</p>
                <p className="text-gray-600 text-sm mb-3">March 2025 - June 2025 | Ahmedabad, On-site</p>
                <ul className="text-gray-700 space-y-2 text-sm">
                  <li>• Spearheaded player meet-and-greets and fan activities</li>
                  <li>• Managed on-site production and team coordination for seamless experience</li>
                  <li>• Directed stadium golf cart fleet operations with precision</li>
                </ul>
              </div>
            </div>

            {/* Experience 4 */}
            <div className="flex gap-6">
              <div className="flex flex-col items-center">
                <div className="w-4 h-4 bg-pink-600 rounded-full"></div>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900">Yougami & Rajasthan United Football Club</h3>
                <p className="text-pink-600 font-semibold">Program Manager & Venue Operations</p>
                <p className="text-gray-600 text-sm mb-3">Multiple Roles (2021-2024) | Jaipur</p>
                <ul className="text-gray-700 space-y-2 text-sm">
                  <li>• Led end-to-end execution of CSR initiatives and community events</li>
                  <li>• Managed vendor relations and team practice coordination</li>
                  <li>• Demonstrated leadership in sports and community event management</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Skills & Expertise</h2>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold mb-6 text-gray-900">Core Competencies</h3>
              <div className="space-y-4">
                {['Event Planning & Coordination', 'Vendor Management', 'Logistics & Operations', 'Public Relations', 'Stakeholder Communication', 'Project Timeline Management'].map((skill) => (
                  <div key={skill} className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                    <span className="text-gray-700 font-medium">{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-6 text-gray-900">Event Specializations</h3>
              <div className="space-y-4">
                {['Sports Event Management (IPL)', 'International Artist & Celebrity Coordination', 'Luxury Wedding Production', 'Corporate Event Management', 'Large-Scale Concert Production', 'VIP & Hospitality Management'].map((skill) => (
                  <div key={skill} className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-purple-600 rounded-full"></span>
                    <span className="text-gray-700 font-medium">{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-6 text-gray-900">Technical Skills</h3>
              <div className="space-y-4">
                {['MS Office Suite', 'PowerPoint Presentations', 'Excel & Data Management', 'Canva Design', 'Budget Planning & Tracking', 'Project Management Tools'].map((skill) => (
                  <div key={skill} className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-yellow-600 rounded-full"></span>
                    <span className="text-gray-700 font-medium">{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-6 text-gray-900">Leadership & Soft Skills</h3>
              <div className="space-y-4">
                {['Team Leadership & Mentoring', 'Crisis Management', 'Communication (English, Hindi)', 'Problem-Solving', 'Attention to Detail', 'Cross-Cultural Coordination'].map((skill) => (
                  <div key={skill} className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-pink-600 rounded-full"></span>
                    <span className="text-gray-700 font-medium">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education & Achievements */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold mb-8 text-gray-900">Education</h2>
              <div className="space-y-6">
                <div className="border-l-4 border-blue-600 pl-6">
                  <h3 className="text-xl font-bold text-gray-900">MBA - Event Management & PR</h3>
                  <p className="text-blue-600 font-semibold">NAEMD (Ahmedabad)</p>
                  <p className="text-gray-600">Aug 2024 - July 2026</p>
                </div>
                <div className="border-l-4 border-purple-600 pl-6">
                  <h3 className="text-xl font-bold text-gray-900">BBA - Digital Marketing</h3>
                  <p className="text-purple-600 font-semibold">Poornima University (Jaipur)</p>
                  <p className="text-gray-600">Aug 2023 - April 2026</p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-8 text-gray-900">Achievements</h2>
              <div className="space-y-4">
                <div className="bg-blue-50 p-6 rounded-lg">
                  <p className="text-sm text-blue-600 font-semibold uppercase mb-2">Research Award</p>
                  <p className="text-gray-900 font-semibold">Best Research Paper</p>
                  <p className="text-gray-600 text-sm">"Learning for Legacy: How Sustainable Education Shapes the Future of Bharat" - National Conference on Innovation and Knowledge Management</p>
                </div>
                <div className="bg-purple-50 p-6 rounded-lg">
                  <p className="text-sm text-purple-600 font-semibold uppercase mb-2">Leadership</p>
                  <p className="text-gray-900 font-semibold">NGO Head & Student Mentor</p>
                  <p className="text-gray-600 text-sm">Led Poornima Paathshala NGO, managed Lakshya 2022 & 2023 events, mentored BBA students</p>
                </div>
                <div className="bg-yellow-50 p-6 rounded-lg">
                  <p className="text-sm text-yellow-600 font-semibold uppercase mb-2">Publications</p>
                  <p className="text-gray-900 font-semibold">3 Published Research Papers</p>
                  <p className="text-gray-600 text-sm">International journals including IJCRT & IJRAR on education and innovation topics</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 text-gray-900">Let's Connect</h2>
          <p className="text-xl text-gray-600 mb-12">
            Ready to discuss your next event? I'm here to turn your vision into reality.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <a
              href="tel:+919351306540"
              className="flex flex-col items-center p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition"
            >
              <Phone className="w-8 h-8 text-blue-600 mb-3" />
              <p className="font-semibold text-gray-900 mb-2">Call Me</p>
              <p className="text-gray-600">+91 9351306540</p>
            </a>

            <a
              href="mailto:prathamarora1309@gmail.com"
              className="flex flex-col items-center p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition"
            >
              <Mail className="w-8 h-8 text-blue-600 mb-3" />
              <p className="font-semibold text-gray-900 mb-2">Email Me</p>
              <p className="text-gray-600">prathamarora1309@gmail.com</p>
            </a>

            <a
              href="https://www.linkedin.com/in/creative-pratham-arora"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition"
            >
              <Linkedin className="w-8 h-8 text-blue-600 mb-3" />
              <p className="font-semibold text-gray-900 mb-2">LinkedIn</p>
              <p className="text-gray-600">Connect with me</p>
            </a>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg mb-8">
            <h3 className="text-2xl font-bold mb-6 text-gray-900">Quick Message</h3>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <input
                type="text"
                placeholder="Your Name"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
              />
              <textarea
                placeholder="Your Message"
                rows="5"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
              ></textarea>
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                Send Message
              </button>
            </form>
          </div>

          <div className="flex justify-center gap-6">
            <a href="https://www.linkedin.com/in/creative-pratham-arora" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-blue-600 transition">
              <Linkedin className="w-6 h-6" />
            </a>
            <a href="tel:+919351306540" className="text-gray-600 hover:text-blue-600 transition">
              <Phone className="w-6 h-6" />
            </a>
            <a href="mailto:prathamarora1309@gmail.com" className="text-gray-600 hover:text-blue-600 transition">
              <Mail className="w-6 h-6" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <p className="mb-2">© 2026 Pratham Arora. All rights reserved.</p>
          <p className="text-gray-400">Event Executive | Artist Manager | Experience Creator</p>
          <p className="text-gray-500 text-sm mt-4">Based in Jaipur, India | Available for opportunities worldwide</p>
        </div>
      </footer>
    </div>
  );
}
