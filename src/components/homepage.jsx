import React from 'react';
import {motion} from 'motion/react';
import {
  BookOpen,
  Users,
  BarChart2,
  CheckCircle,
  Clock,
  MessageSquare,
  Star,
  MapPin,
  Mail,
  Phone,
} from 'lucide-react';



const featureCards = [
  {
    icon: MessageSquare,
    title: 'Daily Live Speaking Practice',
    description: 'Connect with certified tutors for real-time, one-on-one speaking sessions, just like the real test.',
    color: 'bg-indigo-100 text-indigo-600',
  },
  {
    icon: Clock,
    title: 'Full-Length Mock Tests',
    description: 'Attempt timed, full-length simulations of the IELTS exam under actual test conditions with detailed feedback.',
    color: 'bg-green-100 text-green-600',
  },
  {
    icon: BarChart2,
    title: 'AI-Powered Band Score Analysis',
    description: 'Get instant, objective band scores for your writing and speaking tasks using our advanced AI algorithm.',
    color: 'bg-yellow-100 text-yellow-600',
  },
  {
    icon: CheckCircle,
    title: 'Curated Study Materials',
    description: 'Access a library of proven strategies, grammar guides, and official practice questions for all modules.',
    color: 'bg-rose-100 text-rose-600',
  },
];

const testimonials = [
  {
    name: 'Aisha K.',
    score: 'Band 7.5',
    review: "The speaking sessions were a game-changer. My tutor helped me fix subtle errors I didn't even know I was making. Highly recommend!",
  },
  {
    name: 'Raj S.',
    score: 'Band 8.0',
    review: 'The AI scoring for my writing was incredibly accurate. It gave me the confidence I needed going into the final exam. Excellent platform!',
  },
  {
    name: 'Emily C.',
    score: 'Band 7.0',
    review: 'The mock tests are tough, which is a good thing! It made the actual IELTS feel easy. Thank you to the whole team!',
  },
];

const navLinks = [
  { name: 'Courses', href: '#courses' },
  { name: 'Features', href: '#features' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'Contact', href: '#contact' },
];




const HeroSection = () => (
  <header className="relative overflow-hidden bg-white dark:bg-gray-900">
  <div className="absolute inset-0 -z-10">
    <div className="absolute -top-40 -right-32 h-[600px] w-[900px] rounded-[48px] rotate-[-12deg] bg-emerald-500/90 blur-[2px]" />
    <div className="absolute top-40 right-0 h-[520px] w-[820px] rounded-[48px] rotate-[-12deg] bg-emerald-400/70" />
    <div className="absolute -bottom-40 -left-32 h-[420px] w-[620px] rounded-[48px] rotate-[8deg] bg-emerald-100" />
  </div>

  <div className="relative max-w-7xl mx-auto px-6 sm:px-8 py-24 flex flex-col items-center text-center">
  
    <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-900 dark:text-white leading-snug">
      Great Tutors. <span className="text-emerald-600">Right Results!</span>
    </h1>
    <h2 className="mt-2 text-2xl sm:text-4xl text-gray-800 dark:text-gray-200">
      Get <span className="text-emerald-600 font-bold">Desired Score</span> in{" "}
      <span className="font-semibold">IELTS Exam</span>
    </h2>

    {/* CTA Button */}
    <motion.a
      href="#book"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="mt-8 inline-block bg-emerald-600 text-white text-lg font-semibold px-8 py-3 rounded-full shadow-lg hover:bg-emerald-700 transition"
    >
      Book Online Session
    </motion.a>

  
    <div className="mt-16 relative flex items-center justify-center">
    
      <div className="hidden md:flex flex-col gap-8 absolute left-0 md:-left-20">
        <img
          src="https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=150&q=60"
          alt="Student 1"
          className="h-24 w-24 rounded-full object-cover border-4 border-white shadow-md"
        />
        <img
          src="https://images.unsplash.com/photo-1743327595893-f9eb22e04c01?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Student 2"
          className="h-20 w-20 rounded-full object-cover border-4 border-white shadow-md"
        />
      </div>

      {/* Main Image */}
      <div className="rounded-[2rem] overflow-hidden shadow-2xl w-[90%] sm:w-[70%]">
        <img
          src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=900&q=80"
          alt="Students group"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right small circles */}
      <div className="hidden md:flex flex-col gap-8 absolute right-0 md:-right-20">
        <img
          src="https://images.unsplash.com/photo-1552058544-f2b08422138a?auto=format&fit=crop&w=150&q=60"
          alt="Student 3"
          className="h-24 w-24 rounded-full object-cover border-4 border-white shadow-md"
        />
        <img
          src="https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=150&q=60"
          alt="Student 4"
          className="h-20 w-20 rounded-full object-cover border-4 border-white shadow-md"
        />
      </div>
    </div>
  </div>
