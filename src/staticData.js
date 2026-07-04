// Static data for GHOST OSINT CRM — Person of Interest themed demo
const now = new Date().toISOString();
const d = (s) => new Date(s).toISOString();

export const SAMPLE_PEOPLE = [
  {
    id: 1,
    first_name: "Harold",
    last_name: "Finch",
    category: "Person of Interest",
    status: "Being Investigated",
    date_of_birth: "1964-03-08",
    risk_level: "Critical",
    notes: "Billionaire software engineer. Believed to have created an AI surveillance system known as 'The Machine'. Reclusive, uses multiple aliases including Harold Crane, Harold Gull, and Professor Whistler. Expert in computer science and cryptography.",
    case_name: "The Machine Investigation",
    locations: [
      { type: "work", address: "IFT Inc., 254 W 54th St", city: "New York", state: "NY", country: "US", lat: 40.7643, lng: -73.9834, notes: "Shell company office - abandoned" },
      { type: "other", address: "The Library, Undisclosed Location", city: "New York", state: "NY", country: "US", lat: 40.7128, lng: -74.0060, notes: "Primary base of operations" },
    ],
    connections: [
      { person_id: 2, connection_type: "associate", notes: "Partner in investigation" },
      { person_id: 3, connection_type: "associate", notes: "Complex relationship - former adversary turned ally" },
      { person_id: 4, connection_type: "associate", notes: "Operative" },
    ],
    osint_data: [
      { type: "Email", value: "harold@iftinc.com", notes: "IFT corporate email - inactive" },
      { type: "Username", value: "admin_the_machine", notes: "Possible root access handle" },
      { type: "Social Media", value: "No social media presence", notes: "Deliberately offline" },
    ],
    created_at: d("2025-11-15"),
    updated_at: d("2026-06-28"),
  },
  {
    id: 2,
    first_name: "John",
    last_name: "Reese",
    category: "Person of Interest",
    status: "Open",
    date_of_birth: "1979-11-12",
    risk_level: "High",
    notes: "Former Green Beret and CIA Special Activities Division operative. Presumed dead after CIA operation in Ordos, China. Expert in hand-to-hand combat, marksmanship, and surveillance. Works with Harold Finch to prevent violent crimes.",
    case_name: "The Machine Investigation",
    locations: [
      { type: "primary_residence", address: "Loft Apartment, Hell's Kitchen", city: "New York", state: "NY", country: "US", lat: 40.7638, lng: -73.9923, notes: "Current residence" },
    ],
    connections: [
      { person_id: 1, connection_type: "associate", notes: "Primary operative for Finch" },
      { person_id: 3, connection_type: "associate", notes: "Former adversary, reluctantly allied" },
      { person_id: 4, connection_type: "associate", notes: "Former ISA colleague" },
    ],
    osint_data: [
      { type: "Email", value: "N/A", notes: "No known email" },
      { type: "Phone", value: "Multiple burner phones", notes: "Changes frequently" },
    ],
    created_at: d("2025-11-15"),
    updated_at: d("2026-07-01"),
  },
  {
    id: 3,
    first_name: "Samantha",
    last_name: "Groves",
    alias: "Root",
    category: "Suspect",
    status: "Being Investigated",
    date_of_birth: "1985-05-22",
    risk_level: "Critical",
    notes: "Highly skilled hacker and former contract killer. Goes by the alias 'Root'. Obsessed with The Machine, believes it is a god. Has shown ability to bypass virtually any security system. Currently operating as an analog interface for The Machine.",
    case_name: "The Machine Investigation",
    locations: [
      { type: "other", address: "Unknown", city: "Mobile - No fixed address", state: "NY", country: "US", lat: 40.7128, lng: -74.0060, notes: "Constantly moving" },
    ],
    connections: [
      { person_id: 1, connection_type: "associate", notes: "Views Finch as admin to The Machine" },
      { person_id: 2, connection_type: "associate", notes: "Reluctant mutual respect" },
    ],
    osint_data: [
      { type: "Username", value: "root_access", notes: "Common alias in hacker circles" },
      { type: "Email", value: "root@the-machine.net", notes: "Likely compromised server" },
    ],
    created_at: d("2025-12-01"),
    updated_at: d("2026-06-15"),
  },
  {
    id: 4,
    first_name: "Sameen",
    last_name: "Shaw",
    category: "Person of Interest",
    status: "Open",
    date_of_birth: "1986-08-15",
    risk_level: "High",
    notes: "Former ISA (Intelligence Support Activity) operative and medical doctor. Diagnosed with Axis II personality disorder - lacks typical emotional responses. Expert in tactical operations, firearms, and field medicine. Works as an operative for the team.",
    case_name: "The Machine Investigation",
    locations: [
      { type: "work", address: "NYPD 8th Precinct - Undercover", city: "New York", state: "NY", country: "US", lat: 40.7350, lng: -73.9967, notes: "Undercover as Detective" },
    ],
    connections: [
      { person_id: 1, connection_type: "associate", notes: "Asset for Finch" },
      { person_id: 2, connection_type: "associate", notes: "Field partner" },
    ],
    osint_data: [
      { type: "Phone", value: "ISA-secured device", notes: "Encrypted" },
    ],
    created_at: d("2025-12-10"),
    updated_at: d("2026-06-22"),
  },
  {
    id: 5,
    first_name: "Carl",
    last_name: "Elias",
    category: "Suspect",
    status: "Being Investigated",
    date_of_birth: "1970-02-18",
    risk_level: "High",
    notes: "Organized crime leader operating in New York City. Controls multiple criminal enterprises including numbers running, drug trafficking, and illegal gambling. Operates through legitimate business fronts. Son of Mafia boss Gianni Moretti.",
    case_name: "Organized Crime Task Force",
    locations: [
      { type: "work", address: "Elias Enterprises, Financial District", city: "New York", state: "NY", country: "US", lat: 40.7074, lng: -74.0113, notes: "Legitimate business front" },
      { type: "primary_residence", address: "Upper East Side Penthouse", city: "New York", state: "NY", country: "US", lat: 40.7736, lng: -73.9566, notes: "Personal residence" },
    ],
    connections: [
      { person_id: 6, connection_type: "associate", notes: "Primary enforcer" },
    ],
    osint_data: [
      { type: "Email", value: "c.elias@eliasenterprises.com", notes: "Business email" },
      { type: "Phone", value: "+1-212-555-0152", notes: "Business line" },
    ],
    created_at: d("2026-01-05"),
    updated_at: d("2026-06-10"),
  },
  {
    id: 6,
    first_name: "Anthony",
    last_name: "Marconi",
    alias: "Scarface",
    category: "Suspect",
    status: "Open",
    date_of_birth: "1972-09-30",
    risk_level: "Medium",
    notes: "Elias's loyal enforcer and second-in-command. Former soldier, expert in tactical operations. Manages day-to-day criminal operations for Elias's organization.",
    case_name: "Organized Crime Task Force",
    locations: [
      { type: "work", address: "Various locations - Hell's Kitchen", city: "New York", state: "NY", country: "US", lat: 40.7625, lng: -73.9930, notes: "Operational territory" },
    ],
    connections: [
      { person_id: 5, connection_type: "associate", notes: "Reports directly to Elias" },
    ],
    osint_data: [
      { type: "Phone", value: "Multiple burners", notes: "Changes weekly" },
    ],
    created_at: d("2026-01-10"),
    updated_at: d("2026-05-20"),
  },
  {
    id: 7,
    first_name: "Arthur",
    last_name: "Claypool",
    category: "Witness",
    status: "Closed",
    date_of_birth: "1956-12-03",
    risk_level: "Low",
    notes: "Former government computer scientist who co-created the original AI surveillance system alongside Harold Finch. Built a second AI called 'Samaritan' for the government. Currently in hiding.",
    case_name: "The Machine Investigation",
    locations: [
      { type: "other", address: "Undisclosed Safe House", city: "Unknown", state: "NY", country: "US", lat: 41.0000, lng: -74.5000, notes: "In protective custody" },
    ],
    connections: [
      { person_id: 1, connection_type: "associate", notes: "Former colleague - built The Machine together" },
    ],
    osint_data: [
      { type: "Email", value: "N/A - No digital footprint", notes: "Living off-grid" },
    ],
    created_at: d("2026-02-01"),
    updated_at: d("2026-04-15"),
  },
  {
    id: 8,
    first_name: "Jocelyn",
    last_name: "Carter",
    category: "Victim",
    status: "Closed",
    date_of_birth: "1978-06-15",
    risk_level: "Low",
    notes: "NYPD Detective who discovered the existence of The Machine. Assisted Finch and Reese on multiple cases. Killed in the line of duty by a HR (corrupt police) operative.",
    case_name: "HR Corruption Case",
    locations: [
      { type: "work", address: "NYPD 8th Precinct", city: "New York", state: "NY", country: "US", lat: 40.7350, lng: -73.9967, notes: "Former precinct" },
    ],
    connections: [
      { person_id: 2, connection_type: "associate", notes: "Provided police resources to Reese" },
    ],
    osint_data: [
      { type: "Email", value: "jcarter@nypd.gov", notes: "Decommissioned" },
    ],
    created_at: d("2026-02-15"),
    updated_at: d("2026-03-01"),
  },
];

export const SAMPLE_CASES = [
  {
    id: 1,
    case_number: "CASE-2026-001",
    name: "The Machine Investigation",
    description: "Investigation into the existence and status of an AI surveillance system known as 'The Machine', allegedly created by Harold Finch and Arthur Claypool for the US government. The system reportedly processes all electronic surveillance data to predict and prevent terrorist attacks, while also identifying individuals involved in violent crimes.",
    status: "Active",
    priority: "Critical",
    people: [1, 2, 3, 4, 7],
    created_at: d("2025-11-15"),
    updated_at: d("2026-07-02"),
  },
  {
    id: 2,
    case_number: "CASE-2026-002",
    name: "Organized Crime Task Force",
    description: "Multi-agency investigation into the organized crime network operated by Carl Elias. Elias has consolidated multiple criminal operations across New York City and maintains connections to international trafficking networks.",
    status: "Active",
    priority: "High",
    people: [5, 6],
    created_at: d("2026-01-05"),
    updated_at: d("2026-06-28"),
  },
  {
    id: 3,
    case_number: "CASE-2026-003",
    name: "HR Corruption Case",
    description: "Investigation into HR (Human Resources), a corrupt police union within the NYPD that has been involved in extortion, murder, money laundering, and conspiracy. Multiple officers have been implicated.",
    status: "Closed",
    priority: "High",
    people: [8],
    created_at: d("2025-12-01"),
    updated_at: d("2026-03-15"),
  },
  {
    id: 4,
    case_number: "CASE-2026-004",
    name: "Decima Technologies Surveillance",
    description: "Monitoring of Decima Technologies, a private intelligence firm suspected of building a competing AI surveillance system (codename: Samaritan) for unauthorized domestic surveillance purposes. Potential hostile intent toward The Machine.",
    status: "Active",
    priority: "Critical",
    people: [1, 3],
    created_at: d("2026-03-01"),
    updated_at: d("2026-06-30"),
  },
  {
    id: 5,
    case_number: "CASE-2026-005",
    name: "Missing Person: Grace Hendricks",
    description: "Grace Hendricks, fiancée of Harold Finch (alias), disappeared under suspicious circumstances. Evidence suggests abduction by hostile intelligence operatives seeking leverage over Finch and access to The Machine.",
    status: "Active",
    priority: "High",
    people: [1],
    created_at: d("2026-05-01"),
    updated_at: d("2026-06-25"),
  },
];

export const SAMPLE_BUSINESSES = [
  {
    id: 1,
    name: "IFT Inc.",
    industry: "Technology / Software",
    description: "Shell corporation used by Harold Finch. Front company for operations related to The Machine. No real commercial activity detected. Office at 254 W 54th St appears abandoned but security systems remain active.",
    address: "254 W 54th St, New York, NY 10019",
    phone: "+1-212-555-0100",
    email: "info@iftinc.com",
    website: "www.iftinc.com",
    people: [1],
    created_at: d("2025-11-15"),
    updated_at: d("2026-06-28"),
  },
  {
    id: 2,
    name: "Decima Technologies",
    industry: "Defense / Intelligence",
    description: "Private intelligence and security firm. Suspected of developing a competing AI surveillance platform (Samaritan). Has government contracts and connections to former intelligence operatives worldwide. Led by John Greer, former MI6.",
    address: "Unknown - Multiple shell offices globally",
    phone: "N/A",
    email: "N/A",
    website: "www.decimatech.com",
    people: [1, 3],
    created_at: d("2026-02-01"),
    updated_at: d("2026-06-30"),
  },
  {
    id: 3,
    name: "Thornhill Corporation",
    industry: "Data Analytics / Insurance",
    description: "Data brokerage and analytics firm. Processes massive volumes of personal data. Suspected to be a data feed for the Machine - providing social security numbers and personal information that the Machine uses to identify threats.",
    address: "Financial District, New York, NY",
    phone: "+1-212-555-0200",
    email: "contact@thornhillcorp.com",
    website: "www.thornhillcorp.com",
    people: [1],
    created_at: d("2026-01-20"),
    updated_at: d("2026-05-15"),
  },
  {
    id: 4,
    name: "Elias Enterprises",
    industry: "Import / Export",
    description: "Front company for Carl Elias's organized crime operations. Legitimate import/export business used to launder money and facilitate illegal activities including drug trafficking and arms dealing.",
    address: "Financial District, New York, NY 10005",
    phone: "+1-212-555-0152",
    email: "info@eliasenterprises.com",
    people: [5, 6],
    created_at: d("2026-01-15"),
    updated_at: d("2026-06-01"),
  },
];

export const SAMPLE_TOOLS = [
  {
    id: 1,
    name: "Maltego",
    description: "Data visualization and link analysis tool for OSINT investigations. Maps relationships between people, companies, domains, and online infrastructure.",
    url: "https://www.maltego.com",
    category: "Data Analysis",
    status: "Active",
    notes: "Essential for entity relationship mapping",
    created_at: d("2025-11-01"),
  },
  {
    id: 2,
    name: "Shodan",
    description: "Search engine for internet-connected devices. Find servers, routers, IoT devices, and other networked systems.",
    url: "https://www.shodan.io",
    category: "Search Engines",
    status: "Active",
    notes: "Use for infrastructure reconnaissance",
    created_at: d("2025-11-01"),
  },
  {
    id: 3,
    name: "SpiderFoot",
    description: "Open source intelligence automation tool. Queries 100+ data sources to gather intelligence on IPs, domains, emails, names, and more.",
    url: "https://www.spiderfoot.net",
    category: "Data Analysis",
    status: "Active",
    notes: "Automates OSINT footprinting",
    created_at: d("2025-11-10"),
  },
  {
    id: 4,
    name: "IntelTechniques",
    description: "OSINT search tools and resources by Michael Bazzell. Includes tools for searching people, businesses, online profiles, and leaked databases.",
    url: "https://inteltechniques.com",
    category: "People Search",
    status: "Active",
    notes: "Premium OSINT search portal",
    created_at: d("2025-11-10"),
  },
  {
    id: 5,
    name: "Have I Been Pwned",
    description: "Check if an email address or phone number has appeared in data breaches. Useful for finding compromised accounts linked to targets.",
    url: "https://haveibeenpwned.com",
    category: "Search Engines",
    status: "Active",
    notes: "Breach data search",
    created_at: d("2025-11-15"),
  },
  {
    id: 6,
    name: "OSINT Framework",
    description: "Comprehensive collection of OSINT tools and resources organized by category. Web-based mind map linking to hundreds of OSINT data sources.",
    url: "https://osintframework.com",
    category: "Documentation",
    status: "Active",
    notes: "Reference guide for OSINT sources",
    created_at: d("2025-11-15"),
  },
  {
    id: 7,
    name: "GeoLocate OSINT",
    description: "Image geolocation tool. Analyze photos and videos to determine location based on visual clues, landmarks, and metadata.",
    url: "https://geospy.web.app",
    category: "Geolocation",
    status: "Testing",
    notes: "AI-powered image geolocation",
    created_at: d("2025-12-01"),
  },
  {
    id: 8,
    name: "WhatsMyName",
    description: "Username enumeration tool. Checks hundreds of websites to find where a specific username is registered, useful for tracking online personas.",
    url: "https://whatsmyname.app",
    category: "Social Media",
    status: "Active",
    notes: "Cross-platform username search",
    created_at: d("2025-12-01"),
  },
];

