"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Home,
  Music,
  Gamepad2,
  GraduationCap,
  FlaskConical,
  Tv,
  Building2,
  Plus,
  Search,
  MonitorPlay,
  Bell,
  Settings,
  Users,
  Mic,
  Headphones,
} from "lucide-react";

// Navigation items for left sidebar
const navItems = [
  { icon: Home, label: "Home", active: true },
  { icon: Music, label: "Music", active: false },
  { icon: Gamepad2, label: "Gaming", active: false },
  { icon: GraduationCap, label: "Education", active: false },
  { icon: FlaskConical, label: "Science & Tech", active: false },
  { icon: Tv, label: "Entertainment", active: false },
  { icon: Building2, label: "Student Hubs", active: false },
];

// Server icons
const servers = [
  { icon: "🎵", color: "bg-purple-500" },
  { icon: "🔥", color: "bg-orange-500" },
  { icon: "🚀", color: "bg-blue-500" },
  { icon: "💎", color: "bg-cyan-500" },
];

// Featured communities
const featuredCommunities = [
  {
    id: 1,
    title: "Virtual Reality",
    description: "A community for VR and novices alike, regular and friendly chat.",
    image: "https://images.unsplash.com/photo-1622979135225-d2ba269fb1bd?w=400&h=300&fit=crop",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop",
    onlineCount: "5,678",
    memberCount: "345,678",
  },
  {
    id: 2,
    title: "Game Play",
    description: "Always a new challenge. Great place to make new friends.",
    image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=400&h=300&fit=crop",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    onlineCount: "28,628",
    memberCount: "527,955",
  },
];

// Popular communities
const popularCommunities = [
  {
    id: 1,
    title: "3D Art",
    description: "A great place to discuss art.",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=300&fit=crop",
    memberCount: "345,678",
    icon: "🎨",
  },
  {
    id: 2,
    title: "NFT",
    description: "An NFT community so that everyone can share their NFTs.",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400&h=300&fit=crop",
    memberCount: "887,789",
    icon: "💎",
  },
];

// Recent add
const recentAdd = [
  {
    id: 1,
    title: "Tech Talk",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=300&h=200&fit=crop",
  },
  {
    id: 2,
    title: "Art Gallery",
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=300&h=200&fit=crop",
  },
  {
    id: 3,
    title: "Space Hub",
    image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=300&h=200&fit=crop",
  },
];

// New members
const newMembers = [
  {
    id: 1,
    name: "Anne Couture",
    time: "5 min ago",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
  },
  {
    id: 2,
    name: "Miriam Soleil",
    time: "20 min ago",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
  },
  {
    id: 3,
    name: "Marie Laval",
    time: "35 min ago",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
  },
  {
    id: 4,
    name: "Mark Morain",
    time: "40 min ago",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
  },
];

// Recent activity
const recentActivity = [
  {
    id: 1,
    user: "Hola Spine",
    action: "invited you to a channel",
    time: "2 min ago",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
  },
  {
    id: 2,
    user: "Eva Solain",
    action: "invited you to a chat",
    time: "20 min ago",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop",
  },
  {
    id: 3,
    user: "Pierre Ford",
    action: "started following you",
    time: "1 hour ago",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop",
  },
];

