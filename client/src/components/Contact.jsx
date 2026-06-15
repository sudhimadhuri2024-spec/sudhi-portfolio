import { useState } from "react";
import axios from "axios";

function Contact() {
  const [data, setData] = useState({
    name: "",
    email: "",
    message: ""
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await axios.post(
        "http://localhost:5000/api/contact",
        data
      );
      alert(response.data.message);
      setData({
        name: "",
        email: "",
        message: ""
      });
    } catch (error) {
      console.log(error);
      alert("Error sending message");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="min-h-screen py-20 px-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 opacity-95"></div>
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
      
      {/* Animated gradient orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
            Get In Touch
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-400 mx-auto mb-6"></div>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Have a project in mind? I'd love to hear about it. Send me a message and I'll get back to you soon.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 lg:gap-20 max-w-6xl mx-auto px-4 lg:px-8">

          {/* Contact Info Side */}
          <div className="space-y-8">
            <div className="glass p-8 rounded-2xl backdrop-blur-lg bg-white/10 border border-white/20 shadow-2xl transform hover:scale-105 transition-all duration-300">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-purple-500 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white">Email Me</h3>
                  <p className="text-gray-300">sudhimadhuri2024@gmail.com</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white">Location</h3>
                  <p className="text-gray-300">Andhra pradesh,India</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-red-500 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white">Follow Me</h3>
                  <div className="flex gap-3 mt-2">
                    <a href="#" className="text-gray-300 hover:text-cyan-400 transition-colors">GitHub</a>
                    <a href="#" className="text-gray-300 hover:text-cyan-400 transition-colors">LinkedIn</a>
                    <a href="#" className="text-gray-300 hover:text-cyan-400 transition-colors">Twitter</a>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative quote */}
            <div className="glass p-6 rounded-2xl backdrop-blur-lg bg-white/5 border border-white/10 text-center">
              <p className="text-gray-300 italic">"Code is like humor. When you have to explain it, it's bad."</p>
              <p className="text-cyan-400 text-sm mt-2">- Cory House</p>
            </div>
          </div>

          {/* Contact Form Side */}
          <form onSubmit={handleSubmit} className="glass p-8 rounded-2xl backdrop-blur-lg bg-white/10 border border-white/20 shadow-2xl space-y-6">
            <div className="relative group">
              <input
                type="text"
                name="name"
                placeholder=" "
                value={data.name}
                onChange={handleChange}
                required
                className="w-full p-4 pt-6 rounded-xl bg-white/5 border border-white/20 text-white placeholder-transparent focus:outline-none focus:border-cyan-400 transition-all peer"
              />
              <label className="absolute left-4 top-4 text-gray-400 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-xs peer-focus:text-cyan-400 ">
                Your Name
              </label>
            </div>

            <div className="relative group">
              <input
                type="email"
                name="email"
                placeholder=" "
                value={data.email}
                onChange={handleChange}
                required
                className="w-full p-4 pt-6 rounded-xl bg-white/5 border border-white/20 text-white placeholder-transparent focus:outline-none focus:border-cyan-400 transition-all peer"
              />
              <label className="absolute left-4 top-4 text-gray-400 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-xs peer-focus:text-cyan-400">
                Email Address
              </label>
            </div>

            <div className="relative group">
              <textarea
                name="message"
                placeholder=" "
                value={data.message}
                onChange={handleChange}
                required
                rows="5"
                className="w-full p-4 pt-6 rounded-xl bg-white/5 border border-white/20 text-white placeholder-transparent focus:outline-none focus:border-cyan-400 transition-all peer resize-none"
              ></textarea>
              <label className="absolute left-4 top-4 text-gray-400 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-xs peer-focus:text-cyan-400">
                Your Message
                
              </label>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="relative w-full bg-gradient-to-r from-cyan-500 to-purple-500 p-4 rounded-xl font-semibold text-white overflow-hidden group transition-all duration-300 hover:scale-105 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                    </svg>
                  </>
                )}
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </form>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .glass {
          animation: fadeInUp 0.6s ease-out;
        }
        
        .delay-1000 {
          animation-delay: 1s;
        }
      `}</style>
    </section>
  );
}

export default Contact;