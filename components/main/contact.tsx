"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { submitContactForm } from "@/app/actions/contact";
import { countryCodes } from "@/constants/countryCodes";
import { CornerButton } from "@/components/sub/corner-button";

export const Contact = () => {
  const [showMessage, setShowMessage] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  useEffect(() => {
    
    const timer = setTimeout(() => {
      setShowMessage(true);
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const rawWhatsapp = formData.get("whatsapp") as string;
    const countryCode = formData.get("countryCode") as string;
    const subject = formData.get("subject") as string;
    const message = formData.get("message") as string;

    const whatsapp = countryCode + rawWhatsapp;
    formData.set("whatsapp", whatsapp);

    // Validation: Phone must start with + and have 10-15 digits (ignoring spaces)
    const phoneRegex = /^\+[0-9]{10,15}$/;
    if (!phoneRegex.test(whatsapp.replace(/\s+/g, ''))) {
      alert("Please enter a valid WhatsApp number with country code (e.g., +919876543210)");
      setStatus("idle");
      return;
    }

    // Validation: Prevent purely numeric local parts like 1234@gmail.com
    const localPart = email.split('@')[0].toLowerCase();
    const domainPart = email.split('@')[1]?.toLowerCase();
    
    // Check for purely numeric, purely repeating characters (e.g. aaaa@), or common dummy words
    const isRepeating = /^(.)\\1+$/.test(localPart); // matches 'aaaa', '1111'
    const isNumeric = /^[0-9]+$/.test(localPart);
    const dummyWords = ['test', 'dummy', 'fake', 'example', 'asdf', 'qwer', 'zxcv', '1234', 'admin', 'user', 'hello', 'mail', 'email'];
    const isDummyWord = dummyWords.some(word => localPart === word || localPart.startsWith('test') || localPart.startsWith('dummy'));
    const dummyDomains = ['example.com', 'test.com', 'dummy.com', 'fake.com'];
    
    if (isRepeating || isNumeric || isDummyWord || dummyDomains.includes(domainPart)) {
      alert("Please enter a real, personal email address. Dummy/test emails are not allowed.");
      setStatus("idle");
      return;
    }

    // Validation: Enforce message length
    if (message.length > 100) {
      alert("Message cannot exceed 100 characters.");
      setStatus("idle");
      return;
    }

    try {
      const data = await submitContactForm(formData);
      
      if (data.success) {
        setStatus("success");
        setTimeout(() => {
          setStatus("idle");
          setIsOpen(false);
        }, 3000);
      } else {
        console.error("Error:", data);
        setStatus("idle");
        alert("Error: " + (data.message || "Something went wrong. Please try again."));
      }
    } catch (error) {
      console.error("Error submitting form", error);
      setStatus("idle");
      alert("Something went wrong. Please check your connection.");
    }
  };

  return (
    <>
      <div className="fixed bottom-8 right-8 z-[100] flex flex-col items-end gap-4">
        
        <AnimatePresence>
          {showMessage && !isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              style={{ transformOrigin: "bottom right" }}
              className="bg-[#0f0b29]/90 border border-[#7042f850] shadow-[0_0_20px_rgba(112,66,248,0.2)] rounded-2xl rounded-br-none px-5 py-3 backdrop-blur-md"
            >
              <p className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 font-bold text-sm whitespace-nowrap">
                Hey! want to connect?
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        
        <button 
          onClick={() => {
            setIsOpen(true);
            setShowMessage(false);
          }}
          className="w-16 h-16 rounded-full button-primary flex items-center justify-center hover:scale-110 transition-transform shadow-[0_0_20px_rgba(112,66,248,0.4)] relative group"
          onMouseEnter={() => !isOpen && setShowMessage(true)}
        >
          <motion.span 
            animate={{ rotate: [0, 14, -8, 14, -4, 10, 0, 0, 0, 0, 0] }}
            transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
            style={{ transformOrigin: "70% 70%" }}
            className="text-3xl"
          >
            👋
          </motion.span>
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-[600px] z-[101]"
            >
              <div className="moving-border-container rounded-[20px] overflow-hidden w-full">
                <div className="moving-border-gradient opacity-50" />
                <div className="moving-border-content flex-col! items-stretch! justify-start! bg-[#030014]/95 backdrop-blur-xl p-8 rounded-[20px] w-full shadow-[0_0_30px_rgba(112,66,248,0.15)] max-h-[85vh] overflow-y-auto scrollbar-hidden">
                  
                  <div className="flex justify-between items-center mb-6 w-full">
                    <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
                      Send a Message
                    </h2>
                    <button 
                      onClick={() => setIsOpen(false)}
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>

                  {status === "success" ? (
                    <div className="flex flex-col items-center justify-center h-[350px] gap-4 w-full">
                      <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(34,197,94,0.3)]">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-10 h-10 text-green-400">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        </svg>
                      </div>
                      <h3 className="text-2xl font-bold text-white">Message Sent!</h3>
                      <p className="text-gray-400 text-center">
                        Thanks for reaching out. I'll get back to you as soon as possible.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="flex flex-col gap-5 w-full">
                      <div className="flex flex-col gap-2">
                        <label htmlFor="name" className="text-sm font-medium text-gray-300">Name</label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          placeholder="Rahul Kumar"
                          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-gray-500 focus:outline-hidden focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                        />
                      </div>

                      <div className="flex flex-col gap-2">
                        <label htmlFor="email" className="text-sm font-medium text-gray-300">Email</label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          placeholder="rahul@example.com"
                          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-gray-500 focus:outline-hidden focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                        />
                      </div>

                      <div className="flex flex-col gap-2">
                        <label htmlFor="whatsapp" className="text-sm font-medium text-gray-300">WhatsApp Number</label>
                        <div className="flex gap-2">
                          <select
                            name="countryCode"
                            defaultValue="+91"
                            className="bg-white/5 border border-white/10 rounded-lg px-2 py-3 text-white focus:outline-hidden focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all w-[120px]"
                          >
                            {countryCodes.map((c, i) => (
                              <option key={i} value={c.code} className="bg-[#0f0b29] text-white">
                                {c.code} ({c.name})
                              </option>
                            ))}
                          </select>
                          <input
                            type="tel"
                            id="whatsapp"
                            name="whatsapp"
                            required
                            pattern="^[0-9\s]{5,15}$"
                            title="Please enter a valid phone number (digits only)"
                            placeholder="98765 43210"
                            className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-gray-500 focus:outline-hidden focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                          />
                        </div>
                      </div>

                      <div className="flex flex-col gap-2">
                        <label htmlFor="subject" className="text-sm font-medium text-gray-300">Subject for message</label>
                        <input
                          type="text"
                          id="subject"
                          name="subject"
                          required
                          placeholder="Project Inquiry"
                          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-gray-500 focus:outline-hidden focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                        />
                      </div>

                      <div className="flex flex-col gap-2">
                        <label htmlFor="message" className="text-sm font-medium text-gray-300">Your Message</label>
                        <textarea
                          id="message"
                          name="message"
                          required
                          maxLength={100}
                          rows={4}
                          placeholder="Tell me about your project... (max 100 characters)"
                          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-gray-500 focus:outline-hidden focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all resize-none"
                        />
                      </div>

                      <CornerButton
                        type="submit"
                        disabled={status === "submitting"}
                        className="w-full mt-2 font-bold"
                        accentColor="#06b6d4"
                      >
                        {status === "submitting" ? (
                          <span className="flex items-center gap-2 justify-center">
                            <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Sending...
                          </span>
                        ) : (
                          "Send Message"
                        )}
                      </CornerButton>
                    </form>
                  )}

                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
