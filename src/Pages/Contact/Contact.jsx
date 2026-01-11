import React from 'react';
import { MapPin, Phone, Mail, Send, MessageSquare, ArrowRight } from 'lucide-react';

const Contact = () => {
  return (
    <div className="w-full pt-32 pb-20 px-6 md:px-16 text-white relative overflow-hidden font-sans">
      
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-blue-900/20 rounded-full blur-[120px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-20">
          <p className="text-blue-500 font-bold tracking-[0.2em] uppercase text-xs mb-4">Start Your Journey</p>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-6">
            GET IN <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-white">TOUCH.</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto font-light">
            Whether you have questions about memberships, personal training, or just want to say hello, our team is ready to help you crush your goals.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          
          {/* Left Column: Contact Info */}
          <div className="lg:col-span-5 space-y-12">
            
            {/* Info Cards */}
            <div className="space-y-8">
              {/* Address */}
              <div className="flex items-start gap-5 group">
                <div className="w-12 h-12 bg-[#1a1f2e] rounded-xl flex items-center justify-center text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300 shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Headquarters</h3>
                  <p className="text-gray-400 leading-relaxed">
                    123 Fitness Boulevard, <br />
                    Los Angeles, CA 90012
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-5 group">
                <div className="w-12 h-12 bg-[#1a1f2e] rounded-xl flex items-center justify-center text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300 shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Phone</h3>
                  <p className="text-gray-400 leading-relaxed mb-1">+1 (555) 123-4567</p>
                  <p className="text-xs text-blue-500 uppercase font-bold tracking-wider">Mon-Fri 8am-8pm</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-5 group">
                <div className="w-12 h-12 bg-[#1a1f2e] rounded-xl flex items-center justify-center text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300 shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Email</h3>
                  <p className="text-gray-400 leading-relaxed">support@ufcgym.com</p>
                  <p className="text-gray-400 leading-relaxed">careers@ufcgym.com</p>
                </div>
              </div>
            </div>

            {/* Stylized Map Card */}
            <div className="w-full h-64 rounded-3xl overflow-hidden relative group border border-white/10">
              <img 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&auto=format&fit=crop&q=80" 
                alt="Map Background" 
                className="w-full h-full object-cover opacity-40 group-hover:opacity-60 group-hover:scale-105 transition-all duration-700 grayscale" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
              <div className="absolute bottom-6 left-6">
                <button className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-white hover:text-blue-500 transition-colors">
                  View on Google Maps <ArrowRight size={16} />
                </button>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#0a0a0a] border border-white/5 rounded-[2rem] p-8 md:p-12 shadow-2xl relative overflow-hidden">
              {/* Subtle Form Glow */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

              <h3 className="text-3xl font-bold mb-8 flex items-center gap-3">
                <MessageSquare className="text-blue-500" /> 
                Send a Message
              </h3>

              <form className="space-y-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">First Name</label>
                    <input 
                      type="text" 
                      placeholder="John"
                      className="w-full bg-[#151515] border border-gray-800 text-white rounded-xl px-5 py-4 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder-gray-600"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Last Name</label>
                    <input 
                      type="text" 
                      placeholder="Doe"
                      className="w-full bg-[#151515] border border-gray-800 text-white rounded-xl px-5 py-4 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder-gray-600"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="john@example.com"
                    className="w-full bg-[#151515] border border-gray-800 text-white rounded-xl px-5 py-4 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder-gray-600"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Subject</label>
                  <select className="w-full bg-[#151515] border border-gray-800 text-gray-400 rounded-xl px-5 py-4 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all appearance-none cursor-pointer">
                    <option>Membership Inquiry</option>
                    <option>Personal Training</option>
                    <option>General Support</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Message</label>
                  <textarea 
                    rows="4"
                    placeholder="How can we help you?"
                    className="w-full bg-[#151515] border border-gray-800 text-white rounded-xl px-5 py-4 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder-gray-600 resize-none"
                  ></textarea>
                </div>

                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-900/20 hover:shadow-blue-600/40 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2">
                  Send Message <Send size={18} />
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;