export const SAMPLE_TODOS = [
  { id: 1, text: "Cross-reference Finch aliases against financial databases", status: "in_progress", created_at: d("2026-06-20") },
  { id: 2, text: "Run geospatial analysis on Elias known locations", status: "open", created_at: d("2026-06-22") },
  { id: 3, text: "Trace Decima Technologies shell company network", status: "in_progress", created_at: d("2026-06-25") },
  { id: 4, text: "Compile full timeline of Grace Hendricks disappearance", status: "attention", created_at: d("2026-06-26") },
  { id: 5, text: "Monitor Root's known online aliases for activity", status: "open", created_at: d("2026-06-28") },
  { id: 6, text: "Verify Claypool's safe house security status", status: "done", created_at: d("2026-06-15") },
  { id: 7, text: "Update relationship map with new Decima connections", status: "open", created_at: d("2026-06-30") },
  { id: 8, text: "Run background on new persons of interest from HR case", status: "done", created_at: d("2026-06-10") },
];

export const SAMPLE_WIRELESS_NETWORKS = [
  { id: 1, ssid: "IFT-Secure-Net", bssid: "00:1A:2B:3C:4D:5E", encryption: "WPA3", signal_strength: -45, frequency_band: "5GHz", notes: "IFT Inc. office network - encrypted", person_ids: [1], latitude: 40.7643, longitude: -73.9834 },
  { id: 2, ssid: "TheMachine_Node", bssid: "AA:BB:CC:DD:EE:01", encryption: "WPA3-Enterprise", signal_strength: -62, frequency_band: "5GHz", notes: "Possible Machine relay node - Library location", person_ids: [1], latitude: 40.7128, longitude: -74.0060 },
  { id: 3, ssid: "Decima-Secure", bssid: "11:22:33:44:55:66", encryption: "WPA3", signal_strength: -70, frequency_band: "2.4GHz", notes: "Decima Technologies field office", person_ids: [], latitude: 40.7580, longitude: -73.9855 },
  { id: 4, ssid: "EliasEnt-Guest", bssid: "F0:E1:D2:C3:B4:A5", encryption: "WPA2", signal_strength: -55, frequency_band: "2.4GHz", notes: "Elias Enterprises - guest network", person_ids: [5, 6], latitude: 40.7074, longitude: -74.0113 },
  { id: 5, ssid: "NYPD-8th-Precinct", bssid: "0A:1B:2C:3D:4E:5F", encryption: "WPA2-Enterprise", signal_strength: -40, frequency_band: "5GHz", notes: "NYPD 8th Precinct official network", person_ids: [4, 8], latitude: 40.7350, longitude: -73.9967 },
];