</header>
);

const FeatureSection = () => (
  <section id="features" className="py-16 sm:py-24 bg-white dark:bg-gray-900">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center">
        <h2 className="text-base text-emerald-600 font-semibold tracking-wide uppercase">
          Why Choose Us
        </h2>
        <p className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 dark:text-white">
          The Smartest Way to Prepare
        </p>
      </div>
      
      {/* Feature Cards Grid */}
      <div className="mt-12 grid gap-8 lg:grid-cols-4 md:grid-cols-2">
        {featureCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <div
              key={index}
              className="p-6 border border-gray-100 dark:border-gray-800 rounded-xl shadow-lg hover:shadow-xl transition duration-300 transform hover:-translate-y-1 bg-white dark:bg-gray-800"
            >
              <div className={`flex items-center justify-center h-12 w-12 rounded-full ${card.color.replace('indigo','emerald')}`}>
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-xl font-bold text-gray-900 dark:text-white">{card.title}</h3>
              <p className="mt-3 text-base text-gray-500 dark:text-gray-300">{card.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

const TestimonialSection = () => (
  <section id="testimonials" className="py-16 sm:py-24 bg-emerald-50 dark:bg-gray-900">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center">
        <h2 className="text-base text-emerald-600 font-semibold tracking-wide uppercase">
          Success Stories
        </h2>
        <p className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 dark:text-white">
          Hear From Our Successful Students
        </p>
      </div>

      {/* Testimonials Grid */}
      <div className="mt-12 grid gap-8 lg:grid-cols-3 md:grid-cols-2">
        {testimonials.map((testimonial, index) => (
          <div
            key={index}
            className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-xl border-t-4 border-emerald-600"
          >
            <div className="flex items-center mb-4">
              {/* Star Rating */}
              <div className="flex text-yellow-400 mr-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-current" />
                ))}
              </div>
              <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">{testimonial.score}</p>
            </div>
            
            <p className="text-gray-700 dark:text-gray-300 italic leading-relaxed">
              "{testimonial.review}"
            </p>
            
            <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
              <p className="text-base font-semibold text-gray-900 dark:text-white">{testimonial.name}</p>
              <p className="text-sm text-emerald-600">Verified Student</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer id="contact" className="bg-gray-900 text-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
        
        {/* Logo & About */}
        <div className="col-span-2 md:col-span-2">
          <div className="flex items-center mb-4">
            <BookOpen className="h-6 w-6 text-emerald-400 mr-2" />
            <span className="text-2xl font-extrabold">IELTS Pro</span>
          </div>
          <p className="text-gray-400 text-sm">
            Empowering students worldwide to achieve their English language proficiency goals.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold mb-4 text-white">Quick Links</h4>
          <ul className="space-y-3">
            {navLinks.map(link => (
              <li key={link.name}>
                <a href={link.href} className="text-sm text-gray-400 hover:text-emerald-400 transition duration-150">
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h4 className="text-lg font-semibold mb-4 text-white">Resources</h4>
          <ul className="space-y-3">
            <li><a href="#" className="text-sm text-gray-400 hover:text-emerald-400">Blog</a></li>
            <li><a href="#" className="text-sm text-gray-400 hover:text-emerald-400">FAQ</a></li>
            <li><a href="#" className="text-sm text-gray-400 hover:text-emerald-400">Privacy Policy</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-lg font-semibold mb-4 text-white">Contact Us</h4>
          <ul className="space-y-3">
            <li className="flex items-center">
              <MapPin className="h-4 w-4 text-emerald-400 mr-2 flex-shrink-0" />
              <span className="text-sm text-gray-400">123 Prep St, Global City</span>
            </li>
            <li className="flex items-center">
              <Mail className="h-4 w-4 text-emerald-400 mr-2 flex-shrink-0" />
              <a href="mailto:info@ieltspro.com" className="text-sm text-gray-400 hover:text-emerald-400">info@ieltspro.com</a>
            </li>
            <li className="flex items-center">
              <Phone className="h-4 w-4 text-emerald-400 mr-2 flex-shrink-0" />
              <a href="tel:+1234567890" className="text-sm text-gray-400 hover:text-emerald-400">+1 (234) 567-890</a>
            </li>
          </ul>
        </div>

      </div>

      <div className="mt-12 border-t border-gray-800 pt-8 text-center">
        <p className="text-sm text-gray-500">
          &copy; {new Date().getFullYear()} IELTS Pro. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

// --- MAIN PAGE COMPONENT ---

const IELTSHomePage = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 font-sans antialiased">
      <main>
        <HeroSection />
        <FeatureSection />
        <TestimonialSection />
      </main>
      <Footer />
    </div>
  );
};

export default IELTSHomePage;