export default function HomePage() {
  const [activeNav, setActiveNav] = useState("Home");

  return (
    <div className="flex h-screen w-full bg-[#1a1a2e] overflow-hidden">
      {/* Far Left Sidebar - Server Icons */}
      <div className="w-[72px] glass-dark flex flex-col items-center py-4 gap-3 border-r border-white/10 flex-shrink-0">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center cursor-pointer hover:scale-105 transition-transform">
          <span className="text-2xl">🎵</span>
        </div>
        
        <div className="w-8 h-[2px] bg-white/20 rounded-full my-1" />
        
        {servers.map((server, index) => (
          <div
            key={index}
            className={`w-12 h-12 rounded-full ${server.color} flex items-center justify-center cursor-pointer hover:scale-105 transition-transform opacity-80 hover:opacity-100`}
          >
            <span className="text-xl">{server.icon}</span>
          </div>
        ))}
        
        <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center cursor-pointer hover:bg-white/20 transition-colors border-2 border-dashed border-white/30">
          <Plus className="w-5 h-5 text-white/60" />
        </div>
        
        {/* Audio Player at bottom */}
        <div className="mt-auto w-full px-2 pb-2">
          <div className="glass rounded-xl p-3 flex items-center gap-3">
            {/* User Avatar */}
            <Avatar className="w-8 h-8 flex-shrink-0">
              <AvatarImage src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop" />
              <AvatarFallback>SF</AvatarFallback>
            </Avatar>
            
            {/* Audio Wave Visualizer */}
            <div className="flex-1 h-8 flex items-center justify-center overflow-hidden">
              <div className="audio-wave-compact">
                {[...Array(30)].map((_, i) => (
                  <span 
                    key={i} 
                    style={{ 
                      animationDelay: `${i * 0.03}s`,
                      height: `${4 + Math.random() * 20}px`
                    }} 
                  />
                ))}
              </div>
            </div>
            
            {/* Control Buttons */}
            <div className="flex items-center gap-1 flex-shrink-0">
              <button className="p-1.5 rounded-lg hover:bg-white/10 transition-colors">
                <Mic className="w-4 h-4 text-cyan-400" />
              </button>
              <button className="p-1.5 rounded-lg hover:bg-white/10 transition-colors">
                <Headphones className="w-4 h-4 text-cyan-400" />
              </button>
              <button className="p-1.5 rounded-lg hover:bg-white/10 transition-colors">
                <Users className="w-4 h-4 text-cyan-400" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Left Sidebar - Navigation */}
      <div className="w-[260px] glass-dark flex flex-col border-r border-white/10 flex-shrink-0">
        <div className="p-4">
          <h2 className="text-white/90 font-semibold text-lg mb-4">Explore</h2>
          <nav className="space-y-1">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => setActiveNav(item.label)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                  activeNav === item.label
                    ? "bg-white/20 text-white"
                    : "text-white/60 hover:bg-white/10 hover:text-white/90"
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="text-sm font-medium">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Bar */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-white/10 glass flex-shrink-0">
          <div className="flex-1 max-w-xl">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
              <Input
                placeholder="Explore"
                className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-white/40 focus:border-purple-500/50 h-10"
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
              <MonitorPlay className="w-5 h-5 text-white/70" />
            </button>
            <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors relative">
              <Bell className="w-5 h-5 text-white/70" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-pink-500 rounded-full" />
            </button>
            <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
              <Settings className="w-5 h-5 text-white/70" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <ScrollArea className="flex-1">
          <div className="p-6 space-y-8">
            {/* Hero Banner */}
            <div className="relative h-48 rounded-2xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600/90 via-pink-500/90 to-cyan-500/90" />
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=400&fit=crop')] bg-cover bg-center opacity-30 mix-blend-overlay" />
              <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-8">
                <h1 className="text-3xl font-bold text-white mb-2">
                  Find Your Community
                </h1>
                <p className="text-xl text-white/90">on Daccord</p>
              </div>
            </div>

            {/* Featured Community */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-white">Featured Community</h2>
                <button className="text-sm text-white/60 hover:text-white transition-colors">
                  See all
                </button>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {featuredCommunities.map((community) => (
                  <div
                    key={community.id}
                    className="group relative rounded-2xl overflow-hidden cursor-pointer h-48"
                  >
                    <div className="absolute inset-0">
                      <img
                        src={community.image}
                        alt={community.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                    </div>
                    <div className="relative z-10 p-4 h-full flex flex-col justify-end">
                      <div className="flex items-start gap-3">
                        <Avatar className="w-12 h-12 border-2 border-white/20 flex-shrink-0">
                          <AvatarImage src={community.avatar} />
                          <AvatarFallback>{community.title[0]}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-white text-lg">{community.title}</h3>
                          <p className="text-sm text-white/70 line-clamp-2 mt-1">
                            {community.description}
                          </p>
                          <div className="flex items-center gap-4 mt-3 text-xs text-white/60">
                            <span className="flex items-center gap-1">
                              <div className="w-2 h-2 rounded-full bg-green-400" />
                              {community.onlineCount} Online
                            </span>
                            <span className="flex items-center gap-1">
                              <Users className="w-3 h-3" />
                              {community.memberCount} Members
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Popular Right Now */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-white">Popular Right Now</h2>
                <button className="text-sm text-white/60 hover:text-white transition-colors">
                  See all
                </button>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {popularCommunities.map((community) => (
                  <div
                    key={community.id}
                    className="glass-card rounded-2xl p-4 flex gap-4 cursor-pointer hover:bg-white/5 transition-colors"
                  >
                    <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                      <img
                        src={community.image}
                        alt={community.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500/30 to-pink-500/30 flex items-center justify-center mb-2 border border-white/10">
                        <span className="text-xl">{community.icon}</span>
                      </div>
                      <h3 className="font-semibold text-white">{community.title}</h3>
                      <p className="text-sm text-white/60 line-clamp-2 mt-1">
                        {community.description}
                      </p>
                      <div className="flex items-center gap-1 mt-2 text-xs text-white/50">
                        <Users className="w-3 h-3" />
                        {community.memberCount} Members
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Recent Add */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-white">Recent Add</h2>
                <button className="text-sm text-white/60 hover:text-white transition-colors">
                  See all
                </button>
              </div>
              <div className="grid grid-cols-3 gap-4">
                {recentAdd.map((item) => (
                  <div
                    key={item.id}
                    className="group relative rounded-xl overflow-hidden cursor-pointer aspect-video"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-3">
                      <h3 className="font-medium text-white text-sm">{item.title}</h3>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </ScrollArea>
      </div>

      {/* Right Sidebar */}
      <div className="w-[300px] glass-dark border-l border-white/10 flex flex-col flex-shrink-0">
        <ScrollArea className="flex-1">
          <div className="p-4 space-y-6">
            {/* User Profile */}
            <div className="text-center">
              <div className="relative inline-block">
                <div className="w-28 h-28 mx-auto rounded-full p-1 gradient-border">
                  <Avatar className="w-full h-full">
                    <AvatarImage src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop" />
                    <AvatarFallback>SF</AvatarFallback>
                  </Avatar>
                </div>
                <div className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-green-500 border-2 border-[#1a1a2e]" />
              </div>
              <h3 className="mt-4 font-semibold text-white text-lg">Sophie Fortune</h3>
              <p className="text-sm text-white/50">@sophiefortune</p>
            </div>

            {/* New Members */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-sm font-medium text-white/80">New Members</h4>
                <button className="text-xs text-white/50 hover:text-white transition-colors">
                  See all
                </button>
              </div>
              <div className="space-y-2">
                {newMembers.map((member) => (
                  <div
                    key={member.id}
                    className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={member.avatar} />
                      <AvatarFallback>{member.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <h5 className="text-sm font-medium text-white truncate">
                        {member.name}
                      </h5>
                      <p className="text-xs text-white/50">{member.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-sm font-medium text-white/80">Recent Activity</h4>
                <button className="text-xs text-white/50 hover:text-white transition-colors">
                  See all
                </button>
              </div>
              <div className="space-y-2">
                {recentActivity.map((activity) => (
                  <div
                    key={activity.id}
                    className="flex items-start gap-3 p-2 rounded-xl hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    <Avatar className="w-10 h-10 flex-shrink-0">
                      <AvatarImage src={activity.avatar} />
                      <AvatarFallback>{activity.user[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-white/90 leading-snug">
                        <span className="font-medium text-white">{activity.user}</span>{" "}
                        {activity.action}
                      </p>
                      <p className="text-xs text-white/50 mt-0.5">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollArea>

        {/* Bottom Controls */}
        <div className="p-4 border-t border-white/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Avatar className="w-8 h-8">
                <AvatarImage src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop" />
                <AvatarFallback>SF</AvatarFallback>
              </Avatar>
              <span className="text-sm text-white/80 font-medium">sophiefortune</span>
            </div>
            <div className="flex items-center gap-1">
              <button className="p-2 rounded-lg hover:bg-white/10 transition-colors">
                <Mic className="w-4 h-4 text-white/60" />
              </button>
              <button className="p-2 rounded-lg hover:bg-white/10 transition-colors">
                <Headphones className="w-4 h-4 text-white/60" />
              </button>
              <button className="p-2 rounded-lg hover:bg-white/10 transition-colors">
                <Settings className="w-4 h-4 text-white/60" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
