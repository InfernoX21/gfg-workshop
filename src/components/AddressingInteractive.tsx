import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Laptop, Cpu, Network, Router, Globe, Server, FileText, Smartphone,
  ShieldAlert, Settings, HelpCircle, Check, ArrowRight, RefreshCw, Key, Play
} from 'lucide-react';

// ==========================================
// SLIDE 8: How Data Travels Flowchart
// ==========================================
export const DataTravelsFlowchart: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const hops = [
    { id: 0, label: "Your Laptop", desc: "You type google.com. App compiles HTTP GET packet.", icon: Laptop, color: "text-emerald-400" },
    { id: 1, label: "Your NIC", desc: "NIC frames the data and converts digital bits to electrical voltage pulses.", icon: Cpu, color: "text-blue-400" },
    { id: 2, label: "Local Switch", desc: "The switch reads MAC address headers and forwards frames strictly to your router.", icon: Network, color: "text-purple-400" },
    { id: 3, label: "Home Router", desc: "Your router translates local IP (NAT), wraps in external IP, and finds ISP route.", icon: Router, color: "text-amber-400" },
    { id: 4, label: "Your ISP", desc: "Internet Service Provider routes data through central city trunk lines.", icon: Globe, color: "text-pink-400" },
    { id: 5, label: "The Internet", desc: "High-speed lasers shot across transoceanic fiber backbones globally.", icon: Globe, color: "text-indigo-400" },
    { id: 6, label: "Google Server", desc: "Google processes your request and prepares to bounce a reply packet back!", icon: Server, color: "text-red-400" }
  ];

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isPlaying) {
      interval = setInterval(() => {
        setActiveStep((prev) => {
          if (prev === hops.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 2500);
    } else if (interval) {
      clearInterval(interval);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying]);

  return (
    <div className="w-full h-full flex flex-col justify-between p-4">
      <div className="flex justify-between items-center mb-2">
        <div className="flex gap-2">
          <button
            onClick={() => {
              setIsPlaying(true);
              if (activeStep === hops.length - 1) setActiveStep(0);
            }}
            disabled={isPlaying}
            className="bg-emerald-500 hover:bg-emerald-600 disabled:bg-emerald-800 text-slate-950 font-bold font-sans text-xs px-4 py-2 rounded-lg flex items-center gap-1.5 transition cursor-pointer"
          >
            <Play className="w-3.5 h-3.5" /> Auto-Play Hops
          </button>
          <button
            onClick={() => setActiveStep((prev) => (prev < hops.length - 1 ? prev + 1 : 0))}
            className="bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-200 font-mono text-xs px-3 py-2 rounded-lg transition"
          >
            Manual Next Hop
          </button>
        </div>
        <button
          onClick={() => { setActiveStep(0); setIsPlaying(false); }}
          className="text-slate-500 hover:text-slate-300 transition text-xs font-mono flex items-center gap-1"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>

      {/* Visual Track */}
      <div className="flex-1 bg-slate-950 border border-slate-900 rounded-xl p-5 flex flex-col justify-center overflow-x-auto">
        <div className="flex items-center justify-between min-w-[650px] relative py-8 px-4">
          
          {/* Central Connecting Wire */}
          <div className="absolute h-0.5 bg-slate-800 left-12 right-12 top-1/2 -translate-y-1/2 z-0" />
          <div 
            className="absolute h-0.5 bg-emerald-500 left-12 top-1/2 -translate-y-1/2 z-0 transition-all duration-500" 
            style={{ width: `${(activeStep / (hops.length - 1)) * 82}%` }}
          />

          {hops.map((hop, idx) => {
            const isCompleted = idx <= activeStep;
            const isActive = idx === activeStep;
            return (
              <div key={hop.id} className="flex flex-col items-center relative z-10 w-20">
                <button
                  onClick={() => { setActiveStep(idx); setIsPlaying(false); }}
                  className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-all duration-500 ${
                    isCompleted 
                      ? 'bg-emerald-950/40 border-emerald-500 text-emerald-400' 
                      : 'bg-slate-900 border-slate-800 text-slate-600'
                  } ${isActive ? 'scale-115 shadow-[0_0_15px_#10b981]' : ''}`}
                >
                  <hop.icon className="w-5.5 h-5.5" />
                </button>
                <span className={`text-[9px] font-mono mt-2 text-center truncate w-full ${isActive ? 'text-emerald-400 font-bold' : isCompleted ? 'text-slate-300' : 'text-slate-600'}`}>
                  {hop.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Detail Block */}
      <div className="bg-slate-900/60 border border-slate-850 p-4 rounded-xl mt-4 min-h-[100px] flex flex-col justify-between">
        <div>
          <span className="text-[9px] font-mono text-emerald-400 uppercase tracking-wider font-bold">
            Hop {activeStep + 1} details — {hops[activeStep].label}
          </span>
          <p className="text-xs text-slate-300 leading-relaxed mt-1 font-sans">
            {hops[activeStep].desc}
          </p>
        </div>
        <div className="flex items-center gap-1.5 mt-3 text-[10px] font-mono text-slate-500 border-t border-slate-800/50 pt-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          <span>Hop Protocols: {activeStep <= 1 ? "Ethernet Frame / Bits" : activeStep <= 3 ? "IPv4 / ARP / NAT" : "TCP segments / HTTP get"}</span>
        </div>
      </div>
    </div>
  );
};


// ==========================================
// SLIDE 9: MAC Address Aadhaar Card Analogy
// ==========================================
export const MacCardGenerator: React.FC = () => {
  const [studName, setStudName] = useState("AYUSH PRADHAN");
  const [macAddr, setMacAddr] = useState("B4:18:21:6E:A3:F1");

  const generateRandomMAC = () => {
    const hex = "0123456789ABCDEF";
    let mac = "";
    for (let i = 0; i < 6; i++) {
      mac += hex[Math.floor(Math.random() * 16)] + hex[Math.floor(Math.random() * 16)];
      if (i < 5) mac += ":";
    }
    setMacAddr(mac);
  };

  return (
    <div className="w-full h-full flex flex-col md:flex-row gap-5 p-4">
      {/* Inputs */}
      <div className="w-full md:w-56 bg-slate-900/40 border border-slate-800 rounded-xl p-4 flex flex-col justify-between">
        <div className="space-y-4">
          <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider block">Passport Configurator</span>
          <div>
            <label className="text-[10px] font-mono text-slate-500 block mb-1">NIC Owner Name</label>
            <input
              type="text"
              value={studName}
              onChange={(e) => setStudName(e.target.value.toUpperCase())}
              placeholder="YOUR NAME"
              className="w-full bg-slate-950 border border-slate-850 rounded px-2.5 py-1.5 text-xs text-slate-100 uppercase font-mono focus:outline-none focus:border-emerald-500"
            />
          </div>
          <div>
            <button
              onClick={generateRandomMAC}
              className="w-full bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono text-xs py-2 rounded border border-slate-700 transition flex items-center justify-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Re-burn Hardware ID
            </button>
          </div>
        </div>

        <div className="bg-slate-950 border border-slate-900 p-3 rounded text-[10px] text-slate-500 leading-relaxed font-sans mt-4">
          <span className="text-emerald-400 font-mono font-semibold block mb-0.5">Physical Layer Info</span>
          The first 3 bytes (<span className="text-slate-300 font-mono">{macAddr.substring(0, 8)}</span>) identify the chip manufacturer (e.g., Intel, Apple). The last 3 bytes are your device's individual serial stamp!
        </div>
      </div>

      {/* Aadhaar Like National Passport Card Visual */}
      <div className="flex-1 bg-slate-950 border border-slate-900 rounded-xl p-6 flex flex-col items-center justify-center">
        <div className="w-full max-w-sm bg-gradient-to-br from-slate-900 to-slate-950 border-2 border-emerald-500/30 rounded-2xl p-5 shadow-xl shadow-black/80 relative overflow-hidden font-sans">
          {/* Subtle watermark */}
          <div className="absolute right-[-20px] bottom-[-20px] opacity-5 pointer-events-none">
            <Cpu className="w-48 h-48 text-emerald-400" />
          </div>

          {/* Header Banner */}
          <div className="flex items-center justify-between border-b border-emerald-500/20 pb-3 mb-4">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] font-mono text-emerald-400 font-bold tracking-wider">HARDWARE IDENTIFICATION CARD</span>
            </div>
            <span className="text-[9px] font-mono text-slate-500 bg-slate-900 border border-slate-800 px-1.5 py-0.5 rounded">Layer 2 Physical</span>
          </div>

          {/* Card Body */}
          <div className="flex gap-4">
            {/* User Chip Drawing */}
            <div className="w-14 h-14 rounded-lg bg-emerald-950/20 border border-emerald-800/40 flex items-center justify-center shrink-0">
              <Cpu className="w-8 h-8 text-emerald-500" />
            </div>

            {/* Info list */}
            <div className="space-y-2 flex-1">
              <div>
                <span className="text-[9px] font-mono text-slate-500 block uppercase">NIC Chip Registered Owner</span>
                <span className="text-xs font-semibold text-slate-100 font-mono tracking-wide">{studName || "ANONYMOUS CHIP"}</span>
              </div>
              <div>
                <span className="text-[9px] font-mono text-slate-500 block uppercase">Physical MAC Address</span>
                <span className="text-sm font-bold text-emerald-400 font-mono tracking-wider">{macAddr}</span>
              </div>
              <div className="flex gap-4 pt-1">
                <div>
                  <span className="text-[8px] font-mono text-slate-600 block uppercase">OUI (Maker ID)</span>
                  <span className="text-[10px] font-mono text-slate-300 font-semibold">{macAddr.substring(0, 8)}</span>
                </div>
                <div>
                  <span className="text-[8px] font-mono text-slate-600 block uppercase">NIC Serial Stamp</span>
                  <span className="text-[10px] font-mono text-slate-300 font-semibold">{macAddr.substring(9)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Card Footer */}
          <div className="mt-5 pt-3.5 border-t border-slate-800/50 flex justify-between items-center text-[8px] font-mono text-slate-500">
            <span>STAMP: 48-BIT BURNED HEX</span>
            <span className="text-emerald-500 font-semibold uppercase">NON-TRANSFERABLE ID</span>
          </div>
        </div>
      </div>
    </div>
  );
};


// ==========================================
// SLIDE 10: IP Address Structure Box
// ==========================================
export const IPAddressStructure: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'v4' | 'v6'>('v4');

  return (
    <div className="w-full h-full flex flex-col p-4 justify-between">
      <div className="flex justify-center mb-3">
        <div className="inline-flex rounded-lg bg-slate-900 border border-slate-800 p-1">
          <button
            onClick={() => setActiveTab('v4')}
            className={`px-4 py-1.5 text-xs font-mono rounded-md transition ${activeTab === 'v4' ? 'bg-emerald-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'}`}
          >
            IPv4 Address (32-bit)
          </button>
          <button
            onClick={() => setActiveTab('v6')}
            className={`px-4 py-1.5 text-xs font-mono rounded-md transition ${activeTab === 'v6' ? 'bg-emerald-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'}`}
          >
            IPv6 Address (128-bit)
          </button>
        </div>
      </div>

      <div className="flex-1 bg-slate-950 border border-slate-900 rounded-xl p-5 flex flex-col justify-center items-center">
        {activeTab === 'v4' ? (
          <div className="w-full max-w-lg space-y-6">
            <div className="flex gap-2.5 justify-center">
              {[
                { label: "Octet 1", val: "192", binary: "11000000" },
                { label: "Octet 2", val: "168", binary: "10101000" },
                { label: "Octet 3", val: "1", binary: "00000001" },
                { label: "Octet 4", val: "50", binary: "00110010" }
              ].map((oct, idx) => (
                <div key={idx} className="flex-1 bg-slate-900 border border-slate-800 rounded-lg p-3 text-center">
                  <span className="text-[9px] font-mono text-slate-500 uppercase block mb-1">{oct.label}</span>
                  <div className="text-xl font-bold font-mono text-emerald-400">{oct.val}</div>
                  <div className="text-[10px] font-mono text-slate-500 mt-1">{oct.binary}</div>
                </div>
              ))}
            </div>

            <div className="bg-slate-900/40 border border-slate-850 p-4 rounded-lg space-y-2">
              <span className="text-xs font-mono text-emerald-400 font-bold uppercase block">The 4-Octet Decimal Model</span>
              <p className="text-xs text-slate-300 leading-relaxed font-sans">
                Each segment goes from <span className="text-emerald-400 font-semibold font-mono">0 to 255</span>. IPv4 supports 4.3 billion combinations. We are entirely out of addresses, forcing the industry to adapt IPv6!
              </p>
            </div>
          </div>
        ) : (
          <div className="w-full max-w-xl space-y-6">
            <div className="grid grid-cols-4 md:grid-cols-8 gap-2">
              {["2001", "0db8", "0000", "0000", "0000", "ff00", "0042", "8329"].map((seg, idx) => (
                <div key={idx} className="bg-slate-900 border border-slate-800 rounded-lg p-2 text-center">
                  <span className="text-[8px] font-mono text-slate-500 uppercase block mb-0.5">Seg {idx+1}</span>
                  <div className="text-xs font-bold font-mono text-emerald-400">{seg}</div>
                </div>
              ))}
            </div>

            <div className="bg-slate-900/40 border border-slate-850 p-4 rounded-lg space-y-2">
              <span className="text-xs font-mono text-emerald-400 font-bold uppercase block">The Hexadecimal Giant (128-bit)</span>
              <p className="text-xs text-slate-300 leading-relaxed font-sans">
                Provides <span className="text-emerald-400 font-semibold font-mono">340 undecillion</span> (3.4 × 10³⁸) addresses! That is enough to give every atom on Earth its own IP, completely curing any physical shortage.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};


// ==========================================
// SLIDE 11: Subnet Mask Stencil
// ==========================================
export const SubnetMaskStencil: React.FC = () => {
  const [cidr, setCidr] = useState<number>(24);

  const getSubnetString = () => {
    if (cidr === 24) return "255.255.255.0";
    if (cidr === 16) return "255.255.0.0";
    if (cidr === 8) return "255.0.0.0";
    return "255.255.255.0";
  };

  const getHostsCount = () => {
    if (cidr === 24) return "254 Hosts available";
    if (cidr === 16) return "65,534 Hosts available";
    if (cidr === 8) return "16.7 Million Hosts available";
    return "254 Hosts";
  };

  return (
    <div className="w-full h-full flex flex-col p-4 justify-between">
      {/* Slider selector */}
      <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 flex flex-col md:flex-row items-center gap-5">
        <div className="flex-1">
          <label className="text-xs font-mono text-slate-400 block mb-2 font-bold uppercase">
            Select CIDR Block Stencil: <span className="text-emerald-400">/{cidr}</span>
          </label>
          <div className="flex gap-4">
            {[8, 16, 24].map((v) => (
              <button
                key={v}
                onClick={() => setCidr(v)}
                className={`flex-1 font-mono text-xs py-2 rounded transition border ${
                  cidr === v 
                    ? 'bg-emerald-500 text-slate-950 font-bold border-emerald-400' 
                    : 'bg-slate-950 text-slate-400 border-slate-850 hover:border-slate-800'
                }`}
              >
                /{v} Block (Class {v === 8 ? 'A' : v === 16 ? 'B' : 'C'})
              </button>
            ))}
          </div>
        </div>

        <div className="shrink-0 font-mono text-center md:text-right">
          <div className="text-[9px] text-slate-500 uppercase">Calculated Mask</div>
          <div className="text-lg font-bold text-slate-200">{getSubnetString()}</div>
          <div className="text-[10px] text-emerald-400 mt-0.5">{getHostsCount()}</div>
        </div>
      </div>

      {/* Visual Stencil Blocks */}
      <div className="flex-1 bg-slate-950 border border-slate-900 rounded-xl p-5 flex flex-col justify-center items-center mt-4">
        <div className="w-full max-w-lg space-y-6">
          <div className="flex gap-2">
            {[1, 2, 3, 4].map((segment) => {
              const bitsNeededForNetwork = cidr / 8;
              const isNetwork = segment <= bitsNeededForNetwork;
              return (
                <div 
                  key={segment} 
                  className={`flex-1 border p-4 rounded-xl text-center transition-all duration-300 ${
                    isNetwork 
                      ? 'bg-emerald-950/20 border-emerald-500 text-emerald-400' 
                      : 'bg-red-950/10 border-red-900/50 text-red-400'
                  }`}
                >
                  <span className="text-[9px] font-mono opacity-50 block mb-1">Octet {segment}</span>
                  <div className="text-lg font-bold font-mono">{isNetwork ? "255" : "0"}</div>
                  <span className="text-[8px] font-mono tracking-wider font-semibold uppercase opacity-75">
                    {isNetwork ? "Network Portion" : "Device Host"}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="text-xs text-slate-400 leading-relaxed font-sans bg-slate-900/30 border border-slate-900 p-3 rounded-lg text-center">
            {cidr === 24 ? (
              <span>Your router checks the first 3 segments (<span className="text-emerald-400 font-semibold font-mono">192.168.1</span>). If a packet says it's for 192.168.1.x, it keeps it local. If it starts with anything else, it gets tossed out of the gateway!</span>
            ) : cidr === 16 ? (
              <span>Allows connecting up to <span className="text-emerald-400 font-semibold font-mono">65,534 devices</span> on the same local neighborhood. Perfect for medium-sized college campuses.</span>
            ) : (
              <span>Enterprise corporate scale. The router only looks at the first number, giving you millions of individual host device addresses.</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};


// ==========================================
// SLIDE 12: DHCP D-O-R-A handshake
// ==========================================
export const DHCPHandshake: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(0);

  const logs = [
    {
      step: "D",
      title: "Discover (Broadcast)",
      sender: "Laptop Client",
      message: "📢 Hey! Is there a DHCP server here? I have no IP address and I need to join the network!",
      bg: "bg-orange-950/20 border-orange-500/30 text-orange-400"
    },
    {
      step: "O",
      title: "Offer (Unicast)",
      sender: "DHCP Server",
      message: "👋 Hi! Yes, I'm here. I can lease you IP address 192.168.1.101 for the next 24 hours.",
      bg: "bg-blue-950/20 border-blue-500/30 text-blue-400"
    },
    {
      step: "R",
      title: "Request (Broadcast)",
      sender: "Laptop Client",
      message: "📝 Awesome! Yes, I accept that offer. Please register me with IP 192.168.1.101.",
      bg: "bg-purple-950/20 border-purple-500/30 text-purple-400"
    },
    {
      step: "A",
      title: "Acknowledge (Unicast)",
      sender: "DHCP Server",
      message: "✅ Locked in! Here are your settings: IP=192.168.1.101, Gateway=192.168.1.1, DNS=8.8.8.8. Enjoy your access!",
      bg: "bg-emerald-950/20 border-emerald-500/30 text-emerald-400"
    }
  ];

  return (
    <div className="w-full h-full flex flex-col md:flex-row gap-5 p-4">
      {/* Selector and explanation */}
      <div className="w-full md:w-56 bg-slate-900/40 border border-slate-800 rounded-xl p-4 flex flex-col justify-between">
        <div>
          <span className="text-xs font-mono text-emerald-400 uppercase block mb-1">D-O-R-A handshaking</span>
          <p className="text-[11px] text-slate-400 leading-relaxed font-sans mb-4">
            DHCP automates network addressing. Devices do a 4-step dance when connecting to Wi-Fi to request configuration details automatically.
          </p>
          <div className="space-y-1.5">
            {logs.map((item, idx) => (
              <button
                key={item.step}
                onClick={() => setActiveStep(idx)}
                className={`w-full text-left p-2 rounded text-xs font-mono transition border ${
                  activeStep === idx 
                    ? 'bg-slate-900 border-emerald-500/50 text-emerald-400 font-bold' 
                    : 'bg-slate-950 border-slate-900 text-slate-500 hover:border-slate-850'
                }`}
              >
                {item.step} — {item.title}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={() => setActiveStep((prev) => (prev < 3 ? prev + 1 : 0))}
          className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-xs py-2 rounded-lg transition mt-4"
        >
          {activeStep === 3 ? "Restart D-O-R-A" : "Next Handshake Step"}
        </button>
      </div>

      {/* Conversation Thread */}
      <div className="flex-1 bg-slate-950 border border-slate-900 rounded-xl p-5 flex flex-col justify-center">
        <div className="space-y-4 max-w-md mx-auto w-full">
          {logs.slice(0, activeStep + 1).map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className={`border p-3.5 rounded-xl ${item.bg}`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[9px] font-mono uppercase tracking-wider opacity-60 font-bold">
                  {item.sender}
                </span>
                <span className="text-[10px] font-mono font-bold">{item.title}</span>
              </div>
              <p className="text-xs font-sans leading-relaxed">
                {item.message}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};


// ==========================================
// SLIDE 13: DNS Lookup Tree
// ==========================================
export const DNSLookupResolver: React.FC = () => {
  const [domain, setDomain] = useState("google.com");
  const [resolvingStep, setResolvingStep] = useState<number>(-1);
  const [logs, setLogs] = useState<string[]>([]);

  const handleResolve = () => {
    setResolvingStep(0);
    setLogs(["Querying local browser cache...", "Cache Miss! Forwarding query to Local DNS Resolver..."]);
  };

  useEffect(() => {
    if (resolvingStep >= 0 && resolvingStep < 4) {
      const timer = setTimeout(() => {
        setResolvingStep((prev) => prev + 1);
        if (resolvingStep === 0) {
          setLogs((prev) => [...prev, "Querying Root Server (.) for TLD pointers...", "Root responded: Ask the '.com' Top-Level Domain Server"]);
        } else if (resolvingStep === 1) {
          setLogs((prev) => [...prev, "Querying .com TLD Server...", `TLD responded: Ask google's Authoritative DNS server`]);
        } else if (resolvingStep === 2) {
          setLogs((prev) => [...prev, "Querying google's Authoritative Nameserver...", "SUCCESS! Found A-record IP address: 142.250.190.46"]);
        }
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [resolvingStep]);

  return (
    <div className="w-full h-full flex flex-col md:flex-row gap-5 p-4">
      {/* Sidebar */}
      <div className="w-full md:w-56 bg-slate-900/40 border border-slate-800 rounded-xl p-4 flex flex-col justify-between">
        <div className="space-y-4">
          <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider block">Domain Resolver Sandbox</span>
          <div>
            <label className="text-[10px] font-mono text-slate-500 block mb-1">Enter Domain Name</label>
            <div className="flex gap-1.5">
              <input
                type="text"
                value={domain}
                onChange={(e) => setDomain(e.target.value.toLowerCase())}
                disabled={resolvingStep >= 0 && resolvingStep < 4}
                className="flex-1 bg-slate-950 border border-slate-850 rounded px-2.5 py-1 text-xs text-slate-100 font-mono focus:outline-none focus:border-emerald-500 disabled:opacity-50"
              />
              <button
                onClick={handleResolve}
                disabled={resolvingStep >= 0 && resolvingStep < 4}
                className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold px-3 rounded text-xs cursor-pointer"
              >
                Resolve
              </button>
            </div>
          </div>
        </div>

        {resolvingStep === 4 && (
          <button
            onClick={() => { setResolvingStep(-1); setLogs([]); }}
            className="w-full bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono text-xs py-1.5 rounded border border-slate-700 transition flex items-center justify-center gap-1.5 mt-4"
          >
            Clear Lookup
          </button>
        )}
      </div>

      {/* Lookup Tree Graph */}
      <div className="flex-1 bg-slate-950 border border-slate-900 rounded-xl p-5 flex flex-col justify-between overflow-y-auto">
        {/* Animated Stack tree */}
        <div className="space-y-3.5">
          <div className="text-[10px] font-mono text-slate-500 uppercase">Interactive Address Lookup Trace:</div>
          <div className="space-y-2">
            {logs.map((log, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className={`text-xs font-mono p-2 rounded border leading-relaxed ${
                  log.startsWith("SUCCESS") 
                    ? 'bg-emerald-950/20 border-emerald-500 text-emerald-400 font-bold shadow-[0_0_8px_rgba(16,185,129,0.1)]' 
                    : 'bg-slate-900 border-slate-850 text-slate-300'
                }`}
              >
                &gt; {log}
              </motion.div>
            ))}
          </div>
        </div>

        {resolvingStep >= 0 && resolvingStep < 4 && (
          <div className="flex items-center gap-2 mt-4 text-[11px] font-mono text-emerald-400 animate-pulse bg-slate-900/50 p-2.5 rounded border border-slate-850">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>Resolving step {resolvingStep + 1} ... querying DNS hierarchy root-downwards</span>
          </div>
        )}
      </div>
    </div>
  );
};


// ==========================================
// SLIDE 14: Virtual Ports Directory
// ==========================================
export const VirtualPortsBuilding: React.FC = () => {
  const [selectedPort, setSelectedPort] = useState<number>(80);

  const portList = [
    { num: 80, name: "HTTP (Web Traffic)", desc: "Web traffic over the internet. Sends data in clear text.", risk: "High (unencrypted)" },
    { num: 443, name: "HTTPS (Secure Web)", desc: "Encrypted web traffic. Employs TLS/SSL locks.", risk: "Safe & standard" },
    { num: 22, name: "SSH (Secure Shell)", desc: "Enables secure, terminal command line control of servers.", risk: "Requires key/pass" },
    { num: 21, name: "FTP (File Transfer)", desc: "Old protocol for copying files between machines.", risk: "Lacks encryption" },
    { num: 53, name: "DNS (Domain Name Service)", desc: "Handles domain name lookup queries.", risk: "System critical" }
  ];

  const current = portList.find((p) => p.num === selectedPort) || portList[0];

  return (
    <div className="w-full h-full flex flex-col md:flex-row gap-5 p-4">
      {/* High Rise Building metaphor representation */}
      <div className="w-full md:w-52 bg-slate-900/40 border border-slate-800 rounded-xl p-4 flex flex-col justify-between">
        <div>
          <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider block mb-2">Corporate Port Office</span>
          <p className="text-[10px] text-slate-500 leading-relaxed font-sans mb-4">
            If IP is the building street address, Ports are individual rooms. Click on a door room to inspect who works there!
          </p>

          <div className="grid grid-cols-2 gap-2">
            {portList.map((p) => (
              <button
                key={p.num}
                onClick={() => setSelectedPort(p.num)}
                className={`py-3 rounded font-mono text-xs border transition flex flex-col items-center justify-center ${
                  selectedPort === p.num 
                    ? 'bg-emerald-950 border-emerald-500 text-emerald-400 font-bold shadow' 
                    : 'bg-slate-950 border-slate-900 text-slate-400 hover:border-slate-850'
                }`}
              >
                <span className="text-[9px] text-slate-500">Room</span>
                <span className="text-sm">{p.num}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Port Details */}
      <div className="flex-1 bg-slate-950 border border-slate-900 rounded-xl p-6 flex flex-col justify-between">
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded bg-emerald-950/20 border border-emerald-800/40 flex items-center justify-center text-emerald-400 font-mono text-sm font-bold">
              {current.num}
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-100">{current.name}</h3>
              <span className="text-[10px] font-mono text-slate-500 uppercase block">Port Department ID</span>
            </div>
          </div>

          <p className="text-sm text-slate-300 leading-relaxed font-sans bg-slate-900/50 p-3 rounded border border-slate-850">
            {current.desc}
          </p>

          <div className="flex items-center gap-2 text-xs font-mono">
            <span className="text-slate-500">Default Access Risk:</span>
            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
              current.risk.startsWith("High") 
                ? 'bg-red-950 text-red-400 border border-red-900/30' 
                : 'bg-emerald-950 text-emerald-400 border border-emerald-900/30'
            }`}>
              {current.risk}
            </span>
          </div>
        </div>

        {/* CSS Metaphor diagram door */}
        <div className="border border-dashed border-slate-850 p-4 rounded-lg bg-slate-900/20 flex items-center justify-center mt-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-12 border-2 border-emerald-500/50 rounded-md bg-emerald-950/10 flex items-center justify-center text-[10px] font-mono text-emerald-400 font-bold">
              {current.num}
            </div>
            <div className="text-[11px] font-mono text-slate-400">
              Connection established safely. Packet entering room {current.num}.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
