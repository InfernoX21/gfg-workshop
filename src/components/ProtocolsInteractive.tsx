import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Laptop, Server, Network, Table, Search, Terminal, Play, AlertTriangle, 
  ArrowRight, ShieldCheck, Cpu, Globe, ArrowUpRight, CheckCircle2, MessageSquare, Send, BookOpen
} from 'lucide-react';

// ==========================================
// SLIDE 15: TCP vs UDP Fire Simulation
// ==========================================
export const TCPvsUDPFireSim: React.FC = () => {
  const [protocol, setProtocol] = useState<'TCP' | 'UDP'>('TCP');
  const [status, setStatus] = useState<string>("Ready");
  const [packetsSent, setPacketsSent] = useState<number[]>([]);
  const [acks, setAcks] = useState<number[]>([]);
  const [isFiring, setIsFiring] = useState(false);

  const startFire = () => {
    setIsFiring(true);
    setPacketsSent([]);
    setAcks([]);

    if (protocol === 'TCP') {
      setStatus("Establishing 3-Way Handshake...");
      setTimeout(() => {
        setStatus("Handshake: SYN sent...");
        setTimeout(() => {
          setStatus("Handshake: SYN-ACK received...");
          setTimeout(() => {
            setStatus("Handshake: ACK sent. Channel open. Transmitting...");
            
            // Fire packets with ACK matching
            let count = 0;
            const interval = setInterval(() => {
              if (count >= 5) {
                clearInterval(interval);
                setStatus("Transmission finished. Connection closed gracefully.");
                setIsFiring(false);
                return;
              }
              const pId = count + 1;
              setPacketsSent((prev) => [...prev, pId]);
              setTimeout(() => {
                setAcks((prev) => [...prev, pId]);
              }, 1200);
              count++;
            }, 1000);
          }, 1000);
        }, 1000);
      }, 1000);
    } else {
      // UDP fires fast immediately
      setStatus("UDP firing mode: No handshake. Blasting packets...");
      let count = 0;
      const interval = setInterval(() => {
        if (count >= 12) {
          clearInterval(interval);
          setStatus("Blast finished. No acknowledgments tracked.");
          setIsFiring(false);
          return;
        }
        setPacketsSent((prev) => [...prev, count + 1]);
        count++;
      }, 250);
    }
  };

  return (
    <div className="w-full h-full flex flex-col md:flex-row gap-5 p-4">
      {/* Settings Panel */}
      <div className="w-full md:w-56 bg-slate-900/40 border border-slate-800 rounded-xl p-4 flex flex-col justify-between">
        <div>
          <span className="text-xs font-mono text-emerald-400 uppercase block mb-1">Select Protocol</span>
          <div className="flex gap-2 mb-4">
            <button
              onClick={() => { setProtocol('TCP'); setStatus("Ready"); setPacketsSent([]); setAcks([]); }}
              disabled={isFiring}
              className={`flex-1 font-mono text-xs py-2 rounded transition border ${
                protocol === 'TCP' ? 'bg-emerald-500 text-slate-950 font-bold border-emerald-400' : 'bg-slate-950 text-slate-400 border-slate-850 hover:border-slate-800'
              }`}
            >
              TCP (Reliable)
            </button>
            <button
              onClick={() => { setProtocol('UDP'); setStatus("Ready"); setPacketsSent([]); setAcks([]); }}
              disabled={isFiring}
              className={`flex-1 font-mono text-xs py-2 rounded transition border ${
                protocol === 'UDP' ? 'bg-emerald-500 text-slate-950 font-bold border-emerald-400' : 'bg-slate-950 text-slate-400 border-slate-850 hover:border-slate-800'
              }`}
            >
              UDP (Fast)
            </button>
          </div>

          <p className="text-[11px] text-slate-400 leading-relaxed font-sans bg-slate-950/50 p-2.5 rounded border border-slate-850">
            {protocol === 'TCP' ? (
              <span><strong>TCP</strong> is connection-oriented. It requires handshakes and tracks every single byte. If a packet gets lost, it halts everything and asks for a retransmit. Used for <strong>Web, Files, Email</strong>.</span>
            ) : (
              <span><strong>UDP</strong> is connectionless. It fires and forgets, ignoring whether data arrives or gets corrupted. Faster with zero setup overhead. Used for <strong>Live Gaming, Streams, Discord calls</strong>.</span>
            )}
          </p>
        </div>

        <button
          onClick={startFire}
          disabled={isFiring}
          className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:bg-emerald-800 text-slate-950 font-bold text-xs py-2.5 rounded-lg transition mt-4"
        >
          {isFiring ? "Transmitting..." : "Start Transmission"}
        </button>
      </div>

      {/* Simulator view */}
      <div className="flex-1 bg-slate-950 border border-slate-900 rounded-xl p-5 flex flex-col justify-between">
        <div>
          <span className="text-xs font-mono text-slate-400 block mb-1 uppercase tracking-wider">Protocol Simulator</span>
          <div className="text-[11px] font-mono text-emerald-400 mb-4">&gt; Status: {status}</div>
        </div>

        {/* Transmission Animation Lane */}
        <div className="flex-1 min-h-[160px] bg-slate-900/30 border border-slate-900/80 rounded-lg p-4 relative flex items-center justify-between">
          <div className="flex flex-col items-center">
            <Laptop className="w-8 h-8 text-slate-400" />
            <span className="text-[10px] font-mono mt-1 text-slate-500">Client</span>
          </div>

          {/* Central Lane */}
          <div className="flex-1 h-12 relative mx-6 border-y border-dashed border-slate-800 flex items-center justify-center overflow-hidden">
            {/* Display traveling Packets */}
            <AnimatePresence>
              {packetsSent.map((pId) => (
                <motion.div
                  key={pId}
                  initial={{ x: -100 }}
                  animate={{ x: 100 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: protocol === 'TCP' ? 2 : 0.8 }}
                  className="absolute w-5 h-5 rounded bg-emerald-500 text-[9px] font-bold font-mono text-slate-950 flex items-center justify-center shadow-[0_0_8px_#10b981]"
                >
                  #{pId}
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Display returning ACKs for TCP */}
            {protocol === 'TCP' && (
              <AnimatePresence>
                {acks.map((pId) => (
                  <motion.div
                    key={`ack-${pId}`}
                    initial={{ x: 100 }}
                    animate={{ x: -100 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.5 }}
                    className="absolute w-5 h-5 rounded bg-blue-500 text-[8px] font-bold font-mono text-slate-950 flex items-center justify-center shadow-[0_0_8px_rgba(59,130,246,0.5)]"
                  >
                    ACK
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
          </div>

          <div className="flex flex-col items-center">
            <Server className="w-8 h-8 text-slate-400" />
            <span className="text-[10px] font-mono mt-1 text-slate-500">Server</span>
          </div>
        </div>

        {/* Packet count stats */}
        <div className="flex justify-between items-center bg-slate-900 px-4 py-2 rounded-lg text-xs font-mono mt-4">
          <div className="text-slate-400">Packets Sent: <span className="text-emerald-400 font-bold">{packetsSent.length}</span></div>
          {protocol === 'TCP' && (
            <div className="text-slate-400">ACK Pings Received: <span className="text-blue-400 font-bold">{acks.length}</span></div>
          )}
        </div>
      </div>
    </div>
  );
};


// ==========================================
// SLIDE 16: OSI Model Interactive Stack
// ==========================================
export const OSIModelStack: React.FC = () => {
  const [activeLayer, setActiveLayer] = useState<number>(7);

  const layers = [
    { num: 7, name: "Application", protocol: "HTTP, HTTPS, DNS, SSH", desc: "The interface between software apps and network links. Where you type web addresses.", unit: "Data" },
    { num: 6, name: "Presentation", protocol: "SSL/TLS, JSON, JPEG", desc: "Handles data translation, formats, and vital encryption details.", unit: "Data" },
    { num: 5, name: "Session", protocol: "NetBIOS, RPC sockets", desc: "Establishes, maintains, and tears down communication loops between applications.", unit: "Data" },
    { num: 4, name: "Transport", protocol: "TCP, UDP", desc: "Guarantees packet reliability, flow controls, and targets Port Addresses.", unit: "Segments" },
    { num: 3, name: "Network", protocol: "IPv4, IPv6, ICMP", desc: "Performs logical global addressing and routing. Determines geographical paths.", unit: "Packets" },
    { num: 2, name: "Data Link", protocol: "Ethernet (MAC), Wi-Fi", desc: "Handles node-to-node framing, local MAC address hops, and basic error detection.", unit: "Frames" },
    { num: 1, name: "Physical", protocol: "CAT6 Cables, Fiber, Air", desc: "Transmission of raw, unformatted bits over actual physical wires/radio wavelengths.", unit: "Bits" }
  ];

  const current = layers.find((l) => l.num === activeLayer) || layers[0];

  return (
    <div className="w-full h-full flex flex-col md:flex-row gap-5 p-4">
      {/* 7 Layers graphical stack block */}
      <div className="flex-1 flex flex-col justify-between gap-1.5 shrink-0 max-w-sm">
        {layers.map((layer) => {
          const isActive = activeLayer === layer.num;
          return (
            <button
              key={layer.num}
              onClick={() => setActiveLayer(layer.num)}
              className={`w-full py-2.5 px-4 rounded font-mono text-left text-xs transition border flex items-center justify-between ${
                isActive 
                  ? 'bg-emerald-500 text-slate-950 font-bold border-emerald-400 shadow-md shadow-emerald-500/10' 
                  : 'bg-slate-950 border-slate-900 text-slate-400 hover:border-slate-850 hover:text-slate-200'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold border ${isActive ? 'bg-slate-950 text-emerald-400 border-slate-950' : 'bg-slate-900 border-slate-800'}`}>
                  {layer.num}
                </span>
                <span>{layer.name} Layer</span>
              </div>
              <span className={`text-[10px] ${isActive ? 'text-slate-800' : 'text-slate-500'}`}>{layer.unit}</span>
            </button>
          );
        })}
      </div>

      {/* Layer detailed explanation */}
      <div className="flex-1 bg-slate-950 border border-slate-900 rounded-xl p-6 flex flex-col justify-between">
        <div className="space-y-4">
          <div className="border-b border-slate-900 pb-3 mb-2">
            <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase block">Layer {current.num} — Role & Protocols</span>
            <h3 className="text-lg font-bold text-slate-100 font-sans">{current.name} Layer</h3>
          </div>

          <p className="text-sm text-slate-300 leading-relaxed font-sans bg-slate-900/50 p-3 rounded border border-slate-850">
            {current.desc}
          </p>

          <div>
            <span className="text-[10px] font-mono uppercase text-slate-500 tracking-wider block mb-1">Standard Protocols Inside</span>
            <code className="text-xs font-mono bg-slate-900 text-emerald-300 px-3 py-1.5 rounded-md border border-slate-850 block">
              {current.protocol}
            </code>
          </div>

          <div className="flex gap-4 pt-1">
            <div>
              <span className="text-[9px] font-mono text-slate-500 uppercase">Information Format Unit</span>
              <span className="text-xs font-semibold text-slate-300 font-mono block">{current.unit}</span>
            </div>
          </div>
        </div>

        {/* Visual reference schema stack */}
        <div className="border border-dashed border-slate-850 p-4 rounded-lg bg-slate-900/20 flex justify-center mt-6">
          <span className="text-xs font-mono text-slate-400">
            {current.num === 1 && "🔌 Focus: Copper pins, Fiber glass core physical relays"}
            {current.num === 2 && "💻 Focus: Local Switch MAC-address routing blocks"}
            {current.num === 3 && "🗺️ Focus: Global Router IP-address path selection"}
            {current.num === 4 && "🚪 Focus: App Port routing (TCP / UDP reliable control)"}
            {current.num >= 5 && "🌐 Focus: Application level message formatting and rendering"}
          </span>
        </div>
      </div>
    </div>
  );
};


// ==========================================
// SLIDE 17: Performance Latency Sandbox
// ==========================================
export const PerformanceSandbox: React.FC = () => {
  const [latency, setLatency] = useState<number>(30); // in ms
  const [packetLoss, setPacketLoss] = useState<number>(0); // %

  const getSimulatedStatus = () => {
    if (packetLoss > 5) return { status: "CRITICAL BUFFERING", color: "text-red-400", bg: "bg-red-950/20 border-red-900/40" };
    if (latency > 150) return { status: "SEVERE LAGGING", color: "text-amber-400", bg: "bg-amber-950/20 border-amber-900/40" };
    return { status: "STABLE - EXCELLENT PERFORMANCE", color: "text-emerald-400", bg: "bg-emerald-950/20 border-emerald-900/40" };
  };

  const sim = getSimulatedStatus();

  return (
    <div className="w-full h-full flex flex-col p-4 justify-between">
      {/* Control sliders */}
      <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="text-xs font-mono text-slate-400 block mb-2 font-bold uppercase flex justify-between">
            <span>Latency (Ping RTT)</span>
            <span className="text-emerald-400">{latency} ms</span>
          </label>
          <input
            type="range"
            min="10"
            max="300"
            step="10"
            value={latency}
            onChange={(e) => setLatency(Number(e.target.value))}
            className="w-full accent-emerald-500 h-1 bg-slate-950 rounded-lg cursor-pointer"
          />
          <div className="flex justify-between text-[9px] text-slate-500 font-mono mt-1">
            <span>10ms (Fiber)</span>
            <span>300ms (Satellite)</span>
          </div>
        </div>

        <div>
          <label className="text-xs font-mono text-slate-400 block mb-2 font-bold uppercase flex justify-between">
            <span>Packet Loss (%)</span>
            <span className="text-emerald-400">{packetLoss} %</span>
          </label>
          <input
            type="range"
            min="0"
            max="15"
            step="1"
            value={packetLoss}
            onChange={(e) => setPacketLoss(Number(e.target.value))}
            className="w-full accent-emerald-500 h-1 bg-slate-950 rounded-lg cursor-pointer"
          />
          <div className="flex justify-between text-[9px] text-slate-500 font-mono mt-1">
            <span>0% (Perfect Wire)</span>
            <span>15% (Severe Static)</span>
          </div>
        </div>
      </div>

      {/* Real-time simulation feedback boxes */}
      <div className="flex-1 bg-slate-950 border border-slate-900 rounded-xl p-5 flex flex-col md:flex-row gap-5 items-stretch mt-4">
        
        {/* Netflix Buffer App */}
        <div className="flex-1 bg-slate-900/40 border border-slate-850 rounded-lg p-4 flex flex-col justify-between items-center min-h-[140px]">
          <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider block w-full">Netflix 4K Streaming</span>
          
          <div className="relative w-16 h-16 flex items-center justify-center">
            {packetLoss > 5 ? (
              <div className="w-10 h-10 rounded-full border-4 border-slate-800 border-t-red-500 animate-spin" />
            ) : latency > 180 ? (
              <div className="w-10 h-10 rounded-full border-4 border-slate-800 border-t-amber-500 animate-spin" />
            ) : (
              <CheckCircle2 className="w-12 h-12 text-emerald-400" />
            )}
          </div>

          <span className="text-[10px] font-mono text-slate-300">
            {packetLoss > 5 ? "Buffering (1080p fallback)" : latency > 180 ? "Slight resolution lag" : "Smooth 4K playback (Ready)"}
          </span>
        </div>

        {/* Discord Gaming Voice Call */}
        <div className="flex-1 bg-slate-900/40 border border-slate-850 rounded-lg p-4 flex flex-col justify-between items-center min-h-[140px]">
          <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider block w-full">Online Gaming (Ping)</span>
          
          <div className="text-center">
            <div className={`text-2xl font-bold font-mono ${latency > 150 ? 'text-red-500 animate-pulse' : 'text-emerald-400'}`}>
              {latency}ms
            </div>
            <span className="text-[9px] font-mono text-slate-500">PING LATENCY</span>
          </div>

          <span className="text-[10px] font-mono text-slate-300">
            {latency > 150 ? "⚠️ Heavy teleporting / lag spikes" : "🟢 Perfect instant controls feedback"}
          </span>
        </div>

      </div>

      {/* Simulator Log Status */}
      <div className={`border p-3.5 rounded-lg flex items-center justify-between gap-3 mt-4 ${sim.bg}`}>
        <div className="flex items-center gap-2">
          <AlertTriangle className={`w-4 h-4 ${sim.color}`} />
          <span className={`text-xs font-mono font-bold ${sim.color}`}>
            {sim.status}
          </span>
        </div>
        <span className="text-[10px] font-mono text-slate-500">Jitter range: {(latency * 0.15).toFixed(1)} ms</span>
      </div>
    </div>
  );
};


// ==========================================
// SLIDE 18: Wireshark Packet Capture Simulation
// ==========================================
interface PacketItem {
  id: number;
  time: string;
  source: string;
  dest: string;
  proto: string;
  len: number;
  info: string;
}

export const WiresharkConsole: React.FC = () => {
  const [filter, setFilter] = useState("");
  const [selectedPacket, setSelectedPacket] = useState<number | null>(1);

  const packets: PacketItem[] = [
    { id: 1, time: "0.0000", source: "192.168.1.100", dest: "192.168.1.1", proto: "DHCP", len: 342, info: "DHCP Discover - Transaction ID 0x3d2b" },
    { id: 2, time: "0.0124", source: "192.168.1.1", dest: "192.168.1.100", proto: "DHCP", len: 350, info: "DHCP Offer - IP 192.168.1.100" },
    { id: 3, time: "0.1420", source: "192.168.1.100", dest: "8.8.8.8", proto: "DNS", len: 74, info: "Standard query 0x1f2c A google.com" },
    { id: 4, time: "0.1855", source: "8.8.8.8", dest: "192.168.1.100", proto: "DNS", len: 90, info: "Standard query response 0x1f2c A 142.250.190.46" },
    { id: 5, time: "0.2104", source: "192.168.1.100", dest: "142.250.190.46", proto: "TCP", len: 66, info: "443 -> 80 [SYN] Seq=0 Win=64240 Len=0" },
    { id: 6, time: "0.2452", source: "142.250.190.46", dest: "192.168.1.100", proto: "TCP", len: 66, info: "80 -> 443 [SYN, ACK] Seq=0 Ack=1 Win=65535 Len=0" },
    { id: 7, time: "0.2453", source: "192.168.1.100", dest: "142.250.190.46", proto: "TCP", len: 54, info: "443 -> 80 [ACK] Seq=1 Ack=1 Win=64240 Len=0" },
    { id: 8, time: "0.3201", source: "192.168.1.100", dest: "142.250.190.46", proto: "TLS", len: 185, info: "Client Hello - TLS 1.3 Encryption setup request" },
    { id: 9, time: "0.4502", source: "192.168.1.100", dest: "192.168.1.1", proto: "ICMP", len: 74, info: "Echo (ping) request id=0x0001 seq=1 TTL=64" },
    { id: 10, time: "0.4521", source: "192.168.1.1", dest: "192.168.1.100", proto: "ICMP", len: 74, info: "Echo (ping) reply id=0x0001 seq=1 TTL=64" }
  ];

  const filteredPackets = packets.filter(p => {
    if (!filter) return true;
    const fLower = filter.toLowerCase();
    return p.proto.toLowerCase().includes(fLower) || p.source.includes(fLower) || p.dest.includes(fLower);
  });

  const currPkt = packets.find(p => p.id === selectedPacket) || packets[0];

  return (
    <div className="w-full h-full flex flex-col gap-3 p-4">
      {/* Filter and controls */}
      <div className="bg-slate-900 border border-slate-800 p-2.5 rounded-lg flex gap-3 items-center">
        <span className="text-xs font-mono text-emerald-400 flex items-center gap-1.5 font-bold">
          <Search className="w-4 h-4 text-emerald-400" /> Filter:
        </span>
        <input
          type="text"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Type 'dns', 'tcp', 'icmp', 'dhcp' to filter capture..."
          className="flex-1 bg-slate-950 border border-slate-800 rounded px-2.5 py-1 text-xs text-slate-100 font-mono focus:outline-none focus:border-emerald-500"
        />
        <button
          onClick={() => setFilter("")}
          className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono px-2 py-1 rounded"
        >
          Clear
        </button>
      </div>

      {/* Main split screens */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-3 min-h-0">
        {/* Packet list table */}
        <div className="lg:col-span-2 bg-slate-950 border border-slate-900 rounded-lg overflow-y-auto max-h-[180px] lg:max-h-[250px]">
          <table className="w-full text-left font-mono text-[10px]">
            <thead className="bg-slate-900 text-slate-400 sticky top-0 uppercase border-b border-slate-800">
              <tr>
                <th className="p-2">No.</th>
                <th className="p-2">Time</th>
                <th className="p-2">Source</th>
                <th className="p-2">Destination</th>
                <th className="p-2">Protocol</th>
                <th className="p-2">Length</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-900 text-slate-300">
              {filteredPackets.map((p) => (
                <tr
                  key={p.id}
                  onClick={() => setSelectedPacket(p.id)}
                  className={`cursor-pointer hover:bg-slate-900 transition ${
                    selectedPacket === p.id 
                      ? 'bg-emerald-950/40 text-emerald-400 font-semibold border-y border-emerald-500/20' 
                      : p.proto === 'TCP' ? 'bg-slate-950' : p.proto === 'DNS' ? 'bg-indigo-950/10' : 'bg-slate-950'
                  }`}
                >
                  <td className="p-2">{p.id}</td>
                  <td className="p-2 text-slate-500">{p.time}</td>
                  <td className="p-2">{p.source}</td>
                  <td className="p-2">{p.dest}</td>
                  <td className="p-2">
                    <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold ${
                      p.proto === 'TCP' ? 'bg-blue-950 text-blue-400' :
                      p.proto === 'DNS' ? 'bg-indigo-950 text-indigo-400' :
                      p.proto === 'DHCP' ? 'bg-amber-950 text-amber-400' :
                      p.proto === 'TLS' ? 'bg-purple-950 text-purple-400' : 'bg-slate-900 text-slate-400'
                    }`}>
                      {p.proto}
                    </span>
                  </td>
                  <td className="p-2 text-slate-500">{p.len}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Packet Hex/Inspect Details */}
        <div className="bg-slate-950 border border-slate-900 rounded-lg p-3 flex flex-col justify-between overflow-y-auto max-h-[140px] lg:max-h-[250px]">
          <div>
            <span className="text-[9px] font-mono text-emerald-400 uppercase font-bold block mb-1.5 border-b border-slate-900 pb-1">
              Packet Dissector — Item #{currPkt.id}
            </span>
            <div className="space-y-2 text-[10px] font-mono text-slate-400">
              <div>
                <span className="text-slate-500 uppercase block text-[8px]">Layer 2 Frame Link</span>
                MAC Address: Source NIC --&gt; Gateway Router
              </div>
              <div>
                <span className="text-slate-500 uppercase block text-[8px]">Layer 3 IPv4 Packet</span>
                Source: {currPkt.source} | Dest: {currPkt.dest}
              </div>
              <div>
                <span className="text-slate-500 uppercase block text-[8px]">Layer 4 Segment Info</span>
                Header details: length={currPkt.len} bytes, protocol={currPkt.proto}
              </div>
            </div>
          </div>

          <div className="mt-3 bg-slate-900/30 p-2 rounded text-[9px] text-slate-500 leading-relaxed font-mono">
            <strong>Payload Summary:</strong> {currPkt.info}
          </div>
        </div>
      </div>
    </div>
  );
};


// ==========================================
// SLIDE 19: Nmap Terminal Simulation
// ==========================================
export const NmapTerminal: React.FC = () => {
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    "ayush@network-lab:~$ _",
  ]);
  const [isScanning, setIsScanning] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const runCommand = (cmd: string) => {
    setIsScanning(true);
    setTerminalLogs((prev) => [
      ...prev.filter(l => l !== "ayush@network-lab:~$ _"),
      `ayush@network-lab:~$ ${cmd}`,
      "Starting Nmap 7.92 ( https://nmap.org ) at 2026-07-09...",
    ]);

    setTimeout(() => {
      if (cmd === 'nmap localhost') {
        setTerminalLogs((prev) => [
          ...prev,
          "Initiating ARP Ping Scan against localhost...",
          "Nmap scan report for localhost (127.0.0.1)",
          "Host is up (0.00004s latency).",
          "Not shown: 997 closed ports",
          "PORT     STATE SERVICE",
          "22/tcp   open  ssh",
          "80/tcp   open  http",
          "443/tcp  open  https",
          "Nmap done: 1 IP address scanned (1 host up) in 1.42 seconds",
          "ayush@network-lab:~$ _"
        ]);
      } else if (cmd === 'nmap scanme.nmap.org') {
        setTerminalLogs((prev) => [
          ...prev,
          "DNS resolution of scanme.nmap.org successful...",
          "Nmap scan report for scanme.nmap.org (45.33.32.156)",
          "Host is up (0.084s latency).",
          "Not shown: 995 closed ports",
          "PORT     STATE SERVICE",
          "22/tcp   open  ssh",
          "80/tcp   open  http",
          "9929/tcp open  nping-echo",
          "Nmap done: 1 IP address scanned (1 host up) in 3.12 seconds",
          "ayush@network-lab:~$ _"
        ]);
      } else {
        // nmap -sV
        setTerminalLogs((prev) => [
          ...prev,
          "Scanning ports with version fingerprint detection...",
          "Nmap scan report for scanme.nmap.org (45.33.32.156)",
          "PORT     STATE SERVICE VERSION",
          "22/tcp   open  ssh     OpenSSH 6.6.1p1 (Ubuntu)",
          "80/tcp   open  http    Apache httpd 2.4.7 ((Ubuntu))",
          "9929/tcp open  nping   Nping echo service",
          "Service Info: OS: Linux; CPE: cpe:/o:linux:linux_kernel",
          "Nmap done: 1 IP address scanned in 4.88 seconds",
          "ayush@network-lab:~$ _"
        ]);
      }
      setIsScanning(false);
    }, 2500);
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [terminalLogs]);

  return (
    <div className="w-full h-full flex flex-col gap-3 p-4">
      {/* Preset Command Buttons */}
      <div className="bg-slate-900 border border-slate-800 p-2.5 rounded-lg flex flex-wrap gap-2 items-center">
        <span className="text-xs font-mono text-emerald-400 font-bold uppercase shrink-0">Click Command Presets:</span>
        <button
          onClick={() => runCommand('nmap localhost')}
          disabled={isScanning}
          className="bg-slate-950 hover:bg-slate-850 disabled:opacity-50 text-emerald-400 font-mono text-[11px] px-3 py-1.5 rounded border border-slate-800 hover:border-emerald-500/50 transition cursor-pointer"
        >
          nmap localhost
        </button>
        <button
          onClick={() => runCommand('nmap scanme.nmap.org')}
          disabled={isScanning}
          className="bg-slate-950 hover:bg-slate-850 disabled:opacity-50 text-emerald-400 font-mono text-[11px] px-3 py-1.5 rounded border border-slate-800 hover:border-emerald-500/50 transition cursor-pointer"
        >
          nmap scanme.nmap.org
        </button>
        <button
          onClick={() => runCommand('nmap -sV scanme.nmap.org')}
          disabled={isScanning}
          className="bg-slate-950 hover:bg-slate-850 disabled:opacity-50 text-emerald-400 font-mono text-[11px] px-3 py-1.5 rounded border border-slate-800 hover:border-emerald-500/50 transition cursor-pointer"
        >
          nmap -sV scanme.nmap.org
        </button>
      </div>

      {/* Terminal Display */}
      <div 
        ref={scrollRef}
        className="flex-1 bg-slate-950 border border-slate-900 rounded-xl p-4 font-mono text-[11px] text-slate-300 overflow-y-auto max-h-[220px] lg:max-h-[300px] leading-relaxed select-text"
      >
        {terminalLogs.map((log, idx) => (
          <div key={idx} className={log.startsWith("ayush@") ? "text-emerald-400" : "text-slate-300"}>
            {log}
          </div>
        ))}
        {isScanning && (
          <div className="text-emerald-500 animate-pulse mt-1">Scanning network ports... checking active service banners...</div>
        )}
      </div>
    </div>
  );
};


// ==========================================
// SLIDE 20: Career Path Bento Grid
// ==========================================
export const CareerPathGrid: React.FC = () => {
  const [activeCareer, setActiveCareer] = useState<string | null>(null);

  const careers = [
    {
      title: "Cybersecurity Analyst",
      brief: "Secures organization boundaries and inspects protocols.",
      skills: "Wireshark, Firewalls, Nmap, TCP/IP structures",
      salary: "$85,000 - $120,000+",
      role: "Audits network logs, creates threat defense matrices, detects intrusions, and protects databases."
    },
    {
      title: "Cloud Architect",
      brief: "Builds distributed virtual cloud backbones.",
      skills: "AWS, Azure, GCP, VPC design, DNS, Subnets",
      salary: "$110,000 - $160,000+",
      role: "Designs massive, secure multi-region web pipelines, handles auto-scaling servers, and configures CDNs."
    },
    {
      title: "DevOps Engineer",
      brief: "Establishes CI/CD code delivery automation.",
      skills: "Docker, Kubernetes, Linux servers, REST APIs",
      salary: "$95,000 - $140,000+",
      role: "Ensures modern web applications remain online 24/7 with seamless delivery and zero latency spikes."
    },
    {
      title: "AI Infrastructure Architect",
      brief: "Wires GPU supercomputing fabrics.",
      skills: "RoCE, InfiniBand networks, hardware fabrics",
      salary: "$130,000 - $200,000+",
      role: "Enables ultra-low latency cluster synchronization to train global models like Gemini without processing lags."
    }
  ];

  return (
    <div className="w-full h-full flex flex-col justify-between p-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1 items-stretch">
        {careers.map((c) => (
          <div
            key={c.title}
            onClick={() => setActiveCareer(c.title === activeCareer ? null : c.title)}
            className={`border rounded-xl p-4 flex flex-col justify-between cursor-pointer transition-all ${
              activeCareer === c.title 
                ? 'bg-emerald-950/20 border-emerald-500 shadow-md shadow-emerald-500/5' 
                : 'bg-slate-950 border-slate-900 hover:border-slate-800'
            }`}
          >
            <div>
              <div className="flex justify-between items-start">
                <h4 className="text-sm font-bold text-slate-100">{c.title}</h4>
                <ArrowUpRight className="w-4 h-4 text-slate-500" />
              </div>
              <p className="text-xs text-slate-400 mt-1 font-sans">{c.brief}</p>
              
              {activeCareer === c.title && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-3 pt-3 border-t border-slate-800/60 text-xs font-sans text-slate-300 space-y-2"
                >
                  <div><strong>Focus:</strong> {c.role}</div>
                  <div><strong>Key Toolkit:</strong> <span className="font-mono text-emerald-400">{c.skills}</span></div>
                </motion.div>
              )}
            </div>

            <div className="text-[10px] font-mono text-slate-500 mt-4 border-t border-slate-900 pt-2 flex justify-between">
              <span>SALARY FOCUS</span>
              <span className="text-emerald-400 font-bold">{c.salary}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};


// ==========================================
// SLIDE 21: Summary Mind Map
// ==========================================
export const SummaryJourneyMap: React.FC = () => {
  const steps = [
    { title: "Hardware", desc: "NICs, switches, optical cables connecting raw data." },
    { title: "Addressing", desc: "MAC fingerprints + Logical IP geographical tags." },
    { title: "Handshaking", desc: "DHCP IP allocation and DNS lookup directories." },
    { title: "Protocols", desc: "TCP checks vs UDP rapid firing governs communication." },
    { title: "Diagnostics", desc: "Wireshark dissection + Nmap auditing secures boundaries." }
  ];

  return (
    <div className="w-full h-full flex flex-col p-4 justify-center items-center">
      <div className="space-y-4 max-w-lg w-full relative">
        <div className="absolute left-[15px] top-4 bottom-4 w-0.5 bg-slate-800 z-0" />

        {steps.map((s, idx) => (
          <div key={s.title} className="flex gap-4 relative z-10 items-start">
            <div className="w-8 h-8 rounded-full bg-emerald-950 border border-emerald-500 flex items-center justify-center text-emerald-400 font-mono text-xs font-bold shrink-0 shadow-[0_0_8px_rgba(16,185,129,0.15)]">
              {idx + 1}
            </div>
            <div className="bg-slate-900/50 border border-slate-850 p-3 rounded-lg flex-1">
              <h4 className="text-xs font-bold font-mono text-slate-200">{s.title} Concept</h4>
              <p className="text-[11px] text-slate-400 leading-relaxed font-sans mt-0.5">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};


// ==========================================
// SLIDE 22: Q&A Board Chat Simulator
// ==========================================
export const QABoardSimulator: React.FC = () => {
  const [messages, setMessages] = useState<{ sender: 'student' | 'speaker', text: string }[]>([
    { sender: 'student', text: "What is the physical reason that CAT6 copper cables are capped at ~100 meters?" },
    { sender: 'speaker', text: "Great question! That limit is due to signal attenuation. Copper wires have internal electrical resistance, which causes the voltage pulse to degrade and lose strength over long distances. High-frequency static also distorts the bits. Fiber optics bypass this using light beams!" }
  ]);
  const [inputVal, setInputVal] = useState("");

  const handleSend = () => {
    if (!inputVal) return;
    const newMsg = { sender: 'student' as const, text: inputVal };
    setMessages((prev) => [...prev, newMsg]);
    setInputVal("");

    // Simulate speaker reply
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { sender: 'speaker' as const, text: "Excellent query! In physical networks, routers use subnet mask stencils to immediately separate home-bound packets from global ones. This keeps local traffic isolated and fast!" }
      ]);
    }, 2000);
  };

  return (
    <div className="w-full h-full flex flex-col justify-between p-4 gap-3">
      {/* Board Scroll Area */}
      <div className="flex-1 bg-slate-950 border border-slate-900 rounded-xl p-4 overflow-y-auto max-h-[180px] lg:max-h-[250px] space-y-3">
        {messages.map((m, idx) => (
          <div key={idx} className={`flex flex-col ${m.sender === 'student' ? 'items-end' : 'items-start'}`}>
            <span className="text-[8px] font-mono text-slate-500 uppercase block mb-0.5">
              {m.sender === 'student' ? "STUDENT QUESTION" : "WORKSHOP INSTRUCTOR"}
            </span>
            <div className={`p-3 rounded-lg text-xs leading-relaxed max-w-sm ${
              m.sender === 'student' 
                ? 'bg-slate-900 border border-slate-800 text-slate-200' 
                : 'bg-emerald-950/20 border border-emerald-500/30 text-emerald-200'
            }`}>
              {m.text}
            </div>
          </div>
        ))}
      </div>

      {/* Input controls */}
      <div className="bg-slate-900 border border-slate-800 p-2 rounded-lg flex gap-2">
        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="Type a student question about subnets, ports, routers..."
          onKeyDown={(e) => { if (e.key === 'Enter') handleSend(); }}
          className="flex-1 bg-slate-950 border border-slate-800 rounded px-3 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
        />
        <button
          onClick={handleSend}
          className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold px-4 rounded text-xs flex items-center gap-1 cursor-pointer"
        >
          <Send className="w-3.5 h-3.5" /> Ask
        </button>
      </div>
    </div>
  );
};
