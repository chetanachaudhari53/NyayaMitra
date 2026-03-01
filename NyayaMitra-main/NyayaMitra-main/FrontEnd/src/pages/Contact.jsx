import React, { useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";

export default function Contact() {
  const { getContent } = useLanguage();
  return (
    <div className="min-h-screen bg-black pt-32 pb-20 px-6 text-white">
      <div className="container mx-auto max-w-5xl">
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <h1 className="text-5xl font-black mb-8 tracking-tighter">Support <span className="text-gradient-saffron">Center</span></h1>
            <p className="text-gray-400 text-lg mb-12">Connect with our dedicated support team for technical assistance or platform inquiries.</p>
            <div className="space-y-6">
              <div className="p-6 bg-gray-900 border border-gray-800 rounded-2xl flex items-center gap-4">
                <span className="text-2xl">✉️</span>
                <div><p className="text-[10px] font-black text-gray-400 uppercase">Email</p><p className="font-bold">support@nyayamitra.in</p></div>
              </div>
            </div>
          </div>
          <div className="bg-gray-900 border border-gray-800 p-10 rounded-[40px] shadow-2xl text-white">
            <form className="space-y-6">
              <input placeholder="Full Name" className="w-full px-5 py-4 bg-black border border-gray-800 rounded-2xl outline-none focus:border-orange-500 text-white" />
              <input type="email" placeholder="Email Address" className="w-full px-5 py-4 bg-black border border-gray-800 rounded-2xl outline-none focus:border-orange-500 text-white" />
              <textarea placeholder="Message" rows="4" className="w-full px-5 py-4 bg-black border border-gray-800 rounded-2xl outline-none focus:border-orange-500 resize-none text-white"></textarea>
              <button className="w-full py-4 bg-gradient-saffron text-black font-black rounded-2xl transition hover:scale-105">SEND MESSAGE</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
