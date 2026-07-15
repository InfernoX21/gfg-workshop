import { SlideData } from '../types';

export const slidesData: SlideData[] = [
  {
    id: 1,
    title: "SKILL Exchange: Networking & Hardware Systems",
    subtitle: "An initiative by GFG Campus body ITER",
    bullets: [
      "Introduction to Computer Networking & Hardware Systems",
      "The invisible backbone of our digital world",
      "From physical copper wires to global wireless beams",
      "Demystifying the hardware that connects billions of devices"
    ],
    speakerNotes: "Welcome everyone to today's workshop! Today, we are going to demystify the magic of the internet. By the end of this hour, you won't just see the internet as a magic signal in the air; you'll understand the hardware, the cables, the addresses, and the protocols that make everything work, from WhatsApp to gaming.",
    transitionNote: "Let's start with a simple question to get our brains wired up.",
    audienceQuestion: "Who can tell me what happens in the first millisecond when you search something on Google?"
  },
  {
    id: 2,
    title: "Icebreaker: The Journey of a Message",
    subtitle: "What happens when you tap 'Send'?",
    bullets: [
      "How many of you used WhatsApp today?",
      "When you clicked 'Send'... what actually happened?",
      "Does it fly straight to your friend's phone?",
      "Spoiler: It takes a global, split-second voyage through fiber optics, routers, and servers!"
    ],
    speakerNotes: "Think about this: You tap 'Send' on WhatsApp. In less than a second, your friend sees the double blue checkmark. But your phone didn't talk directly to theirs. Your text was chopped into pieces, converted into light pulses, shot across oceans, sorted by giant computers, and reassembled. Let's trace that path!",
    transitionNote: "So, how do we define this entire ecosystem? What actually is a computer network?",
    audienceQuestion: "How many of you think your WhatsApp messages go through satellites vs undersea cables? (The answer might surprise you!)"
  },
  {
    id: 3,
    title: "What is Computer Networking?",
    subtitle: "Beyond the textbook definitions",
    bullets: [
      "A collection of interconnected devices sharing resources and information",
      "Communication: Enabling devices to talk using a shared language",
      "The Cloud: Just someone else's computer connected to yours",
      "Key Pillars: Access, Speed, Security, and Scalability"
    ],
    speakerNotes: "At its core, a computer network is simply two or more devices connected together so they can talk. When you use the 'Cloud', you are just accessing a computer sitting in a giant data center. To make this work, devices need physical links (cables/airwaves) and rules of communication (protocols).",
    transitionNote: "Networks come in all shapes and sizes depending on how far apart the devices are.",
    audienceQuestion: "If you connect your laptop to your wireless printer, are you using the 'Internet' or just a local network?"
  },
  {
    id: 4,
    title: "Types of Networks",
    subtitle: "From your pocket to the entire globe",
    bullets: [
      "PAN (Personal Area Network): Your personal bubble (Bluetooth, wireless buds)",
      "LAN (Local Area Network): A single building, room, or campus (College Lab, Home Wi-Fi)",
      "MAN (Metropolitan Area Network): Connecting a whole city (Cable TV, smart city nodes)",
      "WAN (Wide Area Network): Global scale connecting LANs (The actual Internet)"
    ],
    speakerNotes: "We categorize networks by their geographic span. PAN is for personal accessories. LAN is fast and secure, confined to one building. MAN spans cities, often run by telecom providers. WAN is the ultimate network of networks—the Internet itself. Understanding this scale helps engineers design appropriate network architectures.",
    transitionNote: "Now, how do we physically arrange these devices? This is where topology comes in.",
    audienceQuestion: "Which network type do you think has the highest latency and why?"
  },
  {
    id: 5,
    title: "Network Topologies",
    subtitle: "How we connect the dots",
    bullets: [
      "Bus: Devices daisy-chained on a single central cable",
      "Star: All devices connect to a central hub/switch (Most common today!)",
      "Ring: Circular data flow; each node passes data to its neighbor",
      "Mesh: Redundant, direct connections between almost all nodes",
      "Tree: Hybrid hierarchical structure (perfect for college campuses)"
    ],
    speakerNotes: "Topology is the geometric arrangement of a network. In the old days, we used Bus topology, but if the main cable cut, the whole network died. Today, your home and labs use Star topology: if one computer's wire breaks, only that computer loses connection. Mesh is expensive but is used for critical backbones because it never fails completely.",
    transitionNote: "Whether Star or Mesh, data has to travel through some physical medium. What are our options?",
    audienceQuestion: "Why do you think Star topology is favored over Bus or Ring in modern office buildings?"
  },
  {
    id: 6,
    title: "Network Transmission Media",
    subtitle: "The physical highways of data",
    bullets: [
      "Twisted Pair (Ethernet): Copper wires carrying electrical signals. Cheap, short distances (~100m).",
      "Coaxial Cable: Copper core with heavy shielding. Used for cable TV/broadband.",
      "Fiber Optic: Glass fibers carrying pulses of light. Ultra-fast, zero interference, long range.",
      "Wireless: Radio waves propagating through air (Wi-Fi, LTE, 5G)."
    ],
    speakerNotes: "Copper wire is cheap and easy, but suffers from electromagnetic noise and distance limits. Fiber optics are the superheroes of networking: they shoot light down flexible glass tubes. No interference, insane bandwidth, and they span oceans to connect continents. Wireless is convenient but gets blocked by walls and crowded airwaves.",
    transitionNote: "To hook up these media, we need special hardware devices. Let's meet the cast.",
    audienceQuestion: "Does anyone know how deep undersea fiber optic cables are laid, and what is one of their biggest physical threats?"
  },
  {
    id: 7,
    title: "The Network Hardware Lineup",
    subtitle: "Meet the gatekeepers and post offices",
    bullets: [
      "NIC (Network Interface Card): Your device's physical passport/plug.",
      "Switch: The local traffic controller. Connects devices *inside* a LAN.",
      "Router: The global navigator. Directs traffic *between* different networks.",
      "Modem: Translator. Converts analog ISP signals to digital and vice-versa.",
      "Access Point & Firewall: Extends Wi-Fi and filters out malicious traffic."
    ],
    speakerNotes: "Think of your NIC as your device's vocal cords. A Switch is like a smart office mailroom—it knows exactly which desk a letter goes to. A Router is the postal truck that moves letters between different cities (networks). A Modem is a translator, and a Firewall is the security guard checking IDs at the gate.",
    transitionNote: "Let's put all these actors together and see how data hops from your laptop to Google.",
    audienceQuestion: "What is the key difference between a Hub (old-school) and a Switch? (Hint: Think about yelling vs whispering!)"
  },
  {
    id: 8,
    title: "How Data Travels Through Hardware",
    subtitle: "The digital bucket brigade",
    bullets: [
      "Your Laptop creates a packet and hands it to the NIC",
      "The Switch receives it and forwards it to the Router",
      "The Router selects the fastest path to your ISP",
      "ISP carries it through undersea/backbone fiber lines to Google's Data Center",
      "Google's server responds, reversing the entire journey in milliseconds!"
    ],
    speakerNotes: "This flowchart shows the physical chain. Your laptop packages data, the NIC converts it to electrical/light pulses, the Switch delivers it locally to your home router, the router sends it to your ISP, and the ISP puts it on the optical superhighway. Google processes it and shoots it back. All of this happens faster than a blink of an eye!",
    transitionNote: "To make sure data goes to the *right* device, we need unique identifiers. First up: the MAC address.",
    audienceQuestion: "What happens if any one node in this flowchart goes offline?"
  },
  {
    id: 9,
    title: "MAC Address: The Physical ID",
    subtitle: "Your hardware's fingerprint",
    bullets: [
      "Media Access Control Address (48-bit hex format)",
      "Burned into the NIC during manufacturing—cannot be permanently changed",
      "Operates at OSI Layer 2 (Data Link Layer)",
      "Analogy: Your Aadhaar Card / National ID number",
      "Example format: 00:1A:2B:3C:4D:5E"
    ],
    speakerNotes: "Your MAC address is your hardware's birthmark. It's unique to every network card in the world. It doesn't tell us *where* you are in the world, just *who* you are. Think of it like your government ID: it identifies you uniquely, but it doesn't change when you travel to another city.",
    transitionNote: "But if your MAC address doesn't change when you travel, how does the internet locate you? Enter the IP Address.",
    audienceQuestion: "If you buy a new laptop, does its MAC address change when you bring it from college to your home?"
  },
  {
    id: 10,
    title: "IP Address: The Logical Address",
    subtitle: "Your digital mailing address",
    bullets: [
      "IPv4 (32-bit): 4 numbers (0-255) like 192.168.1.1 (Running out of addresses!)",
      "IPv6 (128-bit): Hexadecimal format like 2001:db8::ff00:42:8329 (Trillions available)",
      "Public IP: Visible to the global internet (provided by ISP)",
      "Private IP: Internal local address inside your home or college LAN",
      "Analogy: Your shipping or hotel room address (changes based on location)"
    ],
    speakerNotes: "An IP address is logical. It changes depending on where you plug in. It is like your hotel room number—it tells the network where to send packets *right now*. IPv4 gave us 4 billion addresses, which isn't enough for every phone, smart fridge, and watch. That's why we're migrating to IPv6, which has enough addresses to assign to every grain of sand on Earth!",
    transitionNote: "An IP address is split into two parts: your network neighborhood, and your specific device. How do we tell them apart?",
    audienceQuestion: "Can two devices on the same home network have the exact same Private IP address?"
  },
  {
    id: 11,
    title: "Subnet Mask: Drawing the Lines",
    subtitle: "Who's in my neighborhood?",
    bullets: [
      "Defines which part of the IP is the Network and which is the Host",
      "No binary jargon needed: It acts as a stencil over your IP",
      "Common Mask: 255.255.255.0 (First 3 segments are network, last is the host)",
      "Helps routers decide: 'Is this packet local, or do I need to send it outside?'",
      "Analogy: Area Code (080 for Bangalore) vs Personal Phone Number"
    ],
    speakerNotes: "If an IP is like a phone number, the Subnet Mask tells you which digits represent the country/city code, and which digits represent your house. If you are dialing a number with the same area code, your local switch connects you. If the area code is different, it routes it long-distance. That's subnetting in action!",
    transitionNote: "But who assigns these IPs and subnet masks to your phone when you connect to Wi-Fi? You don't type them manually!",
    audienceQuestion: "If your IP is 192.168.1.50 and your subnet mask is 255.255.255.0, is device 192.168.1.99 on your same local subnet?"
  },
  {
    id: 12,
    title: "DHCP: The Auto-IP Dispenser",
    subtitle: "Plug and Play magic",
    bullets: [
      "Dynamic Host Configuration Protocol",
      "Automatically leases IP addresses, gateway, DNS, and Subnet masks",
      "The D-O-R-A Process: Discover → Offer → Request → Acknowledge",
      "Prevents IP conflicts (two devices trying to use the same address)"
    ],
    speakerNotes: "Imagine walking into a hotel and immediately being handed a room key. That's DHCP. Your device shouts 'Is anyone there?' (Discover). The DHCP server responds 'Here's room 102' (Offer). Your device says 'I'll take room 102' (Request). The server says 'Locked in, enjoy your stay!' (Acknowledge). All in a fraction of a second.",
    transitionNote: "Now we have an IP, but humans hate numbers. We don't type 142.250.190.46 to search. We type google.com. How does that translate?",
    audienceQuestion: "What do you think happens when a DHCP lease expires while you are browsing the web?"
  },
  {
    id: 13,
    title: "DNS: The Phonebook of the Internet",
    subtitle: "Translating words to numbers",
    bullets: [
      "Domain Name System",
      "Translates human-readable names (google.com) to machine IP addresses",
      "Hierarchical system: Resolver → Root Servers → TLD (.com) → Authoritative",
      "Caching: Browsers and routers remember lookups to save time"
    ],
    speakerNotes: "DNS is the unsung hero of the internet. When you type google.com, your computer asks a DNS resolver: 'Hey, what's the IP for google.com?'. If it doesn't know, it climbs a ladder: asking Root servers, then .com servers, and finally google's own records server. It grabs the IP, brings it back, and your browser connects.",
    transitionNote: "Once we arrive at the server's IP address, we need to know *which service* we want to talk to. This is where Ports come in.",
    audienceQuestion: "If DNS servers worldwide went offline for 10 minutes, would the internet still be running? Could you still access websites?"
  },
  {
    id: 14,
    title: "Ports: The Virtual Doors",
    subtitle: "Which department do you want to talk to?",
    bullets: [
      "IP Address identifies the server; Port identifies the specific service/app",
      "Analogy: IP is the building address; Port is the department number",
      "Well-Known Ports: 0 to 1023 (Reserved for standard core protocols)",
      "HTTP (Web): Port 80 | HTTPS (Secure Web): Port 443",
      "SSH (Secure Shell): Port 22 | FTP (Files): Port 21 | DNS: Port 53"
    ],
    speakerNotes: "Imagine a giant corporate headquarters building. That's the IP. Inside, there's a Finance department, a Tech support department, and a Sales room. Those are ports. If you want a secure webpage, your browser knocks on Port 443. If you want to transfer files, it knocks on Port 21. Ports prevent services on the same server from getting their data mixed up.",
    transitionNote: "Now we have IP addresses and ports, but how do we establish a structured conversation? Let's talk about protocols.",
    audienceQuestion: "Why do secure websites (HTTPS) use a completely different port (443) than standard websites (80)?"
  },
  {
    id: 15,
    title: "Protocols: The Rules of Engagement",
    subtitle: "How computers agree to communicate",
    bullets: [
      "TCP (Transmission Control Protocol): Connection-oriented, guaranteed, slower. (Web browsing, email).",
      "UDP (User Datagram Protocol): Connectionless, fast, fire-and-forget. (Streaming, gaming).",
      "ICMP: Diagnostics and echo (The driving force behind 'ping')",
      "HTTP / HTTPS: Rules for requesting and delivering web pages."
    ],
    speakerNotes: "Protocols are just agreed-upon rules. TCP is like a registered letter: it requires a handshake, checks if all pages arrived, and asks for redelivery if a page is torn. UDP is like a postcard: throw it in the mail and hope it gets there. We use TCP for emails because you can't have missing letters. We use UDP for live gaming because speed is everything, and a dropped frame is better than a lagging one.",
    transitionNote: "These protocols are organized into a beautiful conceptual stack. Let's look at the OSI and TCP/IP models.",
    audienceQuestion: "If you are designing a Zoom video call app, would you prefer TCP or UDP for the audio/video stream?"
  },
  {
    id: 16,
    title: "OSI Model vs TCP/IP",
    subtitle: "The layers of the digital cake",
    bullets: [
      "OSI is a 7-layer reference model; TCP/IP is the practical 4-layer internet model",
      "Application Layer (HTTP, DNS): What the user interacts with",
      "Transport Layer (TCP, UDP): Ports, data segments, reliability",
      "Network Layer (IP): Routing, logical addresses, packet delivery",
      "Data Link & Physical (MAC, Cable): Ethernet frames, copper, fiber"
    ],
    speakerNotes: "Don't let the 7 layers scare you. It's just a way to split responsibilities. When you write a web page, you operate at the Application Layer. You don't care how the optical cables handle light pulses (Physical Layer)—the stack handles that for you. Each layer wraps the data from the layer above it, like nesting Russian dolls, and strips it on the way back up.",
    transitionNote: "Now that we know how networks are structured, how do we measure how *good* they are performing?",
    audienceQuestion: "At which layer of the OSI model does a modern Router operate?"
  },
  {
    id: 17,
    title: "Network Performance Metrics",
    subtitle: "Why is my game lagging?",
    bullets: [
      "Bandwidth: The width of your pipe (e.g., 100 Mbps). How much data *can* flow.",
      "Latency: Round-trip time (ping) in ms. How *fast* a packet travels.",
      "Throughput: The *actual* speed achieved after overhead and congestion.",
      "Packet Loss: Percentage of data blocks lost in transit (buffering, static).",
      "Jitter: Variation in latency. The ultimate enemy of voice/video calls."
    ],
    speakerNotes: "People always buy '100 Mbps' thinking it's speed. That's Bandwidth—the width of your pipe. Latency is how fast a single droplet of water travels through it. For downloading a movie, you want high bandwidth. But for online gaming, you want low latency (a low ping). Jitter is when the packets arrive out of rhythm, causing voice cuts and robotic sounds during Discord calls.",
    transitionNote: "Enough slides! Let's look at real packets flying through the air using Wireshark.",
    audienceQuestion: "Why does your ping spike when someone else in your house starts downloading a large file?"
  },
  {
    id: 18,
    title: "Live Demo: Wireshark Packet Analysis",
    subtitle: "X-ray vision for your network",
    bullets: [
      "Wireshark captures and decodes packets flowing through your NIC",
      "See the 3-Way Handshake (SYN → SYN-ACK → ACK) in real-time",
      "Snoop on DNS lookups to see what websites are being queried",
      "Analyze encrypted TLS handshakes that secure your credit card details",
      "Common Filters: 'dns', 'tcp.port == 443', 'http', 'icmp' (ping)"
    ],
    speakerNotes: "Wireshark is the ultimate diagnostic tool. It lets you capture data straight from the wire and look inside. If a website is unencrypted (HTTP), you can read passwords in plain text! If it's HTTPS, you'll see the TLS handshake, and then everything turns into encrypted gibberish. Let's look at how we can analyze queries and ping requests.",
    transitionNote: "But how do security engineers scan a whole network to find which doors are open? They use Nmap.",
    audienceQuestion: "If you analyze a secure bank transaction in Wireshark, what is the only thing you can read in clear text?"
  },
  {
    id: 19,
    title: "Live Demo: Network Scanning with Nmap",
    subtitle: "Knocking on virtual doors",
    bullets: [
      "Nmap (Network Mapper) scans hosts to discover open ports and services",
      "Detects operating systems and version numbers of active servers",
      "Basic Scan: 'nmap localhost' (Self-test of active services)",
      "Targeted Scan: 'nmap scanme.nmap.org' (Legit, authorized target)",
      "Ethical Warning: Never scan networks you do not own or have explicit written permission to test!"
    ],
    speakerNotes: "Nmap is like walking down a hotel hallway and rattling all the doorknobs to see which rooms are unlocked. It is used by network admins to find security gaps, and by hackers to find entrance points. We can run standard commands to discover what services are running. Remember, unauthorized scanning can get you blocked, fired, or even prosecuted—always scan responsibly!",
    transitionNote: "Networking isn't just theory—it is a massive, high-paying career field. Where can this take you?",
    audienceQuestion: "What do you think is the danger of running a server with port 22 (SSH) open to the public internet with a simple password?"
  },
  {
    id: 20,
    title: "Where Networking Leads",
    subtitle: "Career horizons in engineering",
    bullets: [
      "Cybersecurity & Pen Testing: Guarding boundaries and auditing holes",
      "Cloud Architecture (AWS/GCP): Designing global distributed backbones",
      "DevOps / Site Reliability: Keeping high-scale web giants online",
      "Network Engineering: Architecting hardware for massive corporations",
      "AI Infrastructure: Connecting thousands of GPUs with ultra-low latency"
    ],
    speakerNotes: "Every single tech hot topic—from ChatGPT to AWS to cybersecurity—relies heavily on networking. AI data centers require custom ultra-fast networking to connect thousands of GPUs. Cloud architects need to know subnets inside out to design VPCs. Cybersecurity specialists are useless if they don't understand ports and protocols. This is the foundation of everything!",
    transitionNote: "Let's review the epic journey we've taken in the last hour.",
    audienceQuestion: "Which of these career paths sounds the most exciting to you?"
  },
  {
    id: 21,
    title: "Summary: The Connected Map",
    subtitle: "Your networking cheat sheet",
    bullets: [
      "Hardware (NICs, Switches, Routers) connect the physical world",
      "Addresses (MAC = who you are, IP = where you are) enable routing",
      "DHCP dispenses settings, DNS translates words to IPs",
      "Protocols (TCP/UDP) govern how packets travel across OSI Layers",
      "Diagnostics (Wireshark, Nmap) let you audit, analyze, and secure"
    ],
    speakerNotes: "Look at how far we have come! We started with WhatsApp, traced it through Ethernet and Fiber cables, sorted it with Switches and Routers, addressed it using MAC and IP addresses, automated it with DHCP, translated names with DNS, governed it with TCP/UDP protocols across the OSI stack, and analyzed it with tools. You now understand how the internet works!",
    transitionNote: "Now, I want to hear from you. What questions do you have?",
    audienceQuestion: "Which of these concepts was the biggest 'Aha!' moment for you today?"
  },
  {
    id: 22,
    title: "Questions & Discussion",
    subtitle: "Thank you for attending the workshop!",
    bullets: [
      "Q&A Session: Ask anything about hardware, networking, or careers",
      "Keep practicing: Set up Wireshark on your own machine",
      "Stay ethical: Explore, learn, and secure!",
      "Slide deck and interactive sandboxes are fully open for you"
    ],
    speakerNotes: "Thank you so much for your time and participation! You've been an amazing audience. I want to open up the floor to any questions you have about network engineering, security, careers, or any of the hard concepts like subnetting or DHCP we went over today. Let's discuss!",
    transitionNote: "End of presentation.",
    audienceQuestion: "What networking project are you going to try building first?"
  }
];
