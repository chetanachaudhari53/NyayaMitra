import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import api from "../utils/api";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setSetstats] = useState({ conversations: 12, connections: 4, documents: 3 });

  const isAdmin = user?.role === "admin";
  const isLawyer = user?.role === "lawyer";

  const cards = isAdmin
    ? [
        { title: "Admin Portal", desc: "Manage and approve lawyer requests", icon: "🔧", link: "/admin", grad: "from-orange-500/20 to-transparent" },
        { title: "Legal AI", desc: "Test the AI legal consultant", icon: "⚖️", link: "/chat", grad: "from-blue-500/20 to-transparent" },
        { title: "About", desc: "Information about NyayaMitra", icon: "ℹ️", link: "/about", grad: "from-emerald-500/20 to-transparent" }
      ]
    : isLawyer 
    ? [
        { title: "My Requests", desc: "Manage client connection requests", icon: "🤝", link: "/connections", grad: "from-orange-500/20 to-transparent" },
        { title: "Client Chat", desc: "Communicate with your clients", icon: "💬", link: "/chat", grad: "from-blue-500/20 to-transparent" },
        { title: "About NyayaMitra", desc: "Learn more about our mission", icon: "ℹ️", link: "/about", grad: "from-emerald-500/20 to-transparent" }
      ]
    : [
        { title: "Legal Assistant", desc: "AI-powered legal consultation", icon: "⚖️", link: "/chat", grad: "from-orange-500/20 to-transparent" },
        { title: "Find a Lawyer", desc: "Verified legal professionals", icon: "👨‍⚖️", link: "/lawyers", grad: "from-blue-500/20 to-transparent" },
        { title: "Connections", desc: "Ongoing lawyer interactions", icon: "🤝", link: "/connections", grad: "from-emerald-500/20 to-transparent" }
      ];

  return (
    <div className="min-h-screen bg-black pt-24 pb-12 px-6">
      <div className="container mx-auto max-w-6xl">
        <header className="mb-12">
          <h1 className="text-4xl font-black text-white tracking-tighter">
            Welcome, <span className="text-gradient-saffron">{user?.name?.split(' ')[0]}</span>
          </h1>
          <p className="text-gray-400 mt-1 font-bold uppercase tracking-widest text-[10px]">{isAdmin ? "Admin Console" : isLawyer ? "Lawyer Panel" : "Command Center Overview"}</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            { label: "Consultations", value: stats.conversations, icon: "💬" },
            { label: "Connections", value: stats.connections, icon: "🔗" },
            { label: "Documents", value: stats.documents, icon: "📁" },
          ].map((stat, i) => (
            <div key={i} className="bg-gray-900 border border-gray-800 p-6 rounded-3xl flex items-center justify-between shadow-xl">
              <div>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{stat.label}</p>
                <p className="text-3xl font-black text-white">{stat.value}</p>
              </div>
              <div className="text-2xl opacity-50">{stat.icon}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, i) => (
            <Link key={i} to={card.link} className="group">
              <div className={`bg-gradient-to-br ${card.grad} bg-gray-900 border border-gray-800 p-8 rounded-[32px] h-full transition-all group-hover:border-orange-500/50 group-hover:-translate-y-1 shadow-2xl`}>
                <div className="text-4xl mb-6">{card.icon}</div>
                <h3 className="text-xl font-black text-white mb-2">{card.title}</h3>
                <p className="text-gray-400 text-sm font-medium leading-relaxed mb-6">{card.desc}</p>
                <div className="text-orange-400 font-black text-xs uppercase tracking-widest">Execute <span>→</span></div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
