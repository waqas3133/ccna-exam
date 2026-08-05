/**
 * CCNA Certification Examination Question Dataset
 * 140 Questions categorized into 11 domain topics with detailed explanations.
 */

window.EXAM_QUESTIONS = [
  // 1. Networking Fundamentals (Q1 - Q8)
  {
    id: 1,
    topic: "Networking Fundamentals",
    question: "A computer network is a collection of:",
    options: ["Unconnected devices", "Interconnected devices", "Only servers", "Only routers"],
    answerIndex: 1,
    explanation: "A computer network consists of two or more interconnected computing devices that communicate and share resources."
  },
  {
    id: 2,
    topic: "Networking Fundamentals",
    question: "Which device connects different networks?",
    options: ["Switch", "Hub", "Router", "Repeater"],
    answerIndex: 2,
    explanation: "Routers operate at Layer 3 (Network Layer) to route packets across different networks and IP subnets."
  },
  {
    id: 3,
    topic: "Networking Fundamentals",
    question: "Which device connects devices within the same LAN?",
    options: ["Switch", "Modem", "Router", "Firewall"],
    answerIndex: 0,
    explanation: "Switches connect devices within the same Local Area Network (LAN) using MAC addresses at Layer 2."
  },
  {
    id: 4,
    topic: "Networking Fundamentals",
    question: "LAN stands for:",
    options: ["Large Area Network", "Local Area Network", "Long Access Network", "Limited Area Node"],
    answerIndex: 1,
    explanation: "LAN stands for Local Area Network, covering a localized geographical area such as an office or home."
  },
  {
    id: 5,
    topic: "Networking Fundamentals",
    question: "WAN stands for:",
    options: ["Wide Area Network", "Wireless Access Network", "Web Area Network", "Wide Access Node"],
    answerIndex: 0,
    explanation: "WAN stands for Wide Area Network, connecting LANs across large geographical areas."
  },
  {
    id: 6,
    topic: "Networking Fundamentals",
    question: "Which topology uses a central connecting device?",
    options: ["Bus", "Ring", "Star", "Mesh"],
    answerIndex: 2,
    explanation: "In a Star topology, all network nodes connect directly to a central hub or switch."
  },
  {
    id: 7,
    topic: "Networking Fundamentals",
    question: "A network interface card is commonly called:",
    options: ["NIC", "RAM", "CPU", "IOS"],
    answerIndex: 0,
    explanation: "NIC stands for Network Interface Card, providing physical connectivity to network media."
  },
  {
    id: 8,
    topic: "Networking Fundamentals",
    question: "Which device broadcasts incoming data to every port?",
    options: ["Router", "Switch", "Hub", "Firewall"],
    answerIndex: 2,
    explanation: "Hubs operate at Layer 1 and retransmit incoming electrical signals to all connected ports without intelligence."
  },

  // 2. OSI and TCP/IP Models (Q9 - Q20)
  {
    id: 9,
    topic: "OSI and TCP/IP Models",
    question: "How many layers are present in the OSI model?",
    options: ["4", "5", "6", "7"],
    answerIndex: 3,
    explanation: "The OSI model consists of 7 layers: Physical, Data Link, Network, Transport, Session, Presentation, Application."
  },
  {
    id: 10,
    topic: "OSI and TCP/IP Models",
    question: "Which is the first/lower layer of the OSI model?",
    options: ["Application", "Physical", "Transport", "Network"],
    answerIndex: 1,
    explanation: "Layer 1 of the OSI model is the Physical Layer, dealing with raw bit transmission over physical media."
  },
  {
    id: 11,
    topic: "OSI and TCP/IP Models",
    question: "Which is the top layer of the OSI model?",
    options: ["Application", "Session", "Network", "Transport"],
    answerIndex: 0,
    explanation: "Layer 7 of the OSI model is the Application Layer, interfacing directly with user application software."
  },
  {
    id: 12,
    topic: "OSI and TCP/IP Models",
    question: "Routing is performed at which OSI layer?",
    options: ["Physical", "Data Link", "Network", "Session"],
    answerIndex: 2,
    explanation: "Routing and logical IP addressing occur at Layer 3 (Network Layer)."
  },
  {
    id: 13,
    topic: "OSI and TCP/IP Models",
    question: "Switching and MAC addressing mainly operate at:",
    options: ["Layer 1", "Layer 2", "Layer 3", "Layer 7"],
    answerIndex: 1,
    explanation: "Ethernet switching and hardware MAC addresses operate at Layer 2 (Data Link Layer)."
  },
  {
    id: 14,
    topic: "OSI and TCP/IP Models",
    question: "TCP and UDP operate at which layer?",
    options: ["Transport", "Network", "Physical", "Presentation"],
    answerIndex: 0,
    explanation: "TCP and UDP are Layer 4 (Transport Layer) protocols responsible for end-to-end communication."
  },
  {
    id: 15,
    topic: "OSI and TCP/IP Models",
    question: "Encryption and data formatting are functions of:",
    options: ["Physical layer", "Network layer", "Presentation layer", "Data Link layer"],
    answerIndex: 2,
    explanation: "The Presentation Layer (Layer 6) manages data formatting, compression, and encryption/decryption."
  },
  {
    id: 16,
    topic: "OSI and TCP/IP Models",
    question: "Which PDU is used at the Transport layer?",
    options: ["Frame", "Packet", "Segment", "Bit"],
    answerIndex: 2,
    explanation: "The Protocol Data Unit (PDU) at Layer 4 (Transport) is called a Segment (or Datagram for UDP)."
  },
  {
    id: 17,
    topic: "OSI and TCP/IP Models",
    question: "Which PDU is used at the Network layer?",
    options: ["Packet", "Frame", "Bit", "Segment"],
    answerIndex: 0,
    explanation: "The PDU at Layer 3 (Network) is a Packet."
  },
  {
    id: 18,
    topic: "OSI and TCP/IP Models",
    question: "Which PDU is used at the Data Link layer?",
    options: ["Packet", "Frame", "Segment", "Data"],
    answerIndex: 1,
    explanation: "The PDU at Layer 2 (Data Link) is a Frame."
  },
  {
    id: 19,
    topic: "OSI and TCP/IP Models",
    question: "Which protocol is connection-oriented?",
    options: ["UDP", "TCP", "IP", "ARP"],
    answerIndex: 1,
    explanation: "TCP (Transmission Control Protocol) establishes a 3-way handshake before transmitting data."
  },
  {
    id: 20,
    topic: "OSI and TCP/IP Models",
    question: "Which protocol is connectionless and faster?",
    options: ["TCP", "FTP", "UDP", "SSH"],
    answerIndex: 2,
    explanation: "UDP (User Datagram Protocol) is connectionless, offering low latency without packet acknowledgments."
  },

  // 3. IPv4, Subnetting and IPv6 (Q21 - Q34)
  {
    id: 21,
    topic: "IPv4, Subnetting and IPv6",
    question: "An IPv4 address contains how many bits?",
    options: ["16", "32", "64", "128"],
    answerIndex: 1,
    explanation: "IPv4 addresses are 32-bit binary numbers formatted as four 8-bit octets separated by dots."
  },
  {
    id: 22,
    topic: "IPv4, Subnetting and IPv6",
    question: "An IPv6 address contains how many bits?",
    options: ["32", "48", "64", "128"],
    answerIndex: 3,
    explanation: "IPv6 addresses are 128-bit hexadecimal values providing a vast address space."
  },
  {
    id: 23,
    topic: "IPv4, Subnetting and IPv6",
    question: "What is the default subnet mask of Class A?",
    options: ["255.0.0.0", "255.255.0.0", "255.255.255.0", "255.255.255.255"],
    answerIndex: 0,
    explanation: "Class A IP addresses use a default subnet mask of 255.0.0.0 (/8)."
  },
  {
    id: 24,
    topic: "IPv4, Subnetting and IPv6",
    question: "What is the default subnet mask of Class B?",
    options: ["255.0.0.0", "255.255.0.0", "255.255.255.0", "255.255.255.252"],
    answerIndex: 1,
    explanation: "Class B IP addresses use a default subnet mask of 255.255.0.0 (/16)."
  },
  {
    id: 25,
    topic: "IPv4, Subnetting and IPv6",
    question: "What is the default subnet mask of Class C?",
    options: ["255.0.0.0", "255.255.0.0", "255.255.255.0", "255.255.255.255"],
    answerIndex: 2,
    explanation: "Class C IP addresses use a default subnet mask of 255.255.255.0 (/24)."
  },
  {
    id: 26,
    topic: "IPv4, Subnetting and IPv6",
    question: "Which address is a private Class A address?",
    options: ["8.8.8.8", "10.0.0.1", "172.50.0.1", "200.1.1.1"],
    answerIndex: 1,
    explanation: "RFC 1918 defines 10.0.0.0 to 10.255.255.255 as the private Class A range."
  },
  {
    id: 27,
    topic: "IPv4, Subnetting and IPv6",
    question: "Which is the Class C private address range?",
    options: ["10.0.0.0/8", "172.16.0.0/12", "192.168.0.0/16", "224.0.0.0/4"],
    answerIndex: 2,
    explanation: "The Class C private range according to RFC 1918 is 192.168.0.0/16."
  },
  {
    id: 28,
    topic: "IPv4, Subnetting and IPv6",
    question: "Which address is used for IPv4 loopback testing?",
    options: ["127.0.0.1", "192.168.1.1", "255.255.255.255", "0.0.0.0"],
    answerIndex: 0,
    explanation: "127.0.0.1 is the IPv4 loopback address reserved to test local TCP/IP stack functionality."
  },
  {
    id: 29,
    topic: "IPv4, Subnetting and IPv6",
    question: "The IPv6 loopback address is:",
    options: ["::", "::1", "FE80::1", "FF00::1"],
    answerIndex: 1,
    explanation: "In IPv6, ::1 represents the loopback address equivalent to 127.0.0.1 in IPv4."
  },
  {
    id: 30,
    topic: "IPv4, Subnetting and IPv6",
    question: "How many usable hosts are available in a /24 network?",
    options: ["256", "254", "252", "255"],
    answerIndex: 1,
    explanation: "A /24 subnet has 2^8 = 256 total IP addresses. Subtracting Network ID and Broadcast IP leaves 254 usable host addresses."
  },
  {
    id: 31,
    topic: "IPv4, Subnetting and IPv6",
    question: "Which formula calculates usable IPv4 hosts?",
    options: ["2^n", "2^n - 1", "2^n - 2", "n^2"],
    answerIndex: 2,
    explanation: "The formula is 2^n - 2, where n is the number of host bits. We subtract 2 for the Network and Broadcast addresses."
  },
  {
    id: 32,
    topic: "IPv4, Subnetting and IPv6",
    question: "The subnet mask for /26 is:",
    options: ["255.255.255.0", "255.255.255.128", "255.255.255.192", "255.255.255.224"],
    answerIndex: 2,
    explanation: "A /26 prefix has 26 network bits. The last octet has 2 network bits (128 + 64 = 192), giving 255.255.255.192."
  },
  {
    id: 33,
    topic: "IPv4, Subnetting and IPv6",
    question: "A /30 network provides how many usable host addresses?",
    options: ["2", "4", "6", "14"],
    answerIndex: 0,
    explanation: "A /30 network leaves 2 host bits (2^2 = 4 addresses). Minus network and broadcast, it yields 2 usable host IPs, perfect for point-to-point links."
  },
  {
    id: 34,
    topic: "IPv4, Subnetting and IPv6",
    question: "Which protocol maps an IPv4 address to a MAC address?",
    options: ["DNS", "ARP", "DHCP", "HTTP"],
    answerIndex: 1,
    explanation: "ARP (Address Resolution Protocol) resolves a known IP address to an unknown MAC address on a local segment."
  },

  // 4. Switches, VLANs and STP (Q35 - Q45)
  {
    id: 35,
    topic: "Switches, VLANs and STP",
    question: "A switch learns addresses using the:",
    options: ["IP routing table", "MAC address table", "ARP server", "DNS table"],
    answerIndex: 1,
    explanation: "Switches inspect incoming frame source MAC addresses to build their MAC address table (CAM table)."
  },
  {
    id: 36,
    topic: "Switches, VLANs and STP",
    question: "A VLAN is used to create separate:",
    options: ["Collision cables", "Broadcast domains", "IP protocols", "Physical routers"],
    answerIndex: 1,
    explanation: "Virtual LANs (VLANs) partition a single physical switch into logical broadcast domains."
  },
  {
    id: 37,
    topic: "Switches, VLANs and STP",
    question: "Which VLAN exists by default on Cisco switches?",
    options: ["VLAN 0", "VLAN 1", "VLAN 10", "VLAN 100"],
    answerIndex: 1,
    explanation: "VLAN 1 is the default administrative and native VLAN on Cisco Ethernet switches."
  },
  {
    id: 38,
    topic: "Switches, VLANs and STP",
    question: "Which port normally carries traffic for one VLAN?",
    options: ["Trunk port", "Access port", "Console port", "WAN port"],
    answerIndex: 1,
    explanation: "An Access port belongs to a single assigned VLAN and carries untagged traffic to end user devices."
  },
  {
    id: 39,
    topic: "Switches, VLANs and STP",
    question: "Which port carries traffic for multiple VLANs?",
    options: ["Access port", "Console port", "Trunk port", "Serial port"],
    answerIndex: 2,
    explanation: "A Trunk port carries traffic across multiple VLANs over a single physical link using 802.1Q tagging."
  },
  {
    id: 40,
    topic: "Switches, VLANs and STP",
    question: "Which standard is used for VLAN trunking?",
    options: ["IEEE 802.1Q", "IEEE 802.11", "IEEE 802.3af", "IEEE 802.1X"],
    answerIndex: 0,
    explanation: "IEEE 802.1Q is the industry standard protocol for tagging VLAN information on trunk links."
  },
  {
    id: 41,
    topic: "Switches, VLANs and STP",
    question: "STP stands for:",
    options: ["Secure Transfer Protocol", "Spanning Tree Protocol", "Standard Trunk Protocol", "Switch Transport Process"],
    answerIndex: 1,
    explanation: "STP stands for Spanning Tree Protocol (IEEE 802.1D)."
  },
  {
    id: 42,
    topic: "Switches, VLANs and STP",
    question: "The main purpose of STP is to prevent:",
    options: ["IP addressing", "Layer 2 loops", "Routing updates", "Encryption"],
    answerIndex: 1,
    explanation: "STP prevents physical switching loops and broadcast storms at Layer 2 by blocking redundant paths."
  },
  {
    id: 43,
    topic: "Switches, VLANs and STP",
    question: "RSTP is faster than:",
    options: ["DNS", "DHCP", "Traditional STP", "OSPF"],
    answerIndex: 2,
    explanation: "Rapid Spanning Tree Protocol (RSTP, 802.1w) achieves convergence within seconds compared to legacy 802.1D STP (30-50s)."
  },
  {
    id: 44,
    topic: "Switches, VLANs and STP",
    question: "STP elects which switch as the central reference point?",
    options: ["Access switch", "Root bridge", "DHCP switch", "Edge router"],
    answerIndex: 1,
    explanation: "STP constructs a loop-free topology centered around a single elected Root Bridge."
  },
  {
    id: 45,
    topic: "Switches, VLANs and STP",
    question: "The switch with the lowest Bridge ID becomes the:",
    options: ["Root bridge", "Designated router", "DHCP server", "Default gateway"],
    answerIndex: 0,
    explanation: "The switch boasting the lowest Bridge ID (Priority + MAC address) is elected as the Root Bridge."
  },

  // 5. EtherChannel and Inter-VLAN Routing (Q46 - Q52)
  {
    id: 46,
    topic: "EtherChannel and Inter-VLAN Routing",
    question: "EtherChannel combines multiple physical links into:",
    options: ["Multiple VLANs", "One logical link", "One IP address", "A VPN"],
    answerIndex: 1,
    explanation: "EtherChannel bundles up to 8 physical Ethernet interfaces into a single high-bandwidth logical link."
  },
  {
    id: 47,
    topic: "EtherChannel and Inter-VLAN Routing",
    question: "Which protocols can negotiate EtherChannel?",
    options: ["TCP and UDP", "PAgP and LACP", "RIP and OSPF", "FTP and TFTP"],
    answerIndex: 1,
    explanation: "PAgP (Cisco proprietary) and LACP (IEEE standard) negotiate EtherChannel bundles automatically."
  },
  {
    id: 48,
    topic: "EtherChannel and Inter-VLAN Routing",
    question: "LACP is defined by:",
    options: ["IEEE 802.3ad", "IEEE 802.11", "IEEE 802.1Q", "IEEE 802.1D"],
    answerIndex: 0,
    explanation: "LACP (Link Aggregation Control Protocol) is defined by IEEE 802.3ad (and 802.1AX)."
  },
  {
    id: 49,
    topic: "EtherChannel and Inter-VLAN Routing",
    question: "Inter-VLAN routing allows communication between:",
    options: ["Identical MAC addresses", "Different VLANs", "Console ports", "Physical cables"],
    answerIndex: 1,
    explanation: "Inter-VLAN routing passes traffic between distinct VLANs using a Layer 3 routing device."
  },
  {
    id: 50,
    topic: "EtherChannel and Inter-VLAN Routing",
    question: "Router-on-a-stick uses:",
    options: ["One physical router interface with subinterfaces", "Multiple routers", "Only access ports", "A hub"],
    answerIndex: 0,
    explanation: "Router-on-a-stick routes traffic between VLANs using a single physical router interface split into subinterfaces."
  },
  {
    id: 51,
    topic: "EtherChannel and Inter-VLAN Routing",
    question: "SVI stands for:",
    options: ["Switch Virtual Interface", "Secure VLAN Internet", "Static Virtual IP", "Switch Verification Interface"],
    answerIndex: 0,
    explanation: "SVI stands for Switch Virtual Interface, a Layer 3 interface on a multilayer switch representing a VLAN."
  },
  {
    id: 52,
    topic: "EtherChannel and Inter-VLAN Routing",
    question: "Inter-VLAN routing through SVIs is commonly performed by:",
    options: ["Hub", "Layer 3 switch", "Repeater", "Wireless access point"],
    answerIndex: 1,
    explanation: "Multilayer (Layer 3) switches utilize SVIs to perform high-speed hardware-based inter-VLAN routing."
  },

  // 6. Routing Protocols (Q53 - Q72)
  {
    id: 53,
    topic: "Routing Protocols",
    question: "A manually configured route is called:",
    options: ["Dynamic route", "Static route", "Default VLAN", "Broadcast route"],
    answerIndex: 1,
    explanation: "A static route is manually entered by a network administrator into the routing table."
  },
  {
    id: 54,
    topic: "Routing Protocols",
    question: "Which command configures an IPv4 static route on Cisco IOS?",
    options: ["ip route", "show route", "route enable", "set ip route"],
    answerIndex: 0,
    explanation: "The command syntax is 'ip route <destination-network> <mask> <next-hop-ip/exit-interface>'."
  },
  {
    id: 55,
    topic: "Routing Protocols",
    question: "Which route is used when no specific destination route is available?",
    options: ["Local route", "Default route", "Host route", "Backup VLAN"],
    answerIndex: 1,
    explanation: "A default route serves as the gateway of last resort when no specific route exists in the routing table."
  },
  {
    id: 56,
    topic: "Routing Protocols",
    question: "The IPv4 default route is represented as:",
    options: ["255.255.255.255/32", "127.0.0.0/8", "0.0.0.0/0", "192.168.0.0/16"],
    answerIndex: 2,
    explanation: "0.0.0.0/0 (IP 0.0.0.0 with subnet mask 0.0.0.0) represents the IPv4 default route."
  },
  {
    id: 57,
    topic: "Routing Protocols",
    question: "Which routing protocol uses hop count as its metric?",
    options: ["OSPF", "RIP", "BGP", "EIGRP"],
    answerIndex: 1,
    explanation: "RIP (Routing Information Protocol) relies solely on hop count to measure metric path distance."
  },
  {
    id: 58,
    topic: "Routing Protocols",
    question: "RIP considers a route unreachable after:",
    options: ["10 hops", "15 hops", "16 hops", "255 hops"],
    answerIndex: 2,
    explanation: "RIP caps maximum hop count at 15; a hop count of 16 signifies an unreachable destination."
  },
  {
    id: 59,
    topic: "Routing Protocols",
    question: "OSPF is which type of routing protocol?",
    options: ["Distance-vector", "Link-state", "Path-vector", "Static"],
    answerIndex: 1,
    explanation: "OSPF (Open Shortest Path First) is a link-state routing protocol building complete network topology maps."
  },
  {
    id: 60,
    topic: "Routing Protocols",
    question: "OSPF uses which algorithm?",
    options: ["Dijkstra SPF", "Bellman-Ford only", "AES", "RSA"],
    answerIndex: 0,
    explanation: "OSPF runs Dijkstra's Shortest Path First (SPF) algorithm to calculate optimal loop-free paths."
  },
  {
    id: 61,
    topic: "Routing Protocols",
    question: "The backbone area of OSPF is:",
    options: ["Area 0", "Area 1", "Area 10", "Area 255"],
    answerIndex: 0,
    explanation: "OSPF Area 0 (0.0.0.0) is the required core backbone area to which all other OSPF areas connect."
  },
  {
    id: 62,
    topic: "Routing Protocols",
    question: "OSPF uses which value to select the best path?",
    options: ["Hop count", "Cost", "MAC address", "Port number"],
    answerIndex: 1,
    explanation: "OSPF metric is Cost, derived from bandwidth (Reference Bandwidth / Interface Bandwidth)."
  },
  {
    id: 63,
    topic: "Routing Protocols",
    question: "A wildcard mask is the inverse of a:",
    options: ["MAC address", "Subnet mask", "Port number", "VLAN ID"],
    answerIndex: 1,
    explanation: "Wildcard masks used in OSPF and ACLs are the bitwise inverse of standard subnet masks."
  },
  {
    id: 64,
    topic: "Routing Protocols",
    question: "The wildcard mask for 255.255.255.0 is:",
    options: ["0.0.0.0", "0.0.0.255", "255.255.255.255", "255.255.0.0"],
    answerIndex: 1,
    explanation: "Inverting 255.255.255.0 gives 0.0.0.255 (0 = match exact bit, 255 = ignore bit)."
  },
  {
    id: 65,
    topic: "Routing Protocols",
    question: "EIGRP was originally developed by:",
    options: ["Microsoft", "Cisco", "Google", "IBM"],
    answerIndex: 1,
    explanation: "EIGRP (Enhanced Interior Gateway Routing Protocol) was created by Cisco Systems."
  },
  {
    id: 66,
    topic: "Routing Protocols",
    question: "EIGRP uses which algorithm?",
    options: ["DUAL", "SPF", "AES", "CSMA/CD"],
    answerIndex: 0,
    explanation: "EIGRP uses the Diffusing Update Algorithm (DUAL) to maintain fast loop-free convergence."
  },
  {
    id: 67,
    topic: "Routing Protocols",
    question: "EIGRP primarily uses which metrics?",
    options: ["Cost and area", "Bandwidth and delay", "Only hop count", "MAC address"],
    answerIndex: 1,
    explanation: "By default, EIGRP calculates composite metric using bandwidth and cumulative delay."
  },
  {
    id: 68,
    topic: "Routing Protocols",
    question: "BGP stands for:",
    options: ["Border Gateway Protocol", "Basic Gateway Process", "Broadcast Group Protocol", "Border General Path"],
    answerIndex: 0,
    explanation: "BGP stands for Border Gateway Protocol, the standard Exterior Gateway Protocol of the global Internet."
  },
  {
    id: 69,
    topic: "Routing Protocols",
    question: "BGP is mainly used for routing between:",
    options: ["VLANs", "Autonomous Systems", "Switch ports", "Local users"],
    answerIndex: 1,
    explanation: "BGP routes traffic between distinct Autonomous Systems (ASNs)."
  },
  {
    id: 70,
    topic: "Routing Protocols",
    question: "Which type of protocol is BGP?",
    options: ["Link-state", "Distance-vector", "Path-vector", "Transport protocol"],
    answerIndex: 2,
    explanation: "BGP is categorized as a Path-Vector routing protocol maintaining AS-PATH attributes."
  },
  {
    id: 71,
    topic: "Routing Protocols",
    question: "eBGP operates between:",
    options: ["Routers in the same AS", "Different Autonomous Systems", "Two VLANs", "Two switch ports"],
    answerIndex: 1,
    explanation: "External BGP (eBGP) connects routers belonging to different Autonomous Systems."
  },
  {
    id: 72,
    topic: "Routing Protocols",
    question: "iBGP operates within:",
    options: ["Different countries", "The same Autonomous System", "Different VLANs only", "A Windows domain"],
    answerIndex: 1,
    explanation: "Internal BGP (iBGP) exchanges routing information between routers within the same Autonomous System."
  },

  // 7. HSRP, ACL, PBR and SLA (Q73 - Q83)
  {
    id: 73,
    topic: "HSRP, ACL, PBR and SLA",
    question: "HSRP provides:",
    options: ["First-hop gateway redundancy", "File encryption", "VLAN trunking", "DNS resolution"],
    answerIndex: 0,
    explanation: "HSRP (Hot Standby Router Protocol) provides high availability and default gateway redundancy."
  },
  {
    id: 74,
    topic: "HSRP, ACL, PBR and SLA",
    question: "HSRP uses a shared:",
    options: ["Virtual IP address", "Public DNS name", "MAC table", "Subnet mask only"],
    answerIndex: 0,
    explanation: "HSRP routers share a Virtual IP address and Virtual MAC address serving as default gateway."
  },
  {
    id: 75,
    topic: "HSRP, ACL, PBR and SLA",
    question: "In HSRP, which router forwards traffic?",
    options: ["Blocked router", "Active router", "Disabled router", "Root router"],
    answerIndex: 1,
    explanation: "The Active router in an HSRP group actively processes and forwards packet traffic."
  },
  {
    id: 76,
    topic: "HSRP, ACL, PBR and SLA",
    question: "ACL stands for:",
    options: ["Access Control List", "Automatic Connection Link", "Advanced Command Line", "Access Communication Layer"],
    answerIndex: 0,
    explanation: "ACL stands for Access Control List, used for filtering network traffic."
  },
  {
    id: 77,
    topic: "HSRP, ACL, PBR and SLA",
    question: "A standard ACL normally filters traffic using:",
    options: ["Destination IP only", "Source IP address", "Port number only", "MAC address only"],
    answerIndex: 1,
    explanation: "Standard ACLs (numbered 1-99 & 1300-1399) evaluate source IP address only."
  },
  {
    id: 78,
    topic: "HSRP, ACL, PBR and SLA",
    question: "An extended ACL can filter using:",
    options: ["Only source address", "Source, destination, protocol and port", "Only MAC address", "Only VLAN number"],
    answerIndex: 1,
    explanation: "Extended ACLs (100-199 & 2000-2699) filter based on source, destination, Layer 4 protocol, and port numbers."
  },
  {
    id: 79,
    topic: "HSRP, ACL, PBR and SLA",
    question: "Standard ACLs should normally be placed close to the:",
    options: ["Source", "Destination", "Switch", "DNS server"],
    answerIndex: 1,
    explanation: "Standard ACLs lack destination specificity, so placing them nearest to destination avoids dropping legitimate traffic elsewhere."
  },
  {
    id: 80,
    topic: "HSRP, ACL, PBR and SLA",
    question: "Extended ACLs should normally be placed close to the:",
    options: ["Source", "Destination", "DHCP server", "Root bridge"],
    answerIndex: 0,
    explanation: "Extended ACLs are placed closest to the source to discard unauthorized traffic immediately before traversing the core network."
  },
  {
    id: 81,
    topic: "HSRP, ACL, PBR and SLA",
    question: "Every ACL contains an implicit:",
    options: ["Permit any", "Deny any", "Encrypt any", "Route any"],
    answerIndex: 1,
    explanation: "All Cisco ACLs end with an unwritten 'implicit deny any' that blocks unmatched traffic."
  },
  {
    id: 82,
    topic: "HSRP, ACL, PBR and SLA",
    question: "PBR stands for:",
    options: ["Policy-Based Routing", "Private Border Routing", "Protocol-Based Router", "Public Backup Route"],
    answerIndex: 0,
    explanation: "PBR stands for Policy-Based Routing, enabling traffic routing based on custom defined policies beyond destination IP."
  },
  {
    id: 83,
    topic: "HSRP, ACL, PBR and SLA",
    question: "IP SLA is commonly used to:",
    options: ["Monitor network performance and reachability", "Assign MAC addresses", "Create VLANs", "Install Windows"],
    answerIndex: 0,
    explanation: "Cisco IP SLA measures active synthetic network performance metric traffic like latency, jitter, and reachability."
  },

  // 8. VPN and Cisco Configuration (Q84 - Q92)
  {
    id: 84,
    topic: "VPN and Cisco Configuration",
    question: "VPN stands for:",
    options: ["Virtual Private Network", "Verified Public Network", "Virtual Protocol Number", "Variable Private Node"],
    answerIndex: 0,
    explanation: "VPN stands for Virtual Private Network, encrypting traffic over public communication networks."
  },
  {
    id: 85,
    topic: "VPN and Cisco Configuration",
    question: "A site-to-site VPN connects:",
    options: ["Individual user to a printer", "Two remote networks", "Two switch ports", "A server to RAM"],
    answerIndex: 1,
    explanation: "Site-to-site VPN tunnels link entire branch office networks over the Internet via routers or firewalls."
  },
  {
    id: 86,
    topic: "VPN and Cisco Configuration",
    question: "A remote-access VPN connects:",
    options: ["A remote individual user to an organization's network", "Two routers only", "Two VLAN trunks", "Two DNS servers"],
    answerIndex: 0,
    explanation: "Remote-access VPN allows individual telecommuters to securely authenticate and access enterprise resources."
  },
  {
    id: 87,
    topic: "VPN and Cisco Configuration",
    question: "Which command enters privileged EXEC mode?",
    options: ["enable", "configure terminal", "login", "start"],
    answerIndex: 0,
    explanation: "Executing 'enable' in User EXEC mode ('Router>') escalates access to Privileged EXEC mode ('Router#')."
  },
  {
    id: 88,
    topic: "VPN and Cisco Configuration",
    question: "Which command enters global configuration mode?",
    options: ["show running-config", "configure terminal", "enable secret", "copy run start"],
    answerIndex: 1,
    explanation: "'configure terminal' (or 'config t') moves from Privileged EXEC mode into Global Configuration mode ('Router(config)#')."
  },
  {
    id: 89,
    topic: "VPN and Cisco Configuration",
    question: "Which command displays the active configuration?",
    options: ["show startup-config", "show running-config", "show vlan only", "config active"],
    answerIndex: 1,
    explanation: "'show running-config' displays the configuration currently active in volatile RAM."
  },
  {
    id: 90,
    topic: "VPN and Cisco Configuration",
    question: "Which command saves running configuration to NVRAM?",
    options: ["copy running-config startup-config", "reload", "erase startup-config", "shutdown"],
    answerIndex: 0,
    explanation: "'copy running-config startup-config' (or 'write memory') persists RAM configuration into non-volatile NVRAM."
  },
  {
    id: 91,
    topic: "VPN and Cisco Configuration",
    question: "Which protocol provides secure remote CLI access?",
    options: ["Telnet", "SSH", "HTTP", "TFTP"],
    answerIndex: 1,
    explanation: "SSH (Secure Shell, TCP port 22) encrypts command-line management sessions, replacing cleartext Telnet."
  },
  {
    id: 92,
    topic: "VPN and Cisco Configuration",
    question: "NTP is used to:",
    options: ["Synchronize device time", "Assign IP addresses", "Resolve domain names", "Create VLANs"],
    answerIndex: 0,
    explanation: "NTP (Network Time Protocol, UDP port 123) synchronizes clocks across network infrastructure for logging accuracy."
  },

  // 9. Windows Server and System Administration (Q93 - Q109)
  {
    id: 93,
    topic: "Windows Server and System Administration",
    question: "System administration involves:",
    options: ["Managing computer systems and servers", "Designing posters", "Building cables only", "Creating social media posts"],
    answerIndex: 0,
    explanation: "System administration encompasses managing, maintaining, and supporting multi-user server infrastructure."
  },
  {
    id: 94,
    topic: "Windows Server and System Administration",
    question: "Virtualization allows:",
    options: ["Multiple virtual machines on one physical host", "Only one OS per network", "Removal of RAM", "Disabling servers"],
    answerIndex: 0,
    explanation: "Virtualization hypervisors allow running multiple decoupled virtual operating systems on a single physical host."
  },
  {
    id: 95,
    topic: "Windows Server and System Administration",
    question: "Hyper-V is a:",
    options: ["Web browser", "Microsoft hypervisor", "Routing protocol", "Linux command"],
    answerIndex: 1,
    explanation: "Hyper-V is Microsoft's hardware virtualization hypervisor built into Windows Server."
  },
  {
    id: 96,
    topic: "Windows Server and System Administration",
    question: "DNS translates:",
    options: ["Domain names into IP addresses", "IP addresses into MAC addresses only", "Passwords into usernames", "Frames into bits"],
    answerIndex: 0,
    explanation: "DNS (Domain Name System) maps human-readable hostname domain strings into numerical IP addresses."
  },
  {
    id: 97,
    topic: "Windows Server and System Administration",
    question: "The default port number of DNS is:",
    options: ["21", "22", "53", "80"],
    answerIndex: 2,
    explanation: "DNS listens on port 53 (using UDP for standard queries and TCP for zone transfers)."
  },
  {
    id: 98,
    topic: "Windows Server and System Administration",
    question: "DHCP is used to:",
    options: ["Automatically assign IP configuration", "Encrypt files", "Block viruses", "Create user passwords"],
    answerIndex: 0,
    explanation: "DHCP dynamically automates host network IP, subnet mask, default gateway, and DNS configuration."
  },
  {
    id: 99,
    topic: "Windows Server and System Administration",
    question: "The DHCP process is commonly called:",
    options: ["DORA", "DUAL", "SPF", "ARPA"],
    answerIndex: 0,
    explanation: "DHCP discovery and lease assignment follows the 4-step DORA process."
  },
  {
    id: 100,
    topic: "Windows Server and System Administration",
    question: "The correct order of DORA is:",
    options: ["Discover, Offer, Request, Acknowledge", "Domain, Offer, Route, Access", "Discover, Open, Reply, Allow", "Data, Output, Request, Answer"],
    answerIndex: 0,
    explanation: "DORA sequence: Client Discover -> Server Offer -> Client Request -> Server Acknowledge."
  },
  {
    id: 101,
    topic: "Windows Server and System Administration",
    question: "Active Directory is used to manage:",
    options: ["Users, computers and resources in a domain", "Only IP addresses", "Only web pages", "Router cables"],
    answerIndex: 0,
    explanation: "Active Directory Domain Services (AD DS) centralizes identity management, policy, and domain security object access."
  },
  {
    id: 102,
    topic: "Windows Server and System Administration",
    question: "A server that manages an Active Directory domain is called:",
    options: ["Domain Controller", "Access Point", "Root Bridge", "VPN Client"],
    answerIndex: 0,
    explanation: "A Domain Controller (DC) hosts the Active Directory database and authenticates domain security principals."
  },
  {
    id: 103,
    topic: "Windows Server and System Administration",
    question: "Active Directory mainly requires which service?",
    options: ["FTP", "DNS", "TFTP", "SNMP only"],
    answerIndex: 1,
    explanation: "Active Directory relies heavily on DNS SRV records to locate domain controllers, services, and Kerberos KDCs."
  },
  {
    id: 104,
    topic: "Windows Server and System Administration",
    question: "RDP stands for:",
    options: ["Remote Desktop Protocol", "Routing Data Process", "Remote DHCP Port", "Rapid Domain Protocol"],
    answerIndex: 0,
    explanation: "RDP stands for Remote Desktop Protocol, proprietary to Microsoft for graphical desktop access."
  },
  {
    id: 105,
    topic: "Windows Server and System Administration",
    question: "The default port of RDP is:",
    options: ["22", "80", "443", "3389"],
    answerIndex: 3,
    explanation: "Remote Desktop Protocol listens by default on TCP/UDP port 3389."
  },
  {
    id: 106,
    topic: "Windows Server and System Administration",
    question: "Which Windows utility contains system configuration settings?",
    options: ["Registry", "Calculator", "Paint", "Notepad"],
    answerIndex: 0,
    explanation: "The Windows Registry is a centralized hierarchical database of low-level OS configuration settings."
  },
  {
    id: 107,
    topic: "Windows Server and System Administration",
    question: "Which Windows command displays IP configuration?",
    options: ["ping", "ipconfig", "netstat", "format"],
    answerIndex: 1,
    explanation: "'ipconfig' (or 'ipconfig /all') displays all current IPv4/IPv6 network adapter details in Windows."
  },
  {
    id: 108,
    topic: "Windows Server and System Administration",
    question: "Which command tests connectivity to another host?",
    options: ["ping", "mkdir", "dir", "tasklist"],
    answerIndex: 0,
    explanation: "'ping' uses ICMP Echo Request/Reply messages to verify network layer reachability."
  },
  {
    id: 109,
    topic: "Windows Server and System Administration",
    question: "Which command shows the path packets take to a destination in Windows?",
    options: ["traceroute", "tracert", "routepath", "pathroute"],
    answerIndex: 1,
    explanation: "In Windows, 'tracert' traces hop-by-hop routers to a destination by incrementing ICMP TTL values."
  },

  // 10. Storage Technologies (Q110 - Q115)
  {
    id: 110,
    topic: "Storage Technologies",
    question: "DAS stands for:",
    options: ["Direct Attached Storage", "Data Access Server", "Digital Attached System", "Domain Access Storage"],
    answerIndex: 0,
    explanation: "DAS (Direct Attached Storage) is digital storage directly connected to a computer host without a storage network."
  },
  {
    id: 111,
    topic: "Storage Technologies",
    question: "NAS stands for:",
    options: ["Network Attached Storage", "Network Access Switch", "New Address System", "Node Attached Server"],
    answerIndex: 0,
    explanation: "NAS (Network Attached Storage) provides file-level data storage served across an IP network."
  },
  {
    id: 112,
    topic: "Storage Technologies",
    question: "SAN stands for:",
    options: ["Storage Area Network", "Secure Access Node", "Server Attached Network", "System Area Name"],
    answerIndex: 0,
    explanation: "SAN (Storage Area Network) is a high-speed dedicated network delivering block-level storage access."
  },
  {
    id: 113,
    topic: "Storage Technologies",
    question: "iSCSI transports storage commands over:",
    options: ["IP networks", "HDMI cables", "Bluetooth only", "Console cables"],
    answerIndex: 0,
    explanation: "iSCSI encapsulates SCSI storage block commands inside standard TCP/IP network frames."
  },
  {
    id: 114,
    topic: "Storage Technologies",
    question: "Which storage is directly connected to a computer?",
    options: ["NAS", "SAN", "DAS", "Cloud DNS"],
    answerIndex: 2,
    explanation: "DAS (e.g. internal SATA drive, external USB drive) is directly connected to the host controller."
  },
  {
    id: 115,
    topic: "Storage Technologies",
    question: "Which storage provides file-level access over a network?",
    options: ["NAS", "DAS", "RAM", "CPU"],
    answerIndex: 0,
    explanation: "NAS utilizes file-level protocols (NFS, SMB/CIFS) over Ethernet to share files."
  },

  // 11. Cybersecurity & Pen Testing (Q116 - Q140)
  {
    id: 116,
    topic: "Cybersecurity & Pen Testing",
    question: "Cybersecurity is the protection of:",
    options: ["Systems, networks and data", "Only keyboards", "Only routers", "Buildings only"],
    answerIndex: 0,
    explanation: "Cybersecurity protects interconnected systems, networks, software, and sensitive digital assets from unauthorized access."
  },
  {
    id: 117,
    topic: "Cybersecurity & Pen Testing",
    question: "Malware that locks files and demands payment is called:",
    options: ["Spyware", "Ransomware", "Adware", "Root bridge"],
    answerIndex: 1,
    explanation: "Ransomware encrypts victim data or locks files, demanding ransom payment for decryption keys."
  },
  {
    id: 118,
    topic: "Cybersecurity & Pen Testing",
    question: "A fake message designed to steal credentials is called:",
    options: ["Phishing", "Routing", "Trunking", "Subnetting"],
    answerIndex: 0,
    explanation: "Phishing tricks users via deceptive communications into revealing sensitive passwords or credentials."
  },
  {
    id: 119,
    topic: "Cybersecurity & Pen Testing",
    question: "A hacker who legally tests security is known as:",
    options: ["Black-hat hacker", "White-hat hacker", "Script error", "Malicious insider"],
    answerIndex: 1,
    explanation: "White-hat hackers (ethical hackers) operate with authorization to discover and fix security vulnerabilities."
  },
  {
    id: 120,
    topic: "Cybersecurity & Pen Testing",
    question: "A malicious hacker is commonly called:",
    options: ["White hat", "Black hat", "Blue switch", "Network admin"],
    answerIndex: 1,
    explanation: "Black-hat hackers break into computer networks illegally for personal gain or malicious intent."
  },
  {
    id: 121,
    topic: "Cybersecurity & Pen Testing",
    question: "The CIA triad stands for:",
    options: ["Confidentiality, Integrity and Availability", "Control, Internet and Access", "Cisco, IP and Authentication", "Confidentiality, Internet and Addressing"],
    answerIndex: 0,
    explanation: "The CIA triad (Confidentiality, Integrity, Availability) represents the foundational pillars of information security."
  },
  {
    id: 122,
    topic: "Cybersecurity & Pen Testing",
    question: "Confidentiality ensures information is accessed by:",
    options: ["Everyone", "Authorized people only", "Hackers only", "Routers only"],
    answerIndex: 1,
    explanation: "Confidentiality prevents sensitive information disclosure to unauthorized entities."
  },
  {
    id: 123,
    topic: "Cybersecurity & Pen Testing",
    question: "Integrity ensures that data is:",
    options: ["Not modified without authorization", "Always public", "Always deleted", "Stored only on USB"],
    answerIndex: 0,
    explanation: "Integrity safeguards data against unauthorized modification, tampering, or deletion."
  },
  {
    id: 124,
    topic: "Cybersecurity & Pen Testing",
    question: "Availability ensures systems and data are:",
    options: ["Available when required", "Always offline", "Never backed up", "Publicly editable"],
    answerIndex: 0,
    explanation: "Availability guarantees authorized users timely, reliable access to systems and information."
  },
  {
    id: 125,
    topic: "Cybersecurity & Pen Testing",
    question: "Defense-in-Depth uses:",
    options: ["Multiple layers of security controls", "Only one password", "Only antivirus", "No firewall"],
    answerIndex: 0,
    explanation: "Defense-in-Depth deploys redundant layered security controls to protect assets if one layer fails."
  },
  {
    id: 126,
    topic: "Cybersecurity & Pen Testing",
    question: "An asset is:",
    options: ["Something valuable to an organization", "A security weakness", "A hacker", "A malicious program"],
    answerIndex: 0,
    explanation: "An asset is any data, system, device, or capability holding organizational value."
  },
  {
    id: 127,
    topic: "Cybersecurity & Pen Testing",
    question: "A vulnerability is:",
    options: ["A weakness that can be exploited", "A security policy", "A backup router", "An encrypted password"],
    answerIndex: 0,
    explanation: "A vulnerability is a flaw or weakness in system security procedure or design that can be exploited."
  },
  {
    id: 128,
    topic: "Cybersecurity & Pen Testing",
    question: "A threat is:",
    options: ["Something capable of exploiting a vulnerability", "A software update", "A network cable", "An IP address"],
    answerIndex: 0,
    explanation: "A threat is any potential event or adversary capable of exploiting a system vulnerability."
  },
  {
    id: 129,
    topic: "Cybersecurity & Pen Testing",
    question: "Risk is commonly calculated as:",
    options: ["Threat x Vulnerability x Impact", "IP x MAC", "Users x Routers", "Ports x VLANs"],
    answerIndex: 0,
    explanation: "Risk equation: Risk = Threat × Vulnerability × Impact."
  },
  {
    id: 130,
    topic: "Cybersecurity & Pen Testing",
    question: "Penetration testing involves:",
    options: ["Simulating attacks to identify security weaknesses", "Installing Windows only", "Creating VLANs only", "Replacing cables"],
    answerIndex: 0,
    explanation: "Penetration testing (pen testing) simulates cyberattacks against an infrastructure to evaluate security strength."
  },
  {
    id: 131,
    topic: "Cybersecurity & Pen Testing",
    question: "Vulnerability assessment primarily identifies and reports:",
    options: ["Security weaknesses", "Usernames only", "VLAN IDs", "DNS names"],
    answerIndex: 0,
    explanation: "Vulnerability assessment scans, identifies, quantifies, and prioritizes security weaknesses."
  },
  {
    id: 132,
    topic: "Cybersecurity & Pen Testing",
    question: "Which activity usually attempts to exploit vulnerabilities?",
    options: ["Penetration testing", "Subnetting", "DNS configuration", "NTP synchronization"],
    answerIndex: 0,
    explanation: "Unlike passive scanning, penetration testing actively attempts to exploit discovered vulnerabilities."
  },
  {
    id: 133,
    topic: "Cybersecurity & Pen Testing",
    question: "Before conducting a penetration test, you must have:",
    options: ["Written authorization", "Only an IP address", "A social media account", "No permission"],
    answerIndex: 0,
    explanation: "Conducting penetration tests without explicit prior written authorization is illegal."
  },
  {
    id: 134,
    topic: "Cybersecurity & Pen Testing",
    question: "Kali Linux is mainly designed for:",
    options: ["Penetration testing and cybersecurity", "Graphic designing only", "Gaming only", "Accounting"],
    answerIndex: 0,
    explanation: "Kali Linux is a Debian-derived Linux distribution pre-packaged with hundreds of security auditing tools."
  },
  {
    id: 135,
    topic: "Cybersecurity & Pen Testing",
    question: "Parrot OS is commonly used for:",
    options: ["Security testing and privacy", "Windows domain control only", "Cisco switching only", "Video editing only"],
    answerIndex: 0,
    explanation: "Parrot Security OS is focused on security testing, digital forensics, and privacy protection."
  },
  {
    id: 136,
    topic: "Cybersecurity & Pen Testing",
    question: "Nmap is mainly used for:",
    options: ["Network and port scanning", "Word processing", "Creating virtual machines", "Password storage"],
    answerIndex: 0,
    explanation: "Nmap (Network Mapper) is a network discovery and port scanner utility."
  },
  {
    id: 137,
    topic: "Cybersecurity & Pen Testing",
    question: "Wireshark is used to:",
    options: ["Capture and analyze network packets", "Create VLANs", "Install Windows", "Manage Active Directory users"],
    answerIndex: 0,
    explanation: "Wireshark is a packet analyzer used for network troubleshooting, protocol analysis, and packet inspection."
  },
  {
    id: 138,
    topic: "Cybersecurity & Pen Testing",
    question: "Metasploit is a framework commonly used for:",
    options: ["Penetration testing", "DNS hosting", "File storage", "Graphic design"],
    answerIndex: 0,
    explanation: "The Metasploit Framework is used to develop, test, and execute exploit code against remote targets."
  },
  {
    id: 139,
    topic: "Cybersecurity & Pen Testing",
    question: "A firewall is used to:",
    options: ["Filter incoming and outgoing network traffic", "Increase monitor brightness", "Create documents", "Assign MAC addresses"],
    answerIndex: 0,
    explanation: "Firewalls monitor and filter incoming and outgoing network traffic based on predefined security rules."
  },
  {
    id: 140,
    topic: "Cybersecurity & Pen Testing",
    question: "The safest purpose of ethical hacking is to:",
    options: ["Find and fix security weaknesses", "Steal information", "Damage networks", "Access systems without permission"],
    answerIndex: 0,
    explanation: "Ethical hacking identifies security vulnerabilities so organizations can fix them before malicious hackers exploit them."
  }
];
