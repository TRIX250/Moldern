"use client";

import { useState } from "react";
import { Search, Send, User, MoreVertical, Phone, Video, Info, MessageSquare } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const mockChats = [
    {
        id: 1,
        user: "Jean-Pierre Mugisha",
        avatar: "https://i.pravatar.cc/100?img=33",
        role: "Real Estate Agent",
        lastMsg: "Is the villa still available for viewing?",
        time: "10:30 AM",
        unread: 2,
        online: true,
        messages: [
            { id: 1, sender: "Jean-Pierre", text: "Hello! Thank you for inquiring about the Kibagabaga villa.", time: "10:25 AM" },
            { id: 2, sender: "Me", text: "Hi Jean-Pierre, yes I'd like to schedule a visit this weekend.", time: "10:28 AM" },
            { id: 3, sender: "Jean-Pierre", text: "Perfect. Does Saturday at 2 PM work for you?", time: "10:30 AM" },
        ]
    },
    {
        id: 2,
        user: "Divine Umutoni",
        avatar: "https://i.pravatar.cc/100?img=44",
        role: "Property Owner",
        lastMsg: "I've sent the title deed copies to your email.",
        time: "Yesterday",
        unread: 0,
        online: false,
        messages: []
    },
    {
        id: 3,
        user: "Kagame Developments",
        avatar: "https://i.pravatar.cc/100?img=55",
        role: "Real Estate Group",
        lastMsg: "New apartment listings in Nyarutarama!",
        time: "Feb 24",
        unread: 0,
        online: true,
        messages: []
    }
];

export default function MessagesPage() {
    const [selectedChat, setSelectedChat] = useState(mockChats[0]);
    const [msgInput, setMsgInput] = useState("");

    return (
        <div className="h-[calc(100vh-8rem)] flex flex-col md:flex-row gap-6">
            {/* Sidebar / Chat List */}
            <div className="w-full md:w-80 flex flex-col gap-6">
                <div>
                    <h1 className="text-3xl font-black tracking-tight mb-2">Messages</h1>
                    <p className="text-muted-foreground font-medium text-sm italic">Direct communication with agents & owners.</p>
                </div>

                <div className="relative group">
                    <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                        <Search size={18} className="text-muted-foreground group-focus-within:text-primary transition-colors" />
                    </div>
                    <input
                        type="text"
                        placeholder="Search conversations..."
                        className="w-full bg-muted/50 border-none rounded-2xl py-3.5 pl-12 pr-4 text-sm font-bold focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                </div>

                <div className="flex-1 overflow-y-auto space-y-3 pr-2 scrollbar-hide">
                    {mockChats.map((chat) => (
                        <button
                            key={chat.id}
                            onClick={() => setSelectedChat(chat)}
                            className={`w-full text-left p-4 rounded-3xl flex items-center gap-4 transition-all ${selectedChat.id === chat.id
                                ? "bg-primary text-primary-foreground shadow-xl shadow-primary/20 scale-[1.02]"
                                : "bg-card hover:bg-muted border border-border"
                                }`}
                        >
                            <div className="relative shrink-0">
                                <div className="w-12 h-12 rounded-2xl overflow-hidden border-2 border-background shadow-md">
                                    <Image src={chat.avatar} alt={chat.user} width={48} height={48} className="object-cover" />
                                </div>
                                {chat.online && (
                                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-blue-500 border-2 border-background rounded-full" />
                                )}
                            </div>
                            <div className="min-w-0 flex-1">
                                <div className="flex justify-between items-start mb-0.5">
                                    <h3 className="font-black text-sm truncate">{chat.user}</h3>
                                    <span className={`text-[10px] uppercase font-black tracking-widest ${selectedChat.id === chat.id ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                                        {chat.time}
                                    </span>
                                </div>
                                <p className={`text-xs truncate font-medium ${selectedChat.id === chat.id ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                                    {chat.lastMsg}
                                </p>
                            </div>
                            {chat.unread > 0 && selectedChat.id !== chat.id && (
                                <div className="bg-primary text-white text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-lg">
                                    {chat.unread}
                                </div>
                            )}
                        </button>
                    ))}
                </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 bg-card rounded-[3rem] border border-border shadow-sm flex flex-col overflow-hidden">
                {/* Chat Header */}
                <div className="p-6 border-b border-border flex items-center justify-between bg-white/50 backdrop-blur-md">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl overflow-hidden shadow-xl">
                            <Image src={selectedChat.avatar} alt={selectedChat.user} width={48} height={48} />
                        </div>
                        <div>
                            <h2 className="font-black text-lg tracking-tight">{selectedChat.user}</h2>
                            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">{selectedChat.role}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <button className="p-3 bg-muted/50 rounded-xl text-muted-foreground hover:bg-primary hover:text-white transition-all">
                            <Phone size={18} />
                        </button>
                        <button className="p-3 bg-muted/50 rounded-xl text-muted-foreground hover:bg-primary hover:text-white transition-all">
                            <Video size={18} />
                        </button>
                        <button className="p-3 bg-muted/50 rounded-xl text-muted-foreground">
                            <MoreVertical size={18} />
                        </button>
                    </div>
                </div>

                {/* Messages Container */}
                <div className="flex-1 overflow-y-auto p-8 space-y-6 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-opacity-5">
                    <div className="flex justify-center mb-8">
                        <span className="bg-muted px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-muted-foreground">Today</span>
                    </div>

                    {selectedChat.messages.length > 0 ? (
                        selectedChat.messages.map((msg) => (
                            <motion.div
                                key={msg.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className={`flex ${msg.sender === "Me" ? "justify-end" : "justify-start"}`}
                            >
                                <div className={`max-w-[70%] group`}>
                                    <div className={`p-4 rounded-3xl font-medium text-sm shadow-sm ${msg.sender === "Me"
                                        ? "bg-primary text-primary-foreground rounded-tr-none"
                                        : "bg-muted text-foreground rounded-tl-none border border-border"
                                        }`}>
                                        {msg.text}
                                    </div>
                                    <span className={`text-[10px] font-black uppercase tracking-tighter mt-1 block opacity-50 ${msg.sender === "Me" ? "text-right" : "text-left"}`}>
                                        {msg.time}
                                    </span>
                                </div>
                            </motion.div>
                        ))
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-center p-12 opacity-40">
                            <MessageSquare size={60} className="mb-4 text-primary" />
                            <h3 className="text-xl font-bold mb-2">No messages yet</h3>
                            <p className="text-sm font-medium">Start a conversation with {selectedChat.user.split(' ')[0]} today.</p>
                        </div>
                    )}
                </div>

                {/* Chat Input */}
                <div className="p-6 bg-white/50 backdrop-blur-md border-t border-border">
                    <form
                        onSubmit={(e) => { e.preventDefault(); setMsgInput(""); }}
                        className="flex items-center gap-4 bg-muted/50 p-2 rounded-2xl border border-transparent focus-within:border-primary/20 focus-within:bg-white transition-all duration-300"
                    >
                        <input
                            type="text"
                            placeholder="Type your message here..."
                            value={msgInput}
                            onChange={(e) => setMsgInput(e.target.value)}
                            className="flex-1 bg-transparent border-none focus:ring-0 text-sm font-bold px-4"
                        />
                        <button
                            type="submit"
                            className="bg-primary text-white p-3.5 rounded-xl shadow-lg shadow-primary/30 hover:scale-105 active:scale-95 transition-all"
                        >
                            <Send size={20} />
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
