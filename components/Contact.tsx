import React from 'react';
import { SectionId } from '../types';
import { Mail, MapPin, ArrowRight } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id={SectionId.CONTACT} className="py-24 bg-gradient-to-b from-black to-[#080808]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16">
          
          {/* Left: Info */}
          <div>
            <h2 className="text-5xl font-bold text-white mb-6 leading-tight">
              Let's build <br /> <span className="text-gray-600">something crazy.</span>
            </h2>
            <p className="text-gray-400 text-lg mb-12 max-w-md">
              I'm always coding something new. Whether it's a game, a website, or an AI experiment, let's talk about it!
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gray-900 flex items-center justify-center text-brand-teal">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-mono">EMAIL ME</p>
                  <a href="mailto:khang.devx@example.com" className="text-white text-lg hover:text-brand-purple transition-colors">khang.devx@example.com</a>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gray-900 flex items-center justify-center text-brand-purple">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-mono">BASE</p>
                  <p className="text-white text-lg">Ho Chi Minh City, Vietnam</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="bg-[#0f0f0f] p-8 rounded-2xl border border-gray-800">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="name" className="block text-sm font-mono text-gray-500 mb-2">NAME</label>
                <input 
                  type="text" 
                  id="name" 
                  className="w-full bg-[#050505] border border-gray-800 rounded-lg p-3 text-white focus:border-brand-purple focus:outline-none transition-colors"
                  placeholder="Your Name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-mono text-gray-500 mb-2">EMAIL</label>
                <input 
                  type="email" 
                  id="email" 
                  className="w-full bg-[#050505] border border-gray-800 rounded-lg p-3 text-white focus:border-brand-purple focus:outline-none transition-colors"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-mono text-gray-500 mb-2">MESSAGE</label>
                <textarea 
                  id="message" 
                  rows={4}
                  className="w-full bg-[#050505] border border-gray-800 rounded-lg p-3 text-white focus:border-brand-purple focus:outline-none transition-colors"
                  placeholder="What should we build?"
                ></textarea>
              </div>
              <button className="w-full bg-brand-teal text-black font-bold py-4 rounded-lg hover:bg-white transition-colors flex justify-center items-center gap-2 group">
                Send Message
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>

        </div>

        <div className="mt-24 pt-8 border-t border-gray-900 flex flex-col md:flex-row justify-between items-center text-gray-600 text-sm">
          <p>&copy; 2024 KhangDevx. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;