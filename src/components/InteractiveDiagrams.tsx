import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Laptop, Smartphone, Router, Server, Network, Wifi, Cable, HardDrive, 
  Shield, Cpu, Play, RefreshCw, Send, CheckCircle2, Bluetooth, Globe, Radio,
  Lock, AlertTriangle, HelpCircle, Activity
} from 'lucide-react';

// ==========================================
// SLIDE 1: Title Screen Interactive Backdrop
// ==========================================
export const TitleBackdrop: React.FC = () => {
  const [packets, setPackets] = useState<{ id: number; from: number; to: number }[]>([]);
  const nodes = [
    { id: 1, x: 20, y: 30, label: "Router", type: "router" },
    { id: 2, x: 50, y: 15, label: "Cloud Server", type: "server" },
    { id: 3, x: 80, y: 35, label: "Switch", type: "switch" },
    { id: 4, x: 15, y: 70, label: "Laptop", type: "laptop" },
    { id: 5, x: 45, y: 80, label: "Database", type: "server" },
    { id: 6, x: 85, y: 75, label: "Smartphone", type: "phone" },
  ];

  const connections = [
    { from: 1, to: 2 },
    { from: 2, to: 3 },
    { from: 1, to: 4 },
    { from: 1, to: 5 },
    { from: 3, to: 5 },
    { from: 3, to: 6 },
    { from: 4, to: 5 },
  ];

  const injectPacket = () => {
    const conn = connections[Math.floor(Math.random() * connections.length)];
    const id = Date.now() + Math.random();
    setPackets((prev) => [...prev, { id, from: conn.from, to: conn.to }]);
  };

  useEffect(() => {
    const interval = setInterval(injectPacket, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 bg-slate-950 overflow-hidden select-none">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.07)_0%,transparent_70%)]" />
      <div className="absolute top-4 right-4 z-10">
        <button
          onClick={injectPacket}
          className="flex items-center gap-1.5 text-xs bg-emerald-500/10 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-400 font-mono py-1 px-3 rounded-full transition shadow-lg shadow-emerald-500/5 active:scale-95"
        >
          <Activity className="w-3.5 h-3.5" /> Inject Data Packet
        </button>
      </div>

      <svg className="w-full h-full absolute inset-0">
        {/* Draw Connection Links */}
        {connections.map((conn, idx) => {
          const fromNode = nodes.find((n) => n.id === conn.from)!;
          const toNode = nodes.find((n) => n.id === conn.to)!;
          return (
            <line
              key={idx}
              x1={`${fromNode.x}%`}
              y1={`${fromNode.y}%`}
              x2={`${toNode.x}%`}
              y2={`${toNode.y}%`}
              stroke="#1e293b"
              strokeWidth="2"
              className="stroke-slate-800"
            />
          );
        })}

        {/* Draw Live Packets */}
        <AnimatePresence>
          {packets.map((packet) => {
            const fromNode = nodes.find((n) => n.id === packet.from)!;
            const toNode = nodes.find((n) => n.id === packet.to)!;
            return (
              <motion.circle
                key={packet.id}
                cx={`${fromNode.x}%`}
                cy={`${fromNode.y}%`}
                r="4"
                fill="#10b981"
                className="shadow-[0_0_8px_#10b981]"
                animate={{
                  cx: `${toNode.x}%`,
                  cy: `${toNode.y}%`,
                }}
                transition={{ duration: 1.8, ease: "easeInOut" }}
                onAnimationComplete={() => {
                  setPackets((prev) => prev.filter((p) => p.id !== packet.id));
                }}
              />
            );
          })}
        </AnimatePresence>
      </svg>

      {/* Render Node Devices */}
      {nodes.map((node) => (
        <div
          key={node.id}
          style={{ left: `${node.x}%`, top: `${node.y}%` }}
          className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group cursor-pointer"
        >
          <div className="w-12 h-12 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 group-hover:border-emerald-500 group-hover:text-emerald-400 transition shadow-md shadow-black/50">
            {node.type === 'router' && <Router className="w-6 h-6" />}
            {node.type === 'server' && <Server className="w-6 h-6" />}
            {node.type === 'switch' && <Network className="w-6 h-6" />}
            {node.type === 'laptop' && <Laptop className="w-6 h-6" />}
            {node.type === 'phone' && <Smartphone className="w-6 h-6" />}
          </div>
          <span className="text-[10px] font-mono text-slate-500 mt-1.5 group-hover:text-emerald-400 transition bg-slate-950/80 px-1 rounded">
            {node.label}
          </span>
        </div>
      ))}
    </div>
  );
};


// ==========================================
// SLIDE 2: WhatsApp Journey Simulation
// ==========================================
export const WhatsAppSimulation: React.FC = () => {
  const [step, setStep] = useState(0);
  const [customMsg, setCustomMsg] = useState("Hey, did it send?");
  const [isSending, setIsSending] = useState(false);

  const steps = [
    { label: "Tap Send", desc: "Message text is compiled into a raw binary string inside your WhatsApp app." },
    { label: "Local NIC Packetizing", desc: "The Network Interface Card slices the data into IP Packets with headers and targets." },
    { label: "Wi-Fi to Local Router", desc: "Data flies via 2.4/5GHz electromagnetic waves to your room's Router/Access Point." },
    { label: "ISP Core Fiber Routing", desc: "Signals convert to pulses of light traveling down underground and undersea optical fibers." },
    { label: "WhatsApp Servers", desc: "WhatsApp's servers in the cloud authenticate, security-check, and queue the packets." },
    { label: "Recipient Access", desc: "Data is delivered to friend's local ISP and onto their phone. Reassembled & decrypted!" }
  ];

  const handleSend = () => {
    setIsSending(true);
    setStep(1);
  };

  useEffect(() => {
    if (isSending && step > 0 && step < steps.length) {
      const timer = setTimeout(() => {
        setStep((prev) => prev + 1);
      }, 3500);
      return () => clearTimeout(timer);
    } else if (step === steps.length) {
      setIsSending(false);
    }
  }, [step, isSending]);

  const resetSim = () => {
    setStep(0);
    setIsSending(false);
  };

  return (
    <div className="w-full h-full flex flex-col md:flex-row gap-6 p-4">
      <div className="flex-1 bg-slate-900/50 border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
        <div>
          <h4 className="text-sm font-mono text-emerald-400 uppercase tracking-wider mb-3">WhatsApp Sender Console</h4>
          <div className="space-y-4">
            <div>
              <label className="text-xs text-slate-400 block mb-1">Compose Message</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={customMsg}
                  onChange={(e) => setCustomMsg(e.target.value)}
                  disabled={isSending}
                  className="flex-1 bg-slate-950 border border-slate-800 rounded px-3 py-1.5 text-sm text-slate-100 focus:outline-none focus:border-emerald-500 disabled:opacity-55"
                />
                <button
                  onClick={handleSend}
                  disabled={isSending || !customMsg}
                  className="bg-emerald-500 hover:bg-emerald-600 disabled:bg-emerald-800 text-slate-950 text-xs font-bold px-4 py-1.5 rounded flex items-center gap-1 transition active:scale-95 cursor-pointer disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5" /> Send
                </button>
              </div>
            </div>

            {/* Current Step Display */}
            <div className="border border-slate-800 bg-slate-950 p-4 rounded-lg min-h-[140px] flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-mono text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 rounded">
                    Step {step === 0 ? 0 : step} / 6
                  </span>
                  <span className="text-xs font-semibold text-slate-300">
                    {step === 0 ? "Idle" : steps[step - 1].label}
                  </span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed font-sans mt-2">
                  {step === 0 ? "Type a message above and click 'Send' to watch the packet hop across the globe in real-time." : steps[step - 1].desc}
                </p>
              </div>

              {step > 0 && (
                <div className="flex items-center gap-2 mt-3 text-[11px] font-mono">
                  <span className="text-slate-500">Packet Payload:</span>
                  <span className="text-emerald-400 truncate max-w-xs">"{customMsg.substring(0, 30)}"</span>
                  {step === steps.length && (
                    <span className="text-blue-400 ml-auto flex items-center gap-1 font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Delivered!
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {step > 0 && (
          <button
            onClick={resetSim}
            className="mt-4 border border-slate-800 hover:bg-slate-850 text-slate-400 font-mono text-[11px] py-1 px-3 rounded transition self-start flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Restart Simulation
          </button>
        )}
      </div>

      {/* Visual Journey Panel */}
      <div className="flex-1 bg-slate-950 border border-slate-900 rounded-xl p-5 flex flex-col justify-center relative overflow-hidden">
        {/* Animated flow track */}
        <div className="space-y-6 relative">
          <div className="absolute left-[23px] top-4 bottom-4 w-0.5 bg-slate-800 z-0" />
          
          {[
            { id: 1, icon: Smartphone, label: "Your Phone", code: "Source Node" },
            { id: 2, icon: Wifi, label: "Wi-Fi Router", code: "Gateway" },
            { id: 3, icon: Cable, label: "Optical Backbone", code: "Undersea Fiber" },
            { id: 4, icon: Server, label: "WhatsApp Cloud", code: "Application Server" },
            { id: 5, icon: Smartphone, label: "Friend's Phone", code: "Destination" }
          ].map((item, idx) => {
            const isCompleted = step > idx;
            const isActive = step === idx + 1;
            return (
              <div key={item.id} className="flex items-center gap-4 z-10 relative">
                <div className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-500 ${
                  isCompleted 
                    ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400' 
                    : isActive 
                      ? 'bg-emerald-500 text-slate-950 border-emerald-400 scale-110 shadow-[0_0_15px_#10b981]' 
                      : 'bg-slate-900 border-slate-800 text-slate-600'
                }`}>
                  <item.icon className="w-5 h-5" />
                </div>
                <div>
                  <div className={`text-xs font-semibold transition-colors duration-500 ${
                    isActive ? 'text-emerald-400' : isCompleted ? 'text-slate-300' : 'text-slate-500'
                  }`}>{item.label}</div>
                  <div className="text-[10px] font-mono text-slate-500">{item.code}</div>
                </div>

                {/* Animated traveling signal */}
                {isActive && (
                  <motion.div
                    className="absolute left-[20px] top-[48px] w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_#10b981] z-20"
                    animate={{ y: [0, 24] }}
                    transition={{ repeat: Infinity, duration: 1 }}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};


// ==========================================
// SLIDE 3: What is Networking Ping Sandbox
// ==========================================
export const PingSandbox: React.FC = () => {
  const [activeResource, setActiveResource] = useState<string | null>(null);
  const [packetLocation, setPacketLocation] = useState<string | null>(null);

  const handlePing = (target: string) => {
    setActiveResource(target);
    setPacketLocation('laptop');
    setTimeout(() => setPacketLocation('router'), 1000);
    setTimeout(() => setPacketLocation('internet'), 2000);
    setTimeout(() => setPacketLocation(target), 3000);
    setTimeout(() => setPacketLocation('internet-back'), 4000);
    setTimeout(() => setPacketLocation('router-back'), 5000);
    setTimeout(() => {
      setPacketLocation('done');
      setTimeout(() => setPacketLocation(null), 1500);
    }, 6000);
  };

  return (
    <div className="w-full h-full flex flex-col p-4 justify-between">
      <div className="flex justify-center gap-4 mb-3">
        <button
          onClick={() => handlePing('server')}
          disabled={!!packetLocation}
          className="bg-slate-900 hover:bg-slate-850 disabled:opacity-50 border border-slate-800 hover:border-emerald-500 text-slate-100 text-xs px-4 py-2 rounded font-mono flex items-center gap-2 cursor-pointer transition"
        >
          <Server className="w-4 h-4 text-emerald-400" /> Ping Cloud Server
        </button>
        <button
          onClick={() => handlePing('printer')}
          disabled={!!packetLocation}
          className="bg-slate-900 hover:bg-slate-850 disabled:opacity-50 border border-slate-800 hover:border-emerald-500 text-slate-100 text-xs px-4 py-2 rounded font-mono flex items-center gap-2 cursor-pointer transition"
        >
          <HardDrive className="w-4 h-4 text-emerald-400" /> Ping Local Printer
        </button>
      </div>

      <div className="flex-1 bg-slate-950 border border-slate-900/50 rounded-xl relative flex items-center justify-center p-6 overflow-hidden">
        {/* Nodes and Links */}
        <div className="relative w-full max-w-2xl h-64 flex items-center justify-between">
          
          {/* Laptop Source */}
          <div className="flex flex-col items-center">
            <div className={`w-16 h-16 rounded-xl border flex items-center justify-center transition-all ${
              packetLocation === 'laptop' ? 'bg-emerald-500/20 border-emerald-400 text-emerald-400 shadow-[0_0_15px_#10b981]' : 'bg-slate-900 border-slate-800 text-slate-300'
            }`}>
              <Laptop className="w-8 h-8" />
            </div>
            <span className="text-xs font-mono mt-2 text-slate-300">Your Laptop</span>
            <span className="text-[10px] text-slate-500 font-mono">192.168.1.100</span>
          </div>

          {/* Connected wire logic */}
          <div className="flex-1 h-0.5 bg-slate-800 relative mx-4">
            {packetLocation === 'laptop' && (
              <motion.div className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-emerald-400" animate={{ x: [0, 160] }} transition={{ duration: 1 }} />
            )}
            {packetLocation === 'router-back' && (
              <motion.div className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-blue-400" animate={{ x: [160, 0] }} transition={{ duration: 1 }} />
            )}
          </div>

          {/* Router Gateway */}
          <div className="flex flex-col items-center">
            <div className={`w-16 h-16 rounded-xl border flex items-center justify-center transition-all ${
              packetLocation === 'router' || packetLocation === 'router-back' ? 'bg-emerald-500/20 border-emerald-400 text-emerald-400' : 'bg-slate-900 border-slate-800 text-slate-300'
            }`}>
              <Router className="w-8 h-8" />
            </div>
            <span className="text-xs font-mono mt-2 text-slate-300">Local Router</span>
            <span className="text-[10px] text-slate-500 font-mono">192.168.1.1</span>
          </div>

          {/* Double Path */}
          <div className="flex-1 flex flex-col justify-between h-40 relative mx-4">
            {/* Top Wire (to Cloud) */}
            <div className="h-0.5 bg-slate-800 relative w-full top-6">
              {packetLocation === 'router' && activeResource === 'server' && (
                <motion.div className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-emerald-400" animate={{ x: [0, 150] }} transition={{ duration: 1 }} />
              )}
              {packetLocation === 'internet-back' && activeResource === 'server' && (
                <motion.div className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-blue-400" animate={{ x: [150, 0] }} transition={{ duration: 1 }} />
              )}
            </div>

            {/* Bottom Wire (to local printer) */}
            <div className="h-0.5 bg-slate-800 relative w-full bottom-6">
              {packetLocation === 'router' && activeResource === 'printer' && (
                <motion.div className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-emerald-400" animate={{ x: [0, 150] }} transition={{ duration: 1 }} />
              )}
              {packetLocation === 'internet-back' && activeResource === 'printer' && (
                <motion.div className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-blue-400" animate={{ x: [150, 0] }} transition={{ duration: 1 }} />
              )}
            </div>
          </div>

          {/* Receivers */}
          <div className="flex flex-col justify-between h-48">
            {/* Cloud Server */}
            <div className="flex flex-col items-center">
              <div className={`w-14 h-14 rounded-xl border flex items-center justify-center transition-all ${
                packetLocation === 'server' && activeResource === 'server' ? 'bg-emerald-500/20 border-emerald-400 text-emerald-400' : 'bg-slate-900 border-slate-800 text-slate-400'
              }`}>
                <Server className="w-7 h-7" />
              </div>
              <span className="text-[10px] font-mono mt-1 text-slate-300">Cloud Web Server</span>
            </div>

            {/* Local Printer */}
            <div className="flex flex-col items-center">
              <div className={`w-14 h-14 rounded-xl border flex items-center justify-center transition-all ${
                packetLocation === 'printer' && activeResource === 'printer' ? 'bg-emerald-500/20 border-emerald-400 text-emerald-400' : 'bg-slate-900 border-slate-800 text-slate-400'
              }`}>
                <HardDrive className="w-7 h-7" />
              </div>
              <span className="text-[10px] font-mono mt-1 text-slate-300">Local Printer / IoT</span>
            </div>
          </div>

        </div>

        {/* Live Packet Status Logger */}
        <div className="absolute bottom-3 left-4 right-4 bg-slate-900/95 border border-slate-800 px-4 py-2.5 rounded-lg flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-mono text-slate-400">Terminal Log:</span>
            <span className="text-xs font-mono text-emerald-300 font-bold">
              {packetLocation === 'laptop' && "C:\\> pinging target... creating ICMP echo request"}
              {packetLocation === 'router' && "INFO: Local router routing packet outside of local gateway"}
              {packetLocation === 'server' && "CLOUD: Server reached! Replying with ACK packet"}
              {packetLocation === 'printer' && "LAN: Printer reached locally! Sending printing ready state"}
              {packetLocation === 'internet-back' && "INFO: Processing return payload route headers"}
              {packetLocation === 'router-back' && "INFO: Forwarding reply frame to laptop NIC MAC address"}
              {packetLocation === 'done' && "PING SUCCESS: 64 bytes received. RTT = 4.2ms"}
              {!packetLocation && "C:\\> system idle. Click a button above to run diagnostic ping test."}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};


// ==========================================
// SLIDE 4: Types of Networks Interactive
// ==========================================
export const TypesOfNetworks: React.FC = () => {
  const [selectedType, setSelectedType] = useState<'PAN' | 'LAN' | 'MAN' | 'WAN'>('LAN');

  const types = {
    PAN: {
      name: "PAN (Personal Area Network)",
      range: "Within ~10 meters (Personal space)",
      tech: "Bluetooth, Ultra-Wideband (UWB), NFC",
      example: "Connecting your Bluetooth wireless buds or smartwatch to your phone.",
      desc: "An extremely small network centered around a single person. Focuses on low power, simple pairings, and zero physical wires.",
      icon: Bluetooth,
      bg: "from-blue-500/20 to-indigo-500/5",
      border: "border-blue-500/30",
      accent: "text-blue-400"
    },
    LAN: {
      name: "LAN (Local Area Network)",
      range: "Within a room, building, or campus (~100m-1km)",
      tech: "Ethernet (IEEE 820.3), Wi-Fi (802.11)",
      example: "Connecting your college lab computers together, or home smart TV and laptops.",
      desc: "Highly secure, incredibly fast, and fully owned by the user. Allows instant local file sharing, gaming servers, and shared printer access.",
      icon: Laptop,
      bg: "from-emerald-500/20 to-teal-500/5",
      border: "border-emerald-500/30",
      accent: "text-emerald-400"
    },
    MAN: {
      name: "MAN (Metropolitan Area Network)",
      range: "Spans a whole town or city (~5km-50km)",
      tech: "Fiber backbones, wireless metro mesh, cable tv infrastructure",
      example: "Your city's CCTV traffic monitoring system, or local cable broadband loop.",
      desc: "Larger than a LAN but smaller than a WAN. Often managed by telecom companies or local governments to bridge regional offices.",
      icon: Radio,
      bg: "from-amber-500/20 to-orange-500/5",
      border: "border-amber-500/30",
      accent: "text-amber-400"
    },
    WAN: {
      name: "WAN (Wide Area Network)",
      range: "Continental or Global scale (Thousands of miles)",
      tech: "Satellite links, transoceanic fiber cables, global routing protocols",
      example: "The internet, or Amazon's global data center distribution loops.",
      desc: "The ultimate network of networks. Connects multiple LANs across oceans and continents using expensive lease-line transoceanic cables or satellite relays.",
      icon: Globe,
      bg: "from-purple-500/20 to-pink-500/5",
      border: "border-purple-500/30",
      accent: "text-purple-400"
    }
  };

  const curr = types[selectedType];

  return (
    <div className="w-full h-full flex flex-col md:flex-row gap-5 p-4">
      {/* Selector sidebar */}
      <div className="w-full md:w-56 flex md:flex-col gap-2.5 shrink-0">
        {(['PAN', 'LAN', 'MAN', 'WAN'] as const).map((key) => {
          const t = types[key];
          const isSelected = selectedType === key;
          return (
            <button
              key={key}
              onClick={() => setSelectedType(key)}
              className={`flex-1 md:flex-initial text-left px-4 py-3 rounded-lg border transition font-mono ${
                isSelected 
                  ? 'bg-slate-900 text-emerald-400 border-emerald-500/50 shadow-md shadow-emerald-500/5' 
                  : 'bg-slate-950 text-slate-400 border-slate-900 hover:border-slate-800 hover:text-slate-200'
              }`}
            >
              <div className="text-sm font-bold flex items-center justify-between">
                {key}
                <t.icon className="w-4 h-4 shrink-0" />
              </div>
              <div className="text-[9px] text-slate-500 hidden md:block mt-1 truncate">{t.tech}</div>
            </button>
          );
        })}
      </div>

      {/* Details Box */}
      <div className={`flex-1 rounded-xl bg-gradient-to-br ${curr.bg} border ${curr.border} p-6 flex flex-col justify-between relative overflow-hidden`}>
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className={`w-12 h-12 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center ${curr.accent}`}>
              <curr.icon className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-100">{curr.name}</h3>
              <span className="text-xs font-mono text-slate-400">{curr.range}</span>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-bold block mb-1">How it Works</span>
              <p className="text-sm text-slate-300 leading-relaxed font-sans">{curr.desc}</p>
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-bold block mb-1">Standard Technology</span>
              <code className="text-xs bg-slate-950/80 border border-slate-800 text-slate-200 px-2 py-1 rounded block">{curr.tech}</code>
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-bold block mb-1">Real-World Case</span>
              <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/40 p-2.5 rounded border border-slate-800/40">{curr.example}</p>
            </div>
          </div>
        </div>

        {/* CSS Interactive Animation Graphic */}
        <div className="mt-6 border-t border-slate-800/50 pt-4 flex justify-center">
          {selectedType === 'PAN' && (
            <div className="flex items-center gap-6 relative p-4 bg-slate-900/60 rounded-lg border border-slate-800">
              <Smartphone className="w-8 h-8 text-blue-400" />
              <div className="relative flex items-center justify-center w-12">
                <span className="absolute w-2 h-2 rounded-full bg-blue-500 animate-ping" />
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
              </div>
              <Bluetooth className="w-8 h-8 text-blue-400" />
            </div>
          )}

          {selectedType === 'LAN' && (
            <div className="flex items-center gap-4 bg-slate-900/60 rounded-lg border border-slate-800 p-4 relative">
              <Laptop className="w-7 h-7 text-emerald-400" />
              <div className="w-8 h-0.5 bg-emerald-500/50" />
              <Router className="w-8 h-8 text-emerald-400" />
              <div className="w-8 h-0.5 bg-emerald-500/50" />
              <Laptop className="w-7 h-7 text-emerald-400" />
            </div>
          )}

          {selectedType === 'MAN' && (
            <div className="flex items-center gap-4 bg-slate-900/60 rounded-lg border border-slate-800 p-4">
              <Radio className="w-8 h-8 text-amber-400 animate-pulse" />
              <span className="text-[10px] font-mono text-slate-400">Metro Fiber Ring</span>
              <Radio className="w-8 h-8 text-amber-400" />
            </div>
          )}

          {selectedType === 'WAN' && (
            <div className="flex items-center gap-4 bg-slate-900/60 rounded-lg border border-slate-800 p-4">
              <Globe className="w-8 h-8 text-purple-400 animate-spin" style={{ animationDuration: '15s' }} />
              <span className="text-[10px] font-mono text-slate-400">Intercontinental Fiber Links</span>
              <Globe className="w-8 h-8 text-purple-400" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};


// ==========================================
// SLIDE 5: Topologies Resilience Sandbox
// ==========================================
export type TopologyType = 'Bus' | 'Star' | 'Ring' | 'Mesh' | 'Tree';

export const TopologiesSandbox: React.FC = () => {
  const [selectedTop, setSelectedTop] = useState<TopologyType>('Star');
  const [nodeStates, setNodeStates] = useState<Record<number, boolean>>({
    1: true, 2: true, 3: true, 4: true, 5: true, 6: true
  });

  const toggleNode = (id: number) => {
    setNodeStates((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const getStatusMessage = () => {
    const activeCount = Object.values(nodeStates).filter(Boolean).length;
    if (activeCount === 0) return "All nodes offline. Complete blackout.";

    switch (selectedTop) {
      case 'Star':
        // Star node 1 is the central switch. If it fails, all communication fails.
        if (!nodeStates[1]) return "Central Switch is OFFLINE! Entire local network has collapsed.";
        if (activeCount < 6) return "Star resilience: Only affected peripheral nodes lose connection. Rest stay online.";
        return "Star: Central switch routes safely. Standard corporate layout.";
      case 'Bus':
        // If node 1 (main backbone link) fails, communication drops for everyone
        if (!nodeStates[1]) return "Central backbone cable severed! Total communication loss.";
        return "Bus: Cheap daisy-chained layout. Vulnerable to physical cable snaps.";
      case 'Ring':
        // If any single node goes offline, ring connection breaks (unless double ring is used)
        if (activeCount < 6) return "Ring broken: Node failure stops token passing, crashing the circuit.";
        return "Ring: Data flows in a circle. One node crash breaks the chain.";
      case 'Mesh':
        if (activeCount >= 2) return "Mesh resilience: Ultra-redundant links. Multiple paths remain active.";
        return "Mesh: All nodes directly wired together. Max reliability.";
      case 'Tree':
        if (!nodeStates[1]) return "Root node is dead: Major network trunks are partitioned.";
        return "Tree: Hierarchical layout. Ideal for colleges (Campus root -> Lab switches).";
    }
  };

  return (
    <div className="w-full h-full flex flex-col md:flex-row gap-5 p-4">
      {/* Selector */}
      <div className="w-full md:w-48 flex md:flex-col gap-2 shrink-0">
        {(['Bus', 'Star', 'Ring', 'Mesh', 'Tree'] as const).map((top) => (
          <button
            key={top}
            onClick={() => {
              setSelectedTop(top);
              setNodeStates({ 1: true, 2: true, 3: true, 4: true, 5: true, 6: true });
            }}
            className={`px-3 py-2 text-left rounded font-mono text-xs border transition ${
              selectedTop === top 
                ? 'bg-slate-900 border-emerald-500/50 text-emerald-400' 
                : 'bg-slate-950 border-slate-900 text-slate-400 hover:border-slate-800'
            }`}
          >
            {top === 'Star' ? `${top} (Most Common)` : top}
          </button>
        ))}
      </div>

      {/* Sandbox Container */}
      <div className="flex-1 bg-slate-950 border border-slate-900 rounded-xl p-5 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">Topology Interactive Simulator</span>
            <button
              onClick={() => setNodeStates({ 1: true, 2: true, 3: true, 4: true, 5: true, 6: true })}
              className="text-[10px] bg-slate-900 hover:bg-slate-800 text-slate-300 font-mono py-1 px-2.5 rounded border border-slate-800 flex items-center gap-1"
            >
              <RefreshCw className="w-3 h-3" /> Reset Nodes
            </button>
          </div>
          <p className="text-[11px] text-slate-500 mb-4 font-sans">
            Click on any device node to toggle it <span className="text-emerald-400 font-semibold">Online</span> or <span className="text-red-500 font-semibold">Offline (Crashed)</span> and see how it impacts network communication.
          </p>
        </div>

        {/* Topology Drawing canvas */}
        <div className="flex-1 min-h-[180px] bg-slate-900/30 rounded-lg border border-slate-900/60 relative flex items-center justify-center p-4 overflow-hidden">
          {selectedTop === 'Star' && (
            <div className="relative w-full max-w-sm h-40">
              {/* Star Topology Connection Links (Single Responsive SVG) */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
                {[
                  { id: 2, top: '15%', left: '50%' },
                  { id: 3, top: '40%', left: '85%' },
                  { id: 4, top: '82%', left: '72%' },
                  { id: 5, top: '82%', left: '28%' },
                  { id: 6, top: '40%', left: '15%' }
                ].map((pos) => (
                  <line
                    key={pos.id}
                    x1="50%"
                    y1="50%"
                    x2={pos.left}
                    y2={pos.top}
                    stroke={nodeStates[1] && nodeStates[pos.id] ? '#10b981' : '#ef4444'}
                    strokeWidth={2}
                    className="transition-colors duration-300"
                  />
                ))}
              </svg>

              {/* Central switch (id: 1) */}
              <div 
                onClick={() => toggleNode(1)}
                className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-lg border flex flex-col items-center justify-center cursor-pointer transition z-10 ${
                  nodeStates[1] ? 'bg-emerald-950 border-emerald-500 text-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.2)]' : 'bg-red-950/50 border-red-800 text-red-500'
                }`}
              >
                <Network className="w-6 h-6" />
                <span className="text-[8px] font-mono">Central</span>
              </div>
              
              {/* Connected terminals (2 to 6) */}
              {[
                { id: 2, top: '15%', left: '50%' },
                { id: 3, top: '40%', left: '85%' },
                { id: 4, top: '82%', left: '72%' },
                { id: 5, top: '82%', left: '28%' },
                { id: 6, top: '40%', left: '15%' }
              ].map((pos) => (
                <div key={pos.id} style={{ top: pos.top, left: pos.left }} className="absolute -translate-x-1/2 -translate-y-1/2 z-10">
                  <div
                    onClick={() => toggleNode(pos.id)}
                    className={`w-9 h-9 rounded-full border flex items-center justify-center cursor-pointer transition relative ${
                      nodeStates[pos.id] ? 'bg-slate-900 border-slate-700 text-slate-300 hover:border-emerald-500' : 'bg-red-950/20 border-red-900 text-red-500'
                    }`}
                  >
                    <Laptop className="w-4.5 h-4.5" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {selectedTop === 'Ring' && (
            <div className="relative w-44 h-44 rounded-full border border-dashed border-slate-800 flex items-center justify-center">
              {[
                { id: 1, angle: 0 },
                { id: 2, angle: 60 },
                { id: 3, angle: 120 },
                { id: 4, angle: 180 },
                { id: 5, angle: 240 },
                { id: 6, angle: 300 }
              ].map((node) => {
                const rad = (node.angle * Math.PI) / 180;
                const top = `${50 + 40 * Math.sin(rad)}%`;
                const left = `${50 + 40 * Math.cos(rad)}%`;
                return (
                  <div
                    key={node.id}
                    style={{ top, left }}
                    onClick={() => toggleNode(node.id)}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full border flex items-center justify-center cursor-pointer transition ${
                      nodeStates[node.id] ? 'bg-emerald-950 border-emerald-500 text-emerald-400 font-bold' : 'bg-red-950/20 border-red-900 text-red-500'
                    }`}
                  >
                    <span className="text-[10px] font-mono">{node.id}</span>
                  </div>
                );
              })}
              <div className="text-[10px] font-mono text-slate-500 text-center uppercase">Token passing ring</div>
            </div>
          )}

          {selectedTop === 'Bus' && (
            <div className="relative w-full max-w-sm h-32 flex flex-col justify-between">
              {/* central backbone wire */}
              <div className={`h-1 w-full absolute top-1/2 -translate-y-1/2 transition ${nodeStates[1] ? 'bg-emerald-500' : 'bg-red-600'}`} />
              <div 
                onClick={() => toggleNode(1)}
                className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 px-2.5 py-1 text-[8px] font-mono border rounded cursor-pointer transition ${
                  nodeStates[1] ? 'bg-emerald-950 border-emerald-500 text-emerald-400' : 'bg-red-950 border-red-800 text-red-500'
                }`}
              >
                Backbone Cable
              </div>

              {/* Connected terminals */}
              <div className="flex justify-around items-center w-full mt-2">
                {[2, 3, 4].map((id) => (
                  <div
                    key={id}
                    onClick={() => toggleNode(id)}
                    className={`w-9 h-9 rounded border flex items-center justify-center cursor-pointer transition ${
                      nodeStates[id] ? 'bg-slate-900 border-slate-700 text-slate-300' : 'bg-red-950/20 border-red-900 text-red-500'
                    }`}
                  >
                    <Laptop className="w-5.5 h-5.5" />
                  </div>
                ))}
              </div>
              <div className="flex justify-around items-center w-full mb-2">
                {[5, 6].map((id) => (
                  <div
                    key={id}
                    onClick={() => toggleNode(id)}
                    className={`w-9 h-9 rounded border flex items-center justify-center cursor-pointer transition ${
                      nodeStates[id] ? 'bg-slate-900 border-slate-700 text-slate-300' : 'bg-red-950/20 border-red-900 text-red-500'
                    }`}
                  >
                    <Laptop className="w-5.5 h-5.5" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {selectedTop === 'Mesh' && (
            <div className="relative w-40 h-40">
              {[
                { id: 1, top: '10%', left: '10%' },
                { id: 2, top: '10%', left: '90%' },
                { id: 3, top: '90%', left: '10%' },
                { id: 4, top: '90%', left: '90%' },
                { id: 5, top: '50%', left: '50%' }
              ].map((pos) => (
                <div
                  key={pos.id}
                  style={{ top: pos.top, left: pos.left }}
                  onClick={() => toggleNode(pos.id)}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded border flex items-center justify-center cursor-pointer transition z-10 ${
                    nodeStates[pos.id] ? 'bg-slate-900 border-emerald-500/30 text-emerald-400' : 'bg-red-950/20 border-red-900 text-red-500'
                  }`}
                >
                  <Laptop className="w-4.5 h-4.5" />
                </div>
              ))}
              <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-25">
                <line x1="10%" y1="10%" x2="90%" y2="10%" stroke="#10b981" strokeWidth={1} />
                <line x1="10%" y1="10%" x2="10%" y2="90%" stroke="#10b981" strokeWidth={1} />
                <line x1="10%" y1="10%" x2="90%" y2="90%" stroke="#10b981" strokeWidth={1} />
                <line x1="90%" y1="10%" x2="10%" y2="90%" stroke="#10b981" strokeWidth={1} />
                <line x1="90%" y1="10%" x2="90%" y2="90%" stroke="#10b981" strokeWidth={1} />
                <line x1="10%" y1="90%" x2="90%" y2="90%" stroke="#10b981" strokeWidth={1} />
                <line x1="10%" y1="10%" x2="50%" y2="50%" stroke="#10b981" strokeWidth={1} />
                <line x1="90%" y1="10%" x2="50%" y2="50%" stroke="#10b981" strokeWidth={1} />
                <line x1="10%" y1="90%" x2="50%" y2="50%" stroke="#10b981" strokeWidth={1} />
                <line x1="90%" y1="90%" x2="50%" y2="50%" stroke="#10b981" strokeWidth={1} />
              </svg>
            </div>
          )}

          {selectedTop === 'Tree' && (
            <div className="relative w-full max-w-sm h-40">
              {/* Root core node (id: 1) */}
              <div 
                onClick={() => toggleNode(1)}
                className={`absolute left-1/2 top-[10%] -translate-x-1/2 w-10 h-10 border rounded flex items-center justify-center cursor-pointer transition ${
                  nodeStates[1] ? 'bg-blue-950 border-blue-500 text-blue-400' : 'bg-red-950/20 border-red-900 text-red-500'
                }`}
              >
                <Server className="w-5 h-5" />
              </div>

              {/* Sub switches */}
              {[
                { id: 2, left: '25%', top: '50%' },
                { id: 3, left: '75%', top: '50%' }
              ].map((pos) => (
                <div
                  key={pos.id}
                  style={{ left: pos.left, top: pos.top }}
                  onClick={() => toggleNode(pos.id)}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded border flex items-center justify-center cursor-pointer transition ${
                    nodeStates[pos.id] ? 'bg-emerald-950 border-emerald-500 text-emerald-400' : 'bg-red-950/20 border-red-900 text-red-500'
                  }`}
                >
                  <Router className="w-4 h-4" />
                </div>
              ))}

              {/* Leaf nodes */}
              {[
                { id: 4, left: '12%', top: '85%' },
                { id: 5, left: '38%', top: '85%' },
                { id: 6, left: '88%', top: '85%' }
              ].map((pos) => (
                <div
                  key={pos.id}
                  style={{ left: pos.left, top: pos.top }}
                  onClick={() => toggleNode(pos.id)}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border flex items-center justify-center cursor-pointer transition ${
                    nodeStates[pos.id] ? 'bg-slate-900 border-slate-700 text-slate-300' : 'bg-red-950/20 border-red-900 text-red-500'
                  }`}
                >
                  <Laptop className="w-4.5 h-4.5" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Status Logger */}
        <div className="bg-slate-900 border border-slate-800 px-4 py-2.5 rounded-lg flex items-center gap-2 mt-4">
          <AlertTriangle className={`w-4 h-4 ${Object.values(nodeStates).filter(Boolean).length < 6 ? 'text-amber-400 animate-pulse' : 'text-slate-500'}`} />
          <div className="text-xs font-mono text-slate-300">
            {getStatusMessage()}
          </div>
        </div>
      </div>
    </div>
  );
};


// ==========================================
// SLIDE 6: Transmission Media Comparison
// ==========================================
export const TransmissionMediaCompare: React.FC = () => {
  const [activeMedia, setActiveMedia] = useState<'twisted' | 'coaxial' | 'fiber' | 'wireless'>('twisted');

  const mediaList = {
    twisted: {
      name: "Twisted Pair (Ethernet CAT6)",
      speed: "Up to 10 Gbps",
      distance: "~100 meters max",
      cost: "Very Cheap ($)",
      usage: "Home LAN, College computer labs, offices",
      desc: "Four pairs of insulated copper wires twisted around each other. The twisting helps cancel out electromagnetic interference from power wires and other devices.",
      interference: "Vulnerable to radio/magnetic static",
      accent: "text-emerald-400",
      border: "border-emerald-500/30"
    },
    coaxial: {
      name: "Coaxial Cable",
      speed: "Up to 1 Gbps",
      distance: "~500 meters",
      cost: "Moderate ($$)",
      usage: "Cable TV network, high-speed broadband connections",
      desc: "Features a single thick solid copper core shielded heavily by braided metal mesh. Provides decent speeds over medium distances without much leak.",
      interference: "Low vulnerability (heavy shielding)",
      accent: "text-blue-400",
      border: "border-blue-500/30"
    },
    fiber: {
      name: "Fiber Optic (Glass Core)",
      speed: "100+ Gbps / Unlimited",
      distance: "Thousands of miles (Global backbones)",
      cost: "Very Expensive ($$$)",
      usage: "Undersea world backbones, modern Fiber-to-the-Home",
      desc: "Utilizes ultra-pure flexible glass fibers. Instead of electrical current, it flashes beams of light using lasers. Speed of light physics = zero lag, zero static, and insane bandwidth.",
      interference: "100% immune (non-electrical)",
      accent: "text-purple-400",
      border: "border-purple-500/30"
    },
    wireless: {
      name: "Wireless Radio (Wi-Fi 6 / 5G)",
      speed: "Up to 9.6 Gbps",
      distance: "Within ~30m (Wi-Fi) to miles (5G)",
      cost: "Moderate (router cost)",
      usage: "Smartphones, portable laptops, IoT bulbs",
      desc: "Sends packets over the airwaves using gigahertz frequency radio bands. Convenient but heavily degraded by concrete walls, weather, and crowded spaces.",
      interference: "Highly vulnerable to physical walls and channel crowding",
      accent: "text-amber-400",
      border: "border-amber-500/30"
    }
  };

  const current = mediaList[activeMedia];

  return (
    <div className="w-full h-full flex flex-col md:flex-row gap-5 p-4">
      {/* Selector sidebar */}
      <div className="w-full md:w-52 flex md:flex-col gap-2 shrink-0">
        {(['twisted', 'coaxial', 'fiber', 'wireless'] as const).map((key) => {
          const isSelected = activeMedia === key;
          return (
            <button
              key={key}
              onClick={() => setActiveMedia(key)}
              className={`text-left px-3.5 py-3 rounded border font-mono text-xs transition ${
                isSelected 
                  ? 'bg-slate-900 border-emerald-500/50 text-emerald-400 shadow' 
                  : 'bg-slate-950 border-slate-900 text-slate-400 hover:border-slate-800 hover:text-slate-200'
              }`}
            >
              {key === 'twisted' && "Twisted Pair (Copper)"}
              {key === 'coaxial' && "Coaxial Cable"}
              {key === 'fiber' && "Fiber Optic (Light)"}
              {key === 'wireless' && "Wireless Radio (Air)"}
            </button>
          );
        })}
      </div>

      {/* Comparison Grid */}
      <div className="flex-1 bg-slate-950 border border-slate-900 rounded-xl p-5 flex flex-col justify-between">
        <div>
          <h3 className={`text-base font-bold mb-3 ${current.accent}`}>{current.name}</h3>
          <p className="text-xs text-slate-300 leading-relaxed font-sans mb-5 bg-slate-900/50 p-3 rounded border border-slate-800">
            {current.desc}
          </p>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-900/30 border border-slate-900 p-3 rounded">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">Max Speed</span>
              <span className="text-sm font-bold font-mono text-slate-200">{current.speed}</span>
            </div>
            <div className="bg-slate-900/30 border border-slate-900 p-3 rounded">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">Max Distance</span>
              <span className="text-sm font-bold font-mono text-slate-200">{current.distance}</span>
            </div>
            <div className="bg-slate-900/30 border border-slate-900 p-3 rounded">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">Materials Cost</span>
              <span className="text-sm font-bold font-mono text-slate-200">{current.cost}</span>
            </div>
            <div className="bg-slate-900/30 border border-slate-900 p-3 rounded">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">Interference Shielding</span>
              <span className="text-xs font-semibold text-slate-200">{current.interference}</span>
            </div>
          </div>
        </div>

        {/* Cable cross-section representations */}
        <div className="mt-5 border-t border-slate-900 pt-4">
          <span className="text-[10px] font-mono text-slate-500 block mb-2 uppercase">Physical cross-section schema:</span>
          <div className="h-14 bg-slate-900 rounded border border-slate-800 flex items-center justify-center">
            {activeMedia === 'twisted' && (
              <div className="flex gap-2">
                <span className="w-4 h-4 rounded-full border border-orange-500 bg-orange-700/20 animate-pulse" />
                <span className="w-4 h-4 rounded-full border border-blue-500 bg-blue-700/20" />
                <span className="w-4 h-4 rounded-full border border-green-500 bg-green-700/20" />
                <span className="w-4 h-4 rounded-full border border-brown-500 bg-amber-700/20" />
              </div>
            )}
            {activeMedia === 'coaxial' && (
              <div className="relative w-28 h-8 rounded-full border border-slate-700 bg-slate-800 flex items-center justify-center">
                <div className="w-16 h-4 rounded-full bg-slate-600 border border-slate-500 flex items-center justify-center">
                  <div className="w-5 h-5 rounded-full bg-amber-500 border border-amber-400" />
                </div>
              </div>
            )}
            {activeMedia === 'fiber' && (
              <div className="flex items-center gap-1.5 text-purple-400">
                <Cable className="w-5 h-5" />
                <div className="w-32 h-1 bg-purple-500 rounded-full shadow-[0_0_8px_#a855f7]" />
                <span className="text-xs font-mono text-purple-300">Infrared Lasers</span>
              </div>
            )}
            {activeMedia === 'wireless' && (
              <div className="flex items-center gap-1 text-amber-400 animate-pulse">
                <Wifi className="w-6 h-6" />
                <span className="text-xs font-mono">2.4 GHz & 5.0 GHz Waves</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};


// ==========================================
// SLIDE 7: Hardware Lineup Analogies
// ==========================================
export const HardwareLineup: React.FC = () => {
  const [selectedHW, setSelectedHW] = useState<string>('Switch');

  const devices = [
    {
      name: "NIC (Network Interface Card)",
      analogy: "Your Digital Passport",
      brief: "Converts data from computer software to electrical, light, or radio signals for wire transport.",
      details: "No device can touch a network without a NIC. It holds your unique, hardcoded 48-bit MAC address.",
      icon: Cpu,
      color: "text-emerald-400",
      bg: "bg-emerald-950/20",
      border: "border-emerald-800/30"
    },
    {
      name: "Switch",
      analogy: "A Local Office Mailroom",
      brief: "Connects devices inside a single LAN and handles data transmission efficiently.",
      details: "Unlike a dumb hub, a switch learns MAC addresses and sends frames strictly to the destination device.",
      icon: Network,
      color: "text-blue-400",
      bg: "bg-blue-950/20",
      border: "border-blue-800/30"
    },
    {
      name: "Router",
      analogy: "The Interstate Postal Carrier",
      brief: "Connects separate networks together and finds the absolute fastest route across paths.",
      details: "Operates at OSI Layer 3 (Network Layer) using IP addresses to bridge separate neighborhoods.",
      icon: Router,
      color: "text-purple-400",
      bg: "bg-purple-950/20",
      border: "border-purple-800/30"
    },
    {
      name: "Firewall",
      analogy: "The Building Guard checking IDs",
      brief: "Inspects incoming and outgoing packets, filtering traffic based on security protocols.",
      details: "Acts as a shield between trusted local networks and the wild public internet.",
      icon: Shield,
      color: "text-red-400",
      bg: "bg-red-950/20",
      border: "border-red-800/30"
    }
  ];

  const current = devices.find((d) => d.name === selectedHW) || devices[1];

  return (
    <div className="w-full h-full flex flex-col md:flex-row gap-5 p-4">
      <div className="grid grid-cols-2 md:grid-cols-1 gap-2 shrink-0 md:w-56">
        {devices.map((device) => {
          const isSelected = selectedHW === device.name;
          return (
            <button
              key={device.name}
              onClick={() => setSelectedHW(device.name)}
              className={`text-left p-3 rounded-lg border transition ${
                isSelected 
                  ? 'bg-slate-900 border-emerald-500/50 text-emerald-400 shadow-md' 
                  : 'bg-slate-950 border-slate-900 text-slate-400 hover:border-slate-800 hover:text-slate-200'
              }`}
            >
              <div className="text-xs font-bold font-sans flex items-center justify-between">
                {device.name}
                <device.icon className="w-4 h-4 shrink-0" />
              </div>
              <div className="text-[9px] text-slate-500 font-mono mt-0.5">{device.analogy}</div>
            </button>
          );
        })}
      </div>

      {/* Blueprint Visual Panel */}
      <div className="flex-1 bg-slate-950 border border-slate-900 rounded-xl p-5 flex flex-col justify-between">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-lg ${current.bg} border ${current.border} flex items-center justify-center ${current.color}`}>
              <current.icon className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-100">{current.name}</h3>
              <span className="text-[11px] font-mono text-emerald-400 uppercase font-semibold">Analogy: {current.analogy}</span>
            </div>
          </div>

          <p className="text-sm text-slate-300 leading-relaxed font-sans mt-3 bg-slate-900/50 p-3 rounded border border-slate-850">
            {current.brief}
          </p>

          <p className="text-xs text-slate-400 leading-relaxed font-sans italic">
            {current.details}
          </p>
        </div>

        {/* Technical abstract visual schema */}
        <div className="border border-dashed border-slate-800 p-4 rounded-lg bg-slate-900/10 flex items-center justify-center mt-5">
          <div className="flex flex-col items-center">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-2">Technical Port Routing Schema</span>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5, 6].map((p) => (
                <div key={p} className="flex flex-col items-center gap-1">
                  <div className="w-5 h-4 bg-slate-950 border border-slate-800 hover:border-emerald-500 rounded flex items-center justify-center cursor-pointer">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  </div>
                  <span className="text-[8px] font-mono text-slate-600">P{p}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