export const SAMPLE_PROPERTIES = [
  { id: 1, address: "254 W 54th St, New York, NY 10019", property_type: "Commercial", owner: "IFT Inc.", estimated_value: 4500000, notes: "IFT Inc. office - appears abandoned", person_ids: [1], latitude: 40.7643, longitude: -73.9834 },
  { id: 2, address: "Upper East Side Penthouse, New York, NY", property_type: "Residential", owner: "Carl Elias (via shell)", estimated_value: 8500000, notes: "Elias personal residence", person_ids: [5], latitude: 40.7736, longitude: -73.9566 },
  { id: 3, address: "Hell's Kitchen Loft, New York, NY", property_type: "Residential", owner: "Unknown LLC", estimated_value: 1200000, notes: "Reese safe house", person_ids: [2], latitude: 40.7638, longitude: -73.9923 },
];

export const SAMPLE_ASSETS = [
  { id: 1, name: "IFT Inc. Server Cluster", asset_type: "Digital Infrastructure", description: "Encrypted server array running custom AI algorithms", owner: "IFT Inc.", estimated_value: 2000000, person_ids: [1] },
  { id: 2, name: "The Machine Storage Array", asset_type: "Digital Infrastructure", description: "Distributed storage across multiple locations - power grid connected", owner: "Unknown", estimated_value: 50000000, person_ids: [1, 3] },
];

export const SAMPLE_TRANSACTIONS = [
  { id: 1, transaction_type: "Wire Transfer", amount: 250000, currency: "USD", from_entity: "IFT Inc.", to_entity: "Various Shell Companies", date: d("2026-06-15"), notes: "Suspected operational funding" },
  { id: 2, transaction_type: "Cash Deposit", amount: 50000, currency: "USD", from_entity: "Unknown", to_entity: "Elias Enterprises", date: d("2026-06-20"), notes: "Structured deposits - potential money laundering" },
  { id: 3, transaction_type: "Equipment Purchase", amount: 150000, currency: "USD", from_entity: "Decima Technologies", to_entity: "Military-Grade Hardware Supplier", date: d("2026-06-10"), notes: "Server hardware - purpose unknown" },
];

export const SAMPLE_CUSTOM_FIELDS = [
  { id: 1, field_name: "Risk Level", field_type: "select", options: "Low,Medium,High,Critical", applies_to: "person", is_active: true },
  { id: 2, field_name: "Known Aliases", field_type: "textarea", applies_to: "person", is_active: true },
  { id: 3, field_name: "Clearance Level", field_type: "select", options: "Unclassified,Confidential,Secret,Top Secret", applies_to: "case", is_active: true },
];

// Initialize data in localStorage on first load
export const initStaticData = () => {
  const key = "ghost_static_data_initialized";
  if (localStorage.getItem(key)) return;

  localStorage.setItem("ghost_people", JSON.stringify(SAMPLE_PEOPLE));
  localStorage.setItem("ghost_cases", JSON.stringify(SAMPLE_CASES));
  localStorage.setItem("ghost_businesses", JSON.stringify(SAMPLE_BUSINESSES));
  localStorage.setItem("ghost_tools", JSON.stringify(SAMPLE_TOOLS));
  localStorage.setItem("ghost_todos", JSON.stringify(SAMPLE_TODOS));
  localStorage.setItem("ghost_wireless", JSON.stringify(SAMPLE_WIRELESS_NETWORKS));
  localStorage.setItem("ghost_properties", JSON.stringify(SAMPLE_PROPERTIES));
  localStorage.setItem("ghost_assets", JSON.stringify(SAMPLE_ASSETS));
  localStorage.setItem("ghost_transactions", JSON.stringify(SAMPLE_TRANSACTIONS));
  localStorage.setItem("ghost_custom_fields", JSON.stringify(SAMPLE_CUSTOM_FIELDS));
  localStorage.setItem(key, "true");
};
