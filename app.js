// Plant AI - Complete Application Logic

// ============= STATE MANAGEMENT =============
const state = {
    currentView: "chat",
    sidebarOpen: true,
    mobileMenuOpen: false,
    user: null,
    isTyping: false,
    sessions: [{ id: "1", title: "Getting Started", timestamp: new Date(), messages: [] }],
    activeSessionId: "1",
    selectedPlant: null,
    healthFormData: {
      leafColor: "",
      leafTexture: "",
      spotsOrPests: "",
      stemCondition: "",
      growthPattern: "",
      soilCondition: "",
      wateringFrequency: "",
    },
    healthFormStep: 0,
    healthResult: null,
    selectedTipCategory: null,
    cameraActive: false,
    isScanning: false,
    scanProgress: 0,
    detectedPlant: null,
  }
  
  // ============= PLANT DATA =============
  const samplePlants = [
    {
      id: "1",
      commonName: "Monstera Deliciosa",
      scientificName: "Monstera deliciosa",
      image: "/monstera-deliciosa-tropical-plant.jpg",
      characteristics: [
        "Large, heart-shaped leaves with natural holes",
        "Glossy, deep green foliage",
        "Climbing growth habit with aerial roots",
      ],
      habitat: "Tropical rainforests of Central America",
      sunlight: "Bright, indirect light",
      watering: "Water when top 2 inches of soil are dry",
      soil: "Well-draining, peat-based potting mix",
      careTips: [
        "Wipe leaves regularly to remove dust",
        "Provide a moss pole for climbing support",
        "Mist occasionally for humidity",
        "Fertilize monthly during growing season",
      ],
    },
    {
      id: "2",
      commonName: "Snake Plant",
      scientificName: "Sansevieria trifasciata",
      image: "/snake-plant-sansevieria.png",
      characteristics: [
        "Tall, sword-like leaves",
        "Green and yellow variegated pattern",
        "Upright, architectural growth",
      ],
      habitat: "West Africa",
      sunlight: "Low to bright indirect light",
      watering: "Allow soil to dry completely between waterings",
      soil: "Well-draining cactus or succulent mix",
      careTips: ["Excellent air purifier", "Very drought tolerant", "Avoid overwatering", "Perfect for beginners"],
    },
    {
      id: "3",
      commonName: "Peace Lily",
      scientificName: "Spathiphyllum wallisii",
      image: "/peace-lily-white-flower.jpg",
      characteristics: ["Elegant white spathe flowers", "Dark green, glossy leaves", "Compact, bushy growth"],
      habitat: "Tropical Americas and Southeast Asia",
      sunlight: "Low to medium indirect light",
      watering: "Keep soil consistently moist",
      soil: "Rich, well-draining potting mix",
      careTips: [
        "Drooping leaves indicate thirst",
        "Remove spent flowers promptly",
        "Sensitive to fluoride in water",
        "Toxic to pets if ingested",
      ],
    },
  ]
  
  const careTipsData = [
    {
      id: "watering",
      category: "Watering",
      icon: "droplets",
      title: "Watering Essentials",
      description: "Master the art of proper plant hydration",
      difficulty: "easy",
      tips: [
        "Check soil moisture 1-2 inches deep before watering",
        "Water thoroughly until it drains from the bottom",
        "Use room temperature water to avoid shocking roots",
        "Water in the morning to reduce disease risk",
        "Reduce watering frequency in winter months",
        "Use a moisture meter for accuracy with sensitive plants",
      ],
    },
    {
      id: "lighting",
      category: "Lighting",
      icon: "sun",
      title: "Light Requirements",
      description: "Find the perfect spot for your plants",
      difficulty: "easy",
      tips: [
        "South-facing windows provide the most light",
        "Rotate plants weekly for even growth",
        "Filter harsh direct sunlight with sheer curtains",
        "Watch for signs of too much light: bleached or brown leaves",
        "Low light plants can thrive in north-facing windows",
        "Consider grow lights for dark spaces",
      ],
    },
    {
      id: "temperature",
      category: "Temperature",
      icon: "thermometer",
      title: "Temperature & Humidity",
      description: "Create the ideal environment",
      difficulty: "medium",
      tips: [
        "Most houseplants prefer 65-75°F (18-24°C)",
        "Avoid placing plants near heating or cooling vents",
        "Group plants together to increase humidity",
        "Use a pebble tray with water for humidity boost",
        "Mist tropical plants regularly in dry conditions",
        "Keep plants away from cold drafts in winter",
      ],
    },
    {
      id: "airflow",
      category: "Air Circulation",
      icon: "wind",
      title: "Proper Air Flow",
      description: "Prevent disease with good circulation",
      difficulty: "easy",
      tips: [
        "Ensure good air circulation to prevent fungal diseases",
        "Avoid crowding plants too closely together",
        "Use a gentle fan for stagnant rooms",
        "Open windows when weather permits for fresh air",
        "Clean dust from leaves regularly for better breathing",
      ],
    },
    {
      id: "pruning",
      category: "Pruning",
      icon: "scissors",
      title: "Pruning & Maintenance",
      description: "Keep your plants healthy and shapely",
      difficulty: "medium",
      tips: [
        "Remove dead or yellowing leaves promptly",
        "Prune in spring for most plants during active growth",
        "Use clean, sharp scissors to prevent disease spread",
        "Pinch back leggy growth to encourage bushiness",
        "Save healthy cuttings for propagation",
        "Remove spent flowers to encourage new blooms",
      ],
    },
    {
      id: "pests",
      category: "Pest Control",
      icon: "bug",
      title: "Pest Prevention & Treatment",
      description: "Keep unwanted visitors at bay",
      difficulty: "advanced",
      tips: [
        "Inspect new plants before bringing them home",
        "Quarantine new plants for 2 weeks before mixing",
        "Wipe leaves with neem oil solution monthly",
        "Check undersides of leaves where pests hide",
        "Treat infestations early before they spread",
        "Use insecticidal soap for soft-bodied pests",
      ],
    },
    {
      id: "fertilizing",
      category: "Fertilizing",
      icon: "leaf",
      title: "Feeding Your Plants",
      description: "Nutrients for healthy growth",
      difficulty: "medium",
      tips: [
        "Fertilize during growing season (spring/summer)",
        "Dilute fertilizer to half strength to avoid burn",
        "Never fertilize a stressed or dry plant",
        "Use slow-release fertilizer for low-maintenance care",
        "Match fertilizer type to plant needs (bloom vs foliage)",
        "Reduce or stop fertilizing in fall and winter",
      ],
    },
    {
      id: "seasonal",
      category: "Seasonal Care",
      icon: "calendar",
      title: "Seasonal Adjustments",
      description: "Adapt care throughout the year",
      difficulty: "advanced",
      seasonal: true,
      tips: [
        "Spring: Increase watering and start fertilizing",
        "Summer: Watch for heat stress and increase humidity",
        "Fall: Reduce watering and stop fertilizing",
        "Winter: Protect from cold drafts and dry air",
        "Repot in spring when plants show root growth",
        "Clean and inspect plants before bringing indoors in fall",
      ],
    },
  ]
  
  const suggestedQuestions = [
    "Why are my plant's leaves turning yellow?",
    "How often should I water succulents?",
    "What's the best indoor plant for low light?",
    "How do I repot a plant correctly?",
  ]
  
  // ============= ICON HELPERS =============
  const icons = {
    leaf: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"></path><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path></svg>`,
    sparkles: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path></svg>`,
    camera: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"></path><circle cx="12" cy="13" r="3"></circle></svg>`,
    send: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m22 2-7 20-4-9-9-4Z"></path><path d="M22 2 11 13"></path></svg>`,
    user: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>`,
    arrowLeft: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 19-7-7 7-7"></path><path d="M19 12H5"></path></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>`,
    checkCircle: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>`,
    alertTriangle: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`,
    info: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`,
    sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path></svg>`,
    droplets: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"></path><path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"></path></svg>`,
    messageSquare: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>`,
    heart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>`,
    share: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>`,
    mapPin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle></svg>`,
    messageCircle: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>`,
    scan: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 7V5a2 2 0 0 1 2-2h2"></path><path d="M17 3h2a2 2 0 0 1 2 2v2"></path><path d="M21 17v2a2 2 0 0 1-2 2h-2"></path><path d="M7 21H5a2 2 0 0 1-2-2v-2"></path><line x1="8" y1="12" x2="16" y2="12"></line></svg>`,
    x: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>`,
    chevronRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg>`,
    chevronDown: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>`,
    settings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path><circle cx="12" cy="12" r="3"></circle></svg>`,
    logOut: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>`,
    history: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path><path d="M12 7v5l4 2"></path></svg>`,
    mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>`,
    lock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>`,
    eye: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path><circle cx="12" cy="12" r="3"></circle></svg>`,
    eyeOff: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"></path><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"></path><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"></path><line x1="2" y1="2" x2="22" y2="22"></line></svg>`,
    thermometer: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"></path></svg>`,
    wind: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"></path><path d="M9.6 4.6A2 2 0 1 1 11 8H2"></path><path d="M12.6 19.4A2 2 0 1 0 14 16H2"></path></svg>`,
    scissors: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="6" cy="6" r="3"></circle><circle cx="6" cy="18" r="3"></circle><line x1="20" y1="4" x2="8.12" y2="15.88"></line><line x1="14.47" y1="14.48" x2="20" y2="20"></line><line x1="8.12" y1="8.12" x2="12" y2="12"></line></svg>`,
    bug: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="8" y="6" width="8" height="14" rx="4"></rect><path d="m19 7-3 2"></path><path d="m5 7 3 2"></path><path d="m19 19-3-2"></path><path d="m5 19 3-2"></path><path d="M20 13h-4"></path><path d="M4 13h4"></path><path d="m10 4 1 2"></path><path d="m14 4-1 2"></path></svg>`,
    calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>`,
    clipboard: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3L22 4"></path><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path></svg>`,
    sprout: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 20h10"></path><path d="M10 20c5.5-2.5.8-6.4 3-10"></path><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"></path><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"></path></svg>`,
    plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14"></path><path d="M5 12h14"></path></svg>`,
    menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"></line><line x1="4" y1="12" x2="20" y2="12"></line><line x1="4" y1="18" x2="20" y2="18"></line></svg>`,
    logIn: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path><polyline points="10 17 15 12 10 7"></polyline><line x1="15" y1="12" x2="3" y2="12"></line></svg>`,
    refresh: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"></path><path d="M16 16h5v5"></path></svg>`,
  }
  
  function getIcon(name, className = "") {
    return `<span class="icon ${className}">${icons[name] || ""}</span>`
  }
  
  // ============= INITIALIZATION =============
  document.addEventListener("DOMContentLoaded", () => {
    initAnimatedBackground()
    initChatList()
    renderChatView()
    setupEventListeners()
  })
  
  function initAnimatedBackground() {
    const bg = document.getElementById("animated-background")
    let html = `
      <div class="bg-orb bg-orb-1"></div>
      <div class="bg-orb bg-orb-2"></div>
      <div class="bg-orb bg-orb-3"></div>
      <div class="rotating-ring"></div>
      <div class="morph-blob"></div>
    `
  
    // Add floating particles
    for (let i = 0; i < 15; i++) {
      const x = Math.random() * 100
      const y = Math.random() * 100
      const size = Math.random() * 20 + 10
      const duration = Math.random() * 10 + 10
      const delay = Math.random() * 5
      const opacity = Math.random() * 0.3 + 0.1
  
      html += `
        <div class="particle" style="left: ${x}%; top: ${y}%; width: ${size}px; height: ${size}px; animation-duration: ${duration}s; animation-delay: ${delay}s; opacity: ${opacity};">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.75,17.25 3.75,17.25C7,8 17,8 17,8Z"></path></svg>
        </div>
      `
    }
  
    bg.innerHTML = html
  }
  
  function initChatList() {
    renderChatList()
  }
  
  function renderChatList() {
    const chatList = document.getElementById("chat-list")
    chatList.innerHTML = state.sessions
      .map(
        (session, index) => `
      <div class="chat-item ${session.id === state.activeSessionId ? "active" : ""} animate-slide-up"
           data-session-id="${session.id}"
           style="animation-delay: ${index * 50}ms">
        ${getIcon("messageSquare")}
        <div class="chat-item-content">
          <p class="chat-item-title">${session.title}</p>
          <p class="chat-item-meta">${session.messages.length === 0 ? "No messages yet" : `${session.messages.length} messages`}</p>
        </div>
      </div>
    `,
      )
      .join("")
  
    // Add click handlers
    chatList.querySelectorAll(".chat-item").forEach((item) => {
      item.addEventListener("click", () => {
        state.activeSessionId = item.dataset.sessionId
        state.currentView = "chat"
        renderChatList()
        renderChatView()
        updateNavButtons()
        closeMobileMenu()
      })
    })
  }
  
  // ============= EVENT LISTENERS =============
  function setupEventListeners() {
    // Sidebar toggle
    document.getElementById("sidebar-toggle").addEventListener("click", toggleSidebar)
    document.getElementById("mobile-menu-btn").addEventListener("click", openMobileMenu)
    document.getElementById("mobile-overlay").addEventListener("click", closeMobileMenu)
  
    // New chat
    document.getElementById("new-chat-btn").addEventListener("click", createNewChat)
  
    // Quick actions
    document.querySelectorAll(".action-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const view = btn.dataset.view
        switchView(view)
        closeMobileMenu()
      })
    })
  
    // Header nav buttons
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const view = btn.dataset.view
        switchView(view)
      })
    })
  
    // Auth button
    document.getElementById("auth-btn").addEventListener("click", openAuthModal)
  
    // Modal backdrop click
    document.querySelector(".modal-backdrop")?.addEventListener("click", closeAuthModal)
  }
  
  // ============= VIEW MANAGEMENT =============
  function switchView(view) {
    state.currentView = view
  
    // Hide all views
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"))
  
    // Show selected view
    const viewElement = document.getElementById(`${view}-view`)
    if (viewElement) {
      viewElement.classList.add("active")
    }
  
    // Render view content
    switch (view) {
      case "chat":
        renderChatView()
        break
      case "camera":
        renderCameraView()
        break
      case "health":
        renderHealthView()
        break
      case "tips":
        renderTipsView()
        break
      case "details":
        renderDetailsView()
        break
    }
  
    updateNavButtons()
    updateQuickActions()
  }
  
  function updateNavButtons() {
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === state.currentView)
    })
  }
  
  function updateQuickActions() {
    document.querySelectorAll(".action-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === state.currentView)
    })
  }
  
  // ============= SIDEBAR =============
  function toggleSidebar() {
    state.sidebarOpen = !state.sidebarOpen
    const sidebar = document.getElementById("sidebar")
    const toggleIcon = document.getElementById("sidebar-toggle-icon")
  
    sidebar.classList.toggle("collapsed", !state.sidebarOpen)
    toggleIcon.innerHTML = state.sidebarOpen ? icons.x : icons.menu
  }
  
  function openMobileMenu() {
    state.mobileMenuOpen = true
    const overlay = document.getElementById("mobile-overlay")
    overlay.classList.remove("hidden")
    overlay.innerHTML = `
      <div class="mobile-overlay-backdrop"></div>
      <div class="mobile-sidebar">
        ${document.getElementById("sidebar").outerHTML}
      </div>
    `
  
    // Re-attach event listeners for mobile sidebar
    overlay.querySelector(".mobile-overlay-backdrop").addEventListener("click", closeMobileMenu)
    overlay.querySelectorAll(".action-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchView(btn.dataset.view)
        closeMobileMenu()
      })
    })
    overlay.querySelectorAll(".chat-item").forEach((item) => {
      item.addEventListener("click", () => {
        state.activeSessionId = item.dataset.sessionId
        state.currentView = "chat"
        renderChatList()
        renderChatView()
        updateNavButtons()
        closeMobileMenu()
      })
    })
    overlay.querySelector(".new-chat-btn")?.addEventListener("click", () => {
      createNewChat()
      closeMobileMenu()
    })
  }
  
  function closeMobileMenu() {
    state.mobileMenuOpen = false
    document.getElementById("mobile-overlay").classList.add("hidden")
  }
  
  // ============= CHAT VIEW =============
  function renderChatView() {
    const chatView = document.getElementById("chat-view")
    const session = state.sessions.find((s) => s.id === state.activeSessionId)
  
    if (!session || session.messages.length === 0) {
      chatView.innerHTML = renderChatWelcome()
    } else {
      chatView.innerHTML = renderChatMessages(session)
    }
  
    chatView.innerHTML += renderChatInput()
    setupChatEventListeners()
  }
  
  function renderChatWelcome() {
    return `
      <div class="chat-welcome">
        <div class="welcome-icon-wrapper animate-float">
          <div class="welcome-icon">
            ${getIcon("leaf", "leaf-icon animate-leaf-sway")}
          </div>
          <div class="ripple-ring"></div>
          <div class="ripple-ring"></div>
          <div class="ripple-ring"></div>
        </div>
        <h2 class="welcome-title gradient-text animate-scale-up-bounce">Welcome to Plant AI</h2>
        <p class="welcome-subtitle animate-fade-in">Your intelligent plant companion. Ask me anything about plant care, identification, or get personalized tips for your green friends.</p>
        <div class="suggested-questions">
          ${suggestedQuestions
            .map(
              (q, i) => `
            <button class="question-card hover-lift hover-glow animate-slide-up" data-question="${q}" style="animation-delay: ${i * 100 + 200}ms">
              <div class="question-card-content">
                ${getIcon("sparkles")}
                <span>${q}</span>
              </div>
            </button>
          `,
            )
            .join("")}
        </div>
        <div class="camera-hint animate-fade-in">
          ${getIcon("camera")}
          <span>Or use the camera to identify a plant</span>
        </div>
      </div>
    `
  }
  
  function renderChatMessages(session) {
    let html = `<div class="chat-messages"><div class="chat-messages-inner">`
  
    session.messages.forEach((msg, i) => {
      const animClass = msg.role === "user" ? "animate-slide-in-right" : "animate-slide-in-left"
      html += `
        <div class="message ${msg.role} ${animClass}" style="animation-delay: ${i * 50}ms">
          <div class="message-avatar ${msg.role === "assistant" ? "animate-glow-pulse" : ""}">
            ${msg.role === "user" ? getIcon("user") : getIcon("leaf", "animate-leaf-sway")}
          </div>
          <div class="message-content hover-lift">
            <p class="message-text">${msg.content}</p>
          </div>
        </div>
      `
    })
  
    if (state.isTyping) {
      html += `
        <div class="typing-indicator animate-fade-in">
          <div class="message-avatar animate-glow-pulse">
            ${getIcon("leaf", "animate-leaf-sway")}
          </div>
          <div class="message-content">
            <div class="typing-dots">
              <div class="typing-dot"></div>
              <div class="typing-dot"></div>
              <div class="typing-dot"></div>
            </div>
          </div>
        </div>
      `
    }
  
    html += `</div></div>`
    return html
  }
  
  function renderChatInput() {
    return `
      <div class="chat-input-wrapper glass">
        <div class="chat-input-container">
          <form class="chat-input-form" id="chat-form">
            <div class="input-wrapper">
              <textarea
                id="chat-input"
                class="chat-input"
                placeholder="Ask me about plant care, identification, or any botanical question..."
                rows="1"
              ></textarea>
              <div class="input-focus-line"></div>
            </div>
            <button type="submit" class="send-btn hover-scale" id="send-btn" disabled>
              ${getIcon("send")}
            </button>
          </form>
          <p class="chat-disclaimer animate-fade-in">Plant AI can make mistakes. Verify important care instructions.</p>
        </div>
      </div>
    `
  }
  
  function setupChatEventListeners() {
    const form = document.getElementById("chat-form")
    const input = document.getElementById("chat-input")
    const sendBtn = document.getElementById("send-btn")
  
    if (input) {
      input.addEventListener("input", () => {
        sendBtn.disabled = !input.value.trim()
        sendBtn.classList.toggle("ready", input.value.trim() && !state.isTyping)
  
        // Auto-resize
        input.style.height = "auto"
        input.style.height = Math.min(input.scrollHeight, 200) + "px"
      })
  
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
          e.preventDefault()
          if (input.value.trim()) {
            handleSendMessage(input.value.trim())
          }
        }
      })
    }
  
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault()
        if (input.value.trim()) {
          handleSendMessage(input.value.trim())
        }
      })
    }
  
    // Suggested questions
    document.querySelectorAll(".question-card").forEach((card) => {
      card.addEventListener("click", () => {
        const question = card.dataset.question
        if (input) {
          input.value = question
          input.focus()
          sendBtn.disabled = false
          sendBtn.classList.add("ready")
        }
      })
    })
  }
  
  function handleSendMessage(content) {
    const session = state.sessions.find((s) => s.id === state.activeSessionId)
    if (!session) return
  
    // Add user message
    const userMessage = {
      id: Date.now().toString(),
      role: "user",
      content,
      timestamp: new Date(),
    }
    session.messages.push(userMessage)
  
    // Update session title if first message
    if (session.messages.length === 1) {
      session.title = content.slice(0, 30) + (content.length > 30 ? "..." : "")
      renderChatList()
    }
  
    state.isTyping = true
    renderChatView()
  
    // Scroll to bottom
    const messagesContainer = document.querySelector(".chat-messages")
    if (messagesContainer) {
      messagesContainer.scrollTop = messagesContainer.scrollHeight
    }
  
    // Simulate AI response
    setTimeout(() => {
      const responses = [
        "That's a great question about plant care! Yellow leaves can indicate several issues: overwatering, underwatering, nutrient deficiency, or natural aging. Check the soil moisture first - if it's soggy, reduce watering. If it's bone dry, increase watering frequency.",
        "Based on my analysis, this could be a sign of nutrient deficiency. Consider using a balanced fertilizer during the growing season. Also, ensure your plant is getting adequate light for its species.",
        "I'd recommend checking the drainage of your pot first. Poor drainage is one of the most common causes of plant health issues. Make sure your pot has drainage holes and the soil isn't compacted.",
      ]
  
      const aiMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: responses[Math.floor(Math.random() * responses.length)],
        timestamp: new Date(),
      }
      session.messages.push(aiMessage)
      state.isTyping = false
      renderChatView()
      renderChatList()
  
      // Scroll to bottom
      const messagesContainer = document.querySelector(".chat-messages")
      if (messagesContainer) {
        messagesContainer.scrollTop = messagesContainer.scrollHeight
      }
    }, 1500)
  }
  
  function createNewChat() {
    const newSession = {
      id: Date.now().toString(),
      title: "New Chat",
      timestamp: new Date(),
      messages: [],
    }
    state.sessions.unshift(newSession)
    state.activeSessionId = newSession.id
    state.currentView = "chat"
    renderChatList()
    renderChatView()
    updateNavButtons()
  }
  
  // ============= CAMERA VIEW =============
  function renderCameraView() {
    const cameraView = document.getElementById("camera-view")
  
    if (!state.cameraActive) {
      cameraView.innerHTML = `
        <div class="camera-placeholder animate-fade-in">
          <div class="camera-icon-wrapper animate-float">
            ${getIcon("camera")}
          </div>
          <h2 class="camera-title">Plant Identification</h2>
          <p class="camera-description">Point your camera at any plant to instantly identify it and get detailed care information.</p>
          <button class="btn btn-primary start-camera-btn hover-lift" id="start-camera-btn">
            ${getIcon("camera")}
            Start Camera
          </button>
          <div class="demo-section">
            <p class="demo-title">Demo: Try identifying one of these plants</p>
            <div class="demo-plants">
              ${samplePlants
                .map(
                  (plant) => `
                <button class="demo-plant-btn" data-plant-id="${plant.id}">
                  <img src="${plant.image}" alt="${plant.commonName}">
                </button>
              `,
                )
                .join("")}
            </div>
          </div>
        </div>
      `
  
      document.getElementById("start-camera-btn")?.addEventListener("click", startCamera)
      document.querySelectorAll(".demo-plant-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const plant = samplePlants.find((p) => p.id === btn.dataset.plantId)
          if (plant) {
            state.selectedPlant = plant
            switchView("details")
          }
        })
      })
    } else if (state.isScanning) {
      renderScanningOverlay(cameraView)
    } else if (state.detectedPlant) {
      renderDetectionResult(cameraView)
    } else {
      renderLiveCamera(cameraView)
    }
  }
  
  function startCamera() {
    state.cameraActive = true
    renderCameraView()
  }
  
  function renderLiveCamera(container) {
    container.innerHTML = `
      <div class="camera-live">
        <video id="camera-video" class="camera-video" autoplay playsinline muted></video>
        <div class="camera-viewfinder">
          <div class="viewfinder-frame"></div>
          <div class="viewfinder-corner top-left"></div>
          <div class="viewfinder-corner top-right"></div>
          <div class="viewfinder-corner bottom-left"></div>
          <div class="viewfinder-corner bottom-right"></div>
        </div>
        <div class="camera-controls">
          <div class="camera-controls-inner">
            <button class="camera-close-btn" id="camera-close-btn">
              ${getIcon("x")}
            </button>
            <button class="camera-scan-btn hover-scale" id="camera-scan-btn">
              ${getIcon("scan")}
            </button>
            <div class="camera-spacer"></div>
          </div>
        </div>
        <p class="camera-hint-text">Position plant in the frame and tap to scan</p>
      </div>
    `
  
    // Try to access camera
    navigator.mediaDevices
      ?.getUserMedia({ video: { facingMode: "environment" } })
      .then((stream) => {
        const video = document.getElementById("camera-video")
        if (video) {
          video.srcObject = stream
          state.cameraStream = stream
        }
      })
      .catch((err) => {
        console.log("Camera access denied:", err)
      })
  
    document.getElementById("camera-close-btn")?.addEventListener("click", stopCamera)
    document.getElementById("camera-scan-btn")?.addEventListener("click", startScanning)
  }
  
  function stopCamera() {
    if (state.cameraStream) {
      state.cameraStream.getTracks().forEach((track) => track.stop())
      state.cameraStream = null
    }
    state.cameraActive = false
    state.isScanning = false
    state.scanProgress = 0
    state.detectedPlant = null
    renderCameraView()
  }
  
  function startScanning() {
    state.isScanning = true
    state.scanProgress = 0
    renderCameraView()
  
    const interval = setInterval(() => {
      state.scanProgress += 10
  
      const progressText = document.querySelector(".scanning-progress")
      if (progressText) {
        progressText.textContent = `${state.scanProgress}%`
      }
  
      if (state.scanProgress >= 100) {
        clearInterval(interval)
        state.isScanning = false
        state.detectedPlant = samplePlants[Math.floor(Math.random() * samplePlants.length)]
        renderCameraView()
      }
    }, 200)
  }
  
  function renderScanningOverlay(container) {
    container.innerHTML = `
      <div class="camera-live">
        <video id="camera-video" class="camera-video" autoplay playsinline muted></video>
        <div class="scanning-overlay">
          <div class="scanning-animation">
            <div class="scanning-ring ping"></div>
            <div class="scanning-ring spin" style="inset: 0.5rem;"></div>
            <div class="scanning-icon">
              ${getIcon("scan")}
            </div>
          </div>
          <p class="scanning-text">Analyzing plant...</p>
          <p class="scanning-progress">${state.scanProgress}%</p>
        </div>
      </div>
    `
  }
  
  function renderDetectionResult(container) {
    const plant = state.detectedPlant
    container.innerHTML = `
      <div class="camera-live">
        <video id="camera-video" class="camera-video" autoplay playsinline muted></video>
        <div class="detection-result animate-slide-up">
          <div class="detection-card">
            <div class="detection-header">
              <img src="${plant.image}" alt="${plant.commonName}" class="detection-image">
              <div class="detection-info">
                <h3 class="detection-name">${plant.commonName}</h3>
                <p class="detection-scientific">${plant.scientificName}</p>
              </div>
              <div class="detection-check">
                ${getIcon("check")}
              </div>
            </div>
            <div class="detection-actions">
              <button class="btn btn-outline" id="scan-again-btn">Scan Again</button>
              <button class="btn btn-primary" id="view-details-btn">View Details</button>
            </div>
          </div>
        </div>
      </div>
    `
  
    document.getElementById("scan-again-btn")?.addEventListener("click", () => {
      state.detectedPlant = null
      renderCameraView()
    })
  
    document.getElementById("view-details-btn")?.addEventListener("click", () => {
      state.selectedPlant = state.detectedPlant
      stopCamera()
      switchView("details")
    })
  }
  
  // ============= HEALTH CHECK VIEW =============
  function renderHealthView() {
    const healthView = document.getElementById("health-view")
  
    if (state.healthResult) {
      renderHealthResults(healthView)
    } else {
      renderHealthForm(healthView)
    }
  }
  
  function renderHealthForm(container) {
    const steps = [
      { id: "leaves", title: "Leaf Condition", icon: "leaf" },
      { id: "pests", title: "Spots & Pests", icon: "bug" },
      { id: "stem", title: "Stem Health", icon: "sprout" },
      { id: "environment", title: "Growing Conditions", icon: "droplets" },
    ]
  
    const progress = ((state.healthFormStep + 1) / steps.length) * 100
  
    container.innerHTML = `
      <div class="health-view-content">
        <div class="health-header glass animate-fade-in">
          <button class="back-btn hover-scale" id="health-back-btn">
            ${getIcon("arrowLeft")}
            Back
          </button>
          <div class="health-title-section">
            <div class="health-icon animate-glow-pulse">
              ${getIcon("clipboard")}
            </div>
            <div>
              <h2 class="health-title gradient-text">Plant Health Classification</h2>
              <p class="health-subtitle">Answer questions about your plant's condition</p>
            </div>
          </div>
          <div class="progress-section">
            <div class="progress-header">
              <span class="progress-step">Step ${state.healthFormStep + 1} of ${steps.length}</span>
              <span class="progress-title">${steps[state.healthFormStep].title}</span>
            </div>
            <div class="progress-bar">
              <div class="progress-fill" style="width: ${progress}%"></div>
            </div>
          </div>
        </div>
  
        <div class="step-indicators">
          ${steps
            .map(
              (step, i) => `
            <div class="step-indicator ${i === state.healthFormStep ? "active" : i < state.healthFormStep ? "completed" : "pending"}">
              ${getIcon(step.icon)}
              <span class="step-label">${step.title}</span>
            </div>
          `,
            )
            .join("")}
        </div>
  
        <div class="form-content">
          <div class="form-card animate-fade-in">
            ${renderFormStep()}
          </div>
          <div class="form-navigation">
            <button class="btn btn-outline" id="form-prev-btn" ${state.healthFormStep === 0 ? "disabled" : ""}>
              ${getIcon("arrowLeft")}
              Previous
            </button>
            <button class="btn btn-primary" id="form-next-btn">
              ${state.healthFormStep === steps.length - 1 ? "Analyze Health" : "Next"}
              ${state.healthFormStep < steps.length - 1 ? getIcon("chevronRight") : ""}
            </button>
          </div>
        </div>
      </div>
    `
  
    setupHealthFormListeners()
  }
  
  function renderFormStep() {
    const formData = state.healthFormData
  
    switch (state.healthFormStep) {
      case 0:
        return `
          <div class="form-card-header">
            <h3 class="form-card-title">${getIcon("leaf")} Leaf Condition</h3>
            <p class="form-card-description">Tell us about your plant's leaves</p>
          </div>
          <div class="form-card-content">
            <div class="form-group">
              <label class="form-label">What color are the leaves?</label>
              <div class="radio-grid">
                ${["green:Healthy Green", "pale:Pale/Light Green", "yellow:Yellowing", "brown:Brown/Dead"]
                  .map((opt) => {
                    const [value, label] = opt.split(":")
                    return `
                    <label class="radio-option ${formData.leafColor === value ? "selected" : ""}" data-field="leafColor" data-value="${value}">
                      <input type="radio" name="leafColor" value="${value}" ${formData.leafColor === value ? "checked" : ""}>
                      <span class="radio-circle"><span class="radio-dot"></span></span>
                      <span class="radio-label">${label}</span>
                    </label>
                  `
                  })
                  .join("")}
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">How does the leaf texture feel?</label>
              <div class="radio-grid">
                ${["firm:Firm & Healthy", "wilted:Wilted/Droopy", "crispy:Crispy/Dry", "mushy:Mushy/Soft"]
                  .map((opt) => {
                    const [value, label] = opt.split(":")
                    return `
                    <label class="radio-option ${formData.leafTexture === value ? "selected" : ""}" data-field="leafTexture" data-value="${value}">
                      <input type="radio" name="leafTexture" value="${value}" ${formData.leafTexture === value ? "checked" : ""}>
                      <span class="radio-circle"><span class="radio-dot"></span></span>
                      <span class="radio-label">${label}</span>
                    </label>
                  `
                  })
                  .join("")}
              </div>
            </div>
          </div>
        `
      case 1:
        return `
          <div class="form-card-header">
            <h3 class="form-card-title">${getIcon("bug")} Spots & Pests</h3>
            <p class="form-card-description">Check for any visible issues</p>
          </div>
          <div class="form-card-content">
            <div class="form-group">
              <label class="form-label">Do you see any spots or pests?</label>
              <div class="radio-grid">
                ${["none:No Issues", "spots:Spots Only", "pests:Pests Only", "both:Both Present"]
                  .map((opt) => {
                    const [value, label] = opt.split(":")
                    return `
                    <label class="radio-option ${formData.spotsOrPests === value ? "selected" : ""}" data-field="spotsOrPests" data-value="${value}">
                      <input type="radio" name="spotsOrPests" value="${value}" ${formData.spotsOrPests === value ? "checked" : ""}>
                      <span class="radio-circle"><span class="radio-dot"></span></span>
                      <span class="radio-label">${label}</span>
                    </label>
                  `
                  })
                  .join("")}
              </div>
            </div>
          </div>
        `
      case 2:
        return `
          <div class="form-card-header">
            <h3 class="form-card-title">${getIcon("sprout")} Stem Health</h3>
            <p class="form-card-description">Examine the stem and structure</p>
          </div>
          <div class="form-card-content">
            <div class="form-group">
              <label class="form-label">How does the stem feel?</label>
              <div class="radio-grid">
                ${["firm:Firm & Strong", "soft:Soft/Mushy", "discolored:Discolored", "normal:Normal"]
                  .map((opt) => {
                    const [value, label] = opt.split(":")
                    return `
                    <label class="radio-option ${formData.stemCondition === value ? "selected" : ""}" data-field="stemCondition" data-value="${value}">
                      <input type="radio" name="stemCondition" value="${value}" ${formData.stemCondition === value ? "checked" : ""}>
                      <span class="radio-circle"><span class="radio-dot"></span></span>
                      <span class="radio-label">${label}</span>
                    </label>
                  `
                  })
                  .join("")}
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">How is the growth pattern?</label>
              <div class="radio-grid">
                ${["normal:Normal Growth", "leggy:Leggy/Stretched", "stunted:Stunted", "bushy:Bushy/Full"]
                  .map((opt) => {
                    const [value, label] = opt.split(":")
                    return `
                    <label class="radio-option ${formData.growthPattern === value ? "selected" : ""}" data-field="growthPattern" data-value="${value}">
                      <input type="radio" name="growthPattern" value="${value}" ${formData.growthPattern === value ? "checked" : ""}>
                      <span class="radio-circle"><span class="radio-dot"></span></span>
                      <span class="radio-label">${label}</span>
                    </label>
                  `
                  })
                  .join("")}
              </div>
            </div>
          </div>
        `
      case 3:
        return `
          <div class="form-card-header">
            <h3 class="form-card-title">${getIcon("droplets")} Growing Conditions</h3>
            <p class="form-card-description">Soil and watering habits</p>
          </div>
          <div class="form-card-content">
            <div class="form-group">
              <label class="form-label">What is the soil condition?</label>
              <div class="radio-grid">
                ${["moist:Moist", "dry:Dry", "waterlogged:Waterlogged", "normal:Just Right"]
                  .map((opt) => {
                    const [value, label] = opt.split(":")
                    return `
                    <label class="radio-option ${formData.soilCondition === value ? "selected" : ""}" data-field="soilCondition" data-value="${value}">
                      <input type="radio" name="soilCondition" value="${value}" ${formData.soilCondition === value ? "checked" : ""}>
                      <span class="radio-circle"><span class="radio-dot"></span></span>
                      <span class="radio-label">${label}</span>
                    </label>
                  `
                  })
                  .join("")}
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">How often do you water?</label>
              <div class="radio-grid">
                ${["daily:Daily", "weekly:Weekly", "biweekly:Every 2 Weeks", "rarely:Rarely"]
                  .map((opt) => {
                    const [value, label] = opt.split(":")
                    return `
                    <label class="radio-option ${formData.wateringFrequency === value ? "selected" : ""}" data-field="wateringFrequency" data-value="${value}">
                      <input type="radio" name="wateringFrequency" value="${value}" ${formData.wateringFrequency === value ? "checked" : ""}>
                      <span class="radio-circle"><span class="radio-dot"></span></span>
                      <span class="radio-label">${label}</span>
                    </label>
                  `
                  })
                  .join("")}
              </div>
            </div>
          </div>
        `
      default:
        return ""
    }
  }
  
  function setupHealthFormListeners() {
    document.getElementById("health-back-btn")?.addEventListener("click", () => {
      state.healthFormStep = 0
      state.healthResult = null
      switchView("chat")
    })
  
    document.getElementById("form-prev-btn")?.addEventListener("click", () => {
      if (state.healthFormStep > 0) {
        state.healthFormStep--
        renderHealthView()
      }
    })
  
    document.getElementById("form-next-btn")?.addEventListener("click", () => {
      if (state.healthFormStep < 3) {
        state.healthFormStep++
        renderHealthView()
      } else {
        analyzeHealth()
      }
    })
  
    document.querySelectorAll(".radio-option").forEach((option) => {
      option.addEventListener("click", () => {
        const field = option.dataset.field
        const value = option.dataset.value
        state.healthFormData[field] = value
        renderHealthView()
      })
    })
  }
  
  function analyzeHealth() {
    const healthView = document.getElementById("health-view")
    healthView.innerHTML = `
      <div class="analysis-loading">
        <div class="analysis-card">
          <div class="analysis-icon">
            ${getIcon("leaf")}
          </div>
          <h3 class="analysis-title">Analyzing Plant Health</h3>
          <p class="analysis-subtitle">Processing your responses...</p>
          <div class="analysis-progress-bar">
            <div class="analysis-progress-fill"></div>
          </div>
        </div>
      </div>
    `
  
    setTimeout(() => {
      const score = calculateHealthScore()
      state.healthResult = generateHealthResult(score)
      renderHealthView()
    }, 2000)
  }
  
  function calculateHealthScore() {
    const data = state.healthFormData
    let score = 100
  
    if (data.leafColor === "yellow") score -= 20
    if (data.leafColor === "brown") score -= 30
    if (data.leafColor === "pale") score -= 15
    if (data.leafTexture === "wilted") score -= 25
    if (data.leafTexture === "crispy") score -= 20
    if (data.leafTexture === "mushy") score -= 30
    if (data.spotsOrPests === "spots") score -= 15
    if (data.spotsOrPests === "pests") score -= 25
    if (data.spotsOrPests === "both") score -= 35
    if (data.stemCondition === "soft") score -= 25
    if (data.stemCondition === "discolored") score -= 15
    if (data.growthPattern === "stunted") score -= 20
    if (data.growthPattern === "leggy") score -= 10
    if (data.soilCondition === "dry") score -= 15
    if (data.soilCondition === "waterlogged") score -= 25
    if (data.wateringFrequency === "rarely") score -= 15
    if (data.wateringFrequency === "daily") score -= 10
  
    return Math.max(0, Math.min(100, score))
  }
  
  function generateHealthResult(score) {
    const data = state.healthFormData
    const issues = []
    const recommendations = []
    const preventiveCare = [
      "Inspect plants weekly for early signs of stress or pests",
      "Maintain consistent watering schedule based on plant needs",
      "Ensure adequate light and air circulation",
      "Clean leaves periodically to prevent dust buildup",
      "Fertilize during active growing season (spring/summer)",
    ]
  
    if (data.leafColor === "yellow") {
      issues.push("Yellowing leaves detected - may indicate overwatering or nutrient deficiency")
      recommendations.push("Check soil moisture before watering and consider adding a balanced fertilizer")
    }
    if (data.leafColor === "brown") {
      issues.push("Brown leaves suggest underwatering, sunburn, or root problems")
      recommendations.push("Ensure consistent watering schedule and check for root rot")
    }
    if (data.leafTexture === "wilted") {
      issues.push("Wilted leaves indicate water stress or root issues")
      recommendations.push("Water thoroughly and ensure proper drainage")
    }
    if (data.spotsOrPests === "pests" || data.spotsOrPests === "both") {
      issues.push("Pest infestation detected")
      recommendations.push("Treat with neem oil or insecticidal soap, isolate from other plants")
    }
    if (data.stemCondition === "soft") {
      issues.push("Soft stem may indicate root rot or overwatering")
      recommendations.push("Reduce watering frequency and check root health")
    }
    if (data.growthPattern === "leggy") {
      issues.push("Leggy growth suggests insufficient light")
      recommendations.push("Move to a brighter location or supplement with grow lights")
    }
  
    if (issues.length === 0) {
      issues.push("No major issues detected - your plant appears healthy!")
    }
    if (recommendations.length === 0) {
      recommendations.push("Continue your current care routine")
      recommendations.push("Monitor for any changes in appearance")
    }
  
    let status, summary
    if (score >= 80) {
      status = "healthy"
      summary = "Your plant is in great condition! Keep up the excellent care routine."
    } else if (score >= 50) {
      status = "needs-attention"
      summary = "Your plant needs some attention. Follow the recommendations below to improve its health."
    } else {
      status = "unhealthy"
      summary = "Your plant is showing signs of stress. Immediate action is recommended."
    }
  
    return { status, score, summary, issues, recommendations, preventiveCare }
  }
  
  function renderHealthResults(container) {
    const result = state.healthResult
  
    container.innerHTML = `
      <div class="health-view-content">
        <div class="health-header glass animate-fade-in" style="border-bottom: none; margin-bottom: 0;">
          <button class="back-btn hover-scale" id="results-back-btn">
            ${getIcon("arrowLeft")}
            Back
          </button>
          <div>
            <h2 class="health-title gradient-text">Health Assessment Results</h2>
            <p class="health-subtitle">Based on your plant's condition indicators</p>
          </div>
        </div>
  
        <div class="result-score-card ${result.status} animate-slide-up">
          <div class="score-header">
            <div class="score-icon">
              ${result.status === "healthy" ? getIcon("checkCircle") : getIcon("alertTriangle")}
            </div>
            <div class="score-info">
              <h3 class="score-status">${result.status.replace("-", " ")}</h3>
              <div class="score-bar-wrapper">
                <div class="score-bar">
                  <div class="score-bar-fill" style="width: ${result.score}%"></div>
                </div>
                <span class="score-value">${result.score}%</span>
              </div>
            </div>
          </div>
          <p class="score-summary">${result.summary}</p>
        </div>
  
        <div class="result-card animate-slide-up" style="animation-delay: 100ms">
          <div class="result-card-header">
            <h3 class="result-card-title">${getIcon("info")} Assessment Details</h3>
          </div>
          <div class="result-card-content">
            <ul class="result-list">
              ${result.issues
                .map(
                  (issue) => `
                <li><span class="result-dot"></span>${issue}</li>
              `,
                )
                .join("")}
            </ul>
          </div>
        </div>
  
        <div class="result-card animate-slide-up" style="animation-delay: 200ms">
          <div class="result-card-header">
            <h3 class="result-card-title">${getIcon("checkCircle")} Recommended Actions</h3>
          </div>
          <div class="result-card-content">
            <ul class="recommendation-list">
              ${result.recommendations
                .map(
                  (rec, i) => `
                <li class="recommendation-item">
                  <span class="recommendation-number">${i + 1}</span>
                  <span class="recommendation-text">${rec}</span>
                </li>
              `,
                )
                .join("")}
            </ul>
          </div>
        </div>
  
        <div class="result-card animate-slide-up" style="animation-delay: 300ms">
          <div class="result-card-header">
            <h3 class="result-card-title">${getIcon("sun")} Preventive Care Tips</h3>
          </div>
          <div class="result-card-content">
            <ul class="preventive-list">
              ${result.preventiveCare
                .map(
                  (tip) => `
                <li class="preventive-item">${getIcon("leaf")}${tip}</li>
              `,
                )
                .join("")}
            </ul>
          </div>
        </div>
  
        <div class="result-actions">
          <button class="btn btn-outline" id="new-assessment-btn">New Assessment</button>
          <button class="btn btn-primary" id="back-to-chat-btn">Back to Chat</button>
        </div>
      </div>
    `
  
    document.getElementById("results-back-btn")?.addEventListener("click", resetHealthForm)
    document.getElementById("new-assessment-btn")?.addEventListener("click", resetHealthForm)
    document.getElementById("back-to-chat-btn")?.addEventListener("click", () => {
      resetHealthForm()
      switchView("chat")
    })
  }
  
  function resetHealthForm() {
    state.healthFormStep = 0
    state.healthResult = null
    state.healthFormData = {
      leafColor: "",
      leafTexture: "",
      spotsOrPests: "",
      stemCondition: "",
      growthPattern: "",
      soilCondition: "",
      wateringFrequency: "",
    }
    renderHealthView()
  }
  
  // ============= CARE TIPS VIEW =============
  function renderTipsView() {
    const tipsView = document.getElementById("tips-view")
  
    if (state.selectedTipCategory) {
      renderTipDetail(tipsView)
    } else {
      renderTipsList(tipsView)
    }
  }
  
  function renderTipsList(container) {
    const quickTips = [
      { icon: "heart", tip: "Talk to your plants - it helps!" },
      { icon: "checkCircle", tip: "Consistency is key to plant health" },
      { icon: "alertTriangle", tip: "Overwatering kills more plants than underwatering" },
      { icon: "sparkles", tip: "Clean leaves absorb more light" },
    ]
  
    container.innerHTML = `
      <div class="tips-view-content">
        <div class="tips-header glass animate-fade-in">
          <button class="back-btn hover-scale" id="tips-back-btn">
            ${getIcon("arrowLeft")}
            Back to Care Tips
          </button>
          <div class="tips-title-section">
            <div class="tips-icon animate-glow-pulse">
              ${getIcon("sparkles", "animate-float")}
            </div>
            <div>
              <h1 class="tips-title gradient-text animate-text-reveal">Plant Care Tips</h1>
              <p class="tips-subtitle animate-fade-in">Expert advice for thriving plants</p>
            </div>
          </div>
        </div>
  
        <div class="tips-content">
          <div class="quick-tips-card animate-scale-up-bounce">
            <h3 class="quick-tips-title">${getIcon("sparkles")} Quick Tips</h3>
            <div class="quick-tips-grid">
              ${quickTips
                .map(
                  (item, i) => `
                <div class="quick-tip-item animate-slide-up" style="animation-delay: ${i * 100}ms">
                  ${getIcon(item.icon)}
                  ${item.tip}
                </div>
              `,
                )
                .join("")}
            </div>
          </div>
  
          <h3 class="tips-categories-title animate-fade-in">Care Categories</h3>
          <div class="tips-categories-grid">
            ${careTipsData
              .map(
                (tip, i) => `
              <button class="tip-category-card hover-lift hover-glow animate-slide-up" data-tip-id="${tip.id}" style="animation-delay: ${i * 75}ms">
                <div class="tip-category-icon">
                  ${getIcon(tip.icon)}
                </div>
                <div class="tip-category-content">
                  <div class="tip-category-header">
                    <h4 class="tip-category-title">${tip.title}</h4>
                    ${tip.seasonal ? '<span class="tip-category-badge seasonal">Seasonal</span>' : ""}
                  </div>
                  <p class="tip-category-description">${tip.description}</p>
                  <div class="tip-category-meta">
                    <span class="tip-category-badge ${tip.difficulty}">${tip.difficulty}</span>
                    <span class="tip-count">${tip.tips.length} tips</span>
                  </div>
                </div>
                ${getIcon("chevronRight", "tip-category-arrow")}
              </button>
            `,
              )
              .join("")}
          </div>
        </div>
      </div>
    `
  
    document.getElementById("tips-back-btn")?.addEventListener("click", () => switchView("chat"))
  
    document.querySelectorAll(".tip-category-card").forEach((card) => {
      card.addEventListener("click", () => {
        const tipId = card.dataset.tipId
        state.selectedTipCategory = careTipsData.find((t) => t.id === tipId)
        renderTipsView()
      })
    })
  }
  
  function renderTipDetail(container) {
    const tip = state.selectedTipCategory
  
    container.innerHTML = `
      <div class="tips-view-content">
        <div class="tips-header glass animate-fade-in">
          <button class="back-btn hover-scale" id="tip-detail-back-btn">
            ${getIcon("arrowLeft")}
            Back to Care Tips
          </button>
          <div class="tip-detail-header">
            <div class="tip-detail-icon animate-glow-pulse">
              ${getIcon(tip.icon, "animate-float")}
            </div>
            <div>
              <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.25rem;">
                <h2 class="tip-detail-title gradient-text animate-text-reveal">${tip.title}</h2>
                <span class="tip-category-badge ${tip.difficulty} animate-scale-up-bounce">${tip.difficulty}</span>
              </div>
              <p class="tip-detail-description animate-fade-in">${tip.description}</p>
            </div>
          </div>
        </div>
  
        <div class="tip-detail-content">
          <ul class="tip-detail-list">
            ${tip.tips
              .map(
                (tipText, i) => `
              <li class="tip-detail-item hover-lift animate-slide-in-left" style="animation-delay: ${i * 75}ms">
                <div class="tip-detail-number animate-scale-up-bounce" style="animation-delay: ${i * 75 + 100}ms">${i + 1}</div>
                <p class="tip-detail-text">${tipText}</p>
              </li>
            `,
              )
              .join("")}
          </ul>
        </div>
      </div>
    `
  
    document.getElementById("tip-detail-back-btn")?.addEventListener("click", () => {
      state.selectedTipCategory = null
      renderTipsView()
    })
  }
  
  // ============= PLANT DETAILS VIEW =============
  function renderDetailsView() {
    const detailsView = document.getElementById("details-view")
    const plant = state.selectedPlant
  
    if (!plant) {
      switchView("chat")
      return
    }
  
    detailsView.innerHTML = `
      <div class="details-view-content">
        <div class="details-hero">
          <img src="${plant.image}" alt="${plant.commonName}" class="details-hero-image">
          <div class="details-hero-gradient"></div>
          <div class="details-hero-nav">
            <button class="details-nav-btn hover-scale" id="details-back-btn">
              ${getIcon("arrowLeft")}
            </button>
            <div class="details-nav-actions">
              <button class="details-nav-btn hover-scale">
                ${getIcon("heart")}
              </button>
              <button class="details-nav-btn hover-scale">
                ${getIcon("share")}
              </button>
            </div>
          </div>
          <div class="details-hero-title">
            <h1>${plant.commonName}</h1>
            <p>${plant.scientificName}</p>
          </div>
        </div>
  
        <div class="details-content">
          <div class="quick-info-grid">
            <div class="quick-info-card animate-slide-up">
              ${getIcon("sun")}
              <p class="quick-info-label">Light</p>
              <p class="quick-info-value">${plant.sunlight.split(",")[0]}</p>
            </div>
            <div class="quick-info-card animate-slide-up" style="animation-delay: 0.1s">
              ${getIcon("droplets")}
              <p class="quick-info-label">Water</p>
              <p class="quick-info-value">Moderate</p>
            </div>
            <div class="quick-info-card animate-slide-up" style="animation-delay: 0.2s">
              ${getIcon("leaf")}
              <p class="quick-info-label">Difficulty</p>
              <p class="quick-info-value">Easy</p>
            </div>
          </div>
  
          <section class="details-section animate-slide-up" style="animation-delay: 0.15s">
            <h2 class="details-section-title">${getIcon("sparkles")} Key Characteristics</h2>
            <div class="details-card">
              <ul class="details-list">
                ${plant.characteristics
                  .map(
                    (char) => `
                  <li><span class="dot"></span>${char}</li>
                `,
                  )
                  .join("")}
              </ul>
            </div>
          </section>
  
          <section class="details-section animate-slide-up" style="animation-delay: 0.2s">
            <h2 class="details-section-title">${getIcon("mapPin")} Natural Habitat</h2>
            <div class="details-card">
              <p>${plant.habitat}</p>
            </div>
          </section>
  
          <section class="details-section animate-slide-up" style="animation-delay: 0.25s">
            <h2 class="details-section-title">${getIcon("leaf")} Care Guide</h2>
            <div class="care-guide-cards">
              <div class="care-guide-card">
                <div class="care-guide-header">
                  ${getIcon("sun")}
                  <h3>Sunlight</h3>
                </div>
                <p class="care-guide-text">${plant.sunlight}</p>
              </div>
              <div class="care-guide-card">
                <div class="care-guide-header">
                  ${getIcon("droplets")}
                  <h3>Watering</h3>
                </div>
                <p class="care-guide-text">${plant.watering}</p>
              </div>
              <div class="care-guide-card">
                <div class="care-guide-header">
                  ${getIcon("leaf")}
                  <h3>Soil</h3>
                </div>
                <p class="care-guide-text">${plant.soil}</p>
              </div>
            </div>
          </section>
  
          <section class="details-section animate-slide-up" style="animation-delay: 0.3s">
            <h2 class="details-section-title">${getIcon("sparkles")} Pro Tips</h2>
            <div class="pro-tips-card">
              <ul class="pro-tips-list">
                ${plant.careTips
                  .map(
                    (tip, i) => `
                  <li>
                    <span class="pro-tip-number">${i + 1}</span>
                    ${tip}
                  </li>
                `,
                  )
                  .join("")}
              </ul>
            </div>
          </section>
        </div>
  
        <div class="details-cta">
          <div class="details-cta-inner">
            <button class="btn btn-primary hover-lift" id="ask-question-btn">
              ${getIcon("messageCircle")}
              Ask a Question About This Plant
            </button>
          </div>
        </div>
      </div>
    `
  
    document.getElementById("details-back-btn")?.addEventListener("click", () => {
      state.selectedPlant = null
      switchView("chat")
    })
  
    document.getElementById("ask-question-btn")?.addEventListener("click", () => {
      switchView("chat")
    })
  }
  
  function updateUserUI() {
    const authBtn = document.getElementById("auth-btn")
    const userProfileBtn = document.getElementById("user-profile-btn")
    const userSection = document.getElementById("user-section")
  
    if (state.user) {
      authBtn.classList.add("hidden")
      userProfileBtn.classList.remove("hidden")
  
      const initials = state.user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
  
      userProfileBtn.innerHTML = `
        <div class="user-avatar">${initials}</div>
        <span class="user-name">${state.user.name}</span>
        ${getIcon("chevronDown", "chevron")}
      `
  
      userProfileBtn.addEventListener("click", toggleUserDropdown)
  
      userSection.classList.add("logged-in")
      userSection.innerHTML = `
        <div class="user-avatar animate-glow-pulse">${initials}</div>
        <div class="user-info">
          <p class="user-name">${state.user.name}</p>
          <p class="user-email">${state.user.email}</p>
        </div>
      `
    } else {
      authBtn.classList.remove("hidden")
      userProfileBtn.classList.add("hidden")
  
      userSection.classList.remove("logged-in")
      userSection.innerHTML = `
        <div class="status-dot animate-breathe"></div>
        <span class="status-text animate-text-reveal">AI-Powered Plant Expert</span>
      `
    }
  }
  
  function toggleUserDropdown() {
    const dropdown = document.getElementById("user-dropdown")
    const profileBtn = document.getElementById("user-profile-btn")
  
    if (dropdown.classList.contains("hidden")) {
      const rect = profileBtn.getBoundingClientRect()
      dropdown.style.top = `${rect.bottom + 8}px`
      dropdown.style.right = `${window.innerWidth - rect.right}px`
  
      const initials = state.user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
  
      dropdown.innerHTML = `
        <div class="dropdown-header">
          <div class="dropdown-header-content">
            <div class="user-avatar">${initials}</div>
            <div class="user-info">
              <p class="user-name">${state.user.name}</p>
              <p class="user-email">${state.user.email}</p>
            </div>
          </div>
        </div>
        <div class="dropdown-menu">
          <button class="dropdown-item">${getIcon("user")} My Profile</button>
          <button class="dropdown-item">${getIcon("heart")} Saved Plants</button>
          <button class="dropdown-item">${getIcon("history")} History</button>
          <button class="dropdown-item">${getIcon("settings")} Settings</button>
        </div>
        <div class="dropdown-footer">
          <button class="dropdown-item dropdown-logout" id="logout-btn">${getIcon("logOut")} Sign Out</button>
        </div>
      `
  
      dropdown.classList.remove("hidden")
      profileBtn.classList.add("open")
  
      document.getElementById("logout-btn")?.addEventListener("click", () => {
        state.user = null
        dropdown.classList.add("hidden")
        profileBtn.classList.remove("open")
        updateUserUI()
      })
  
      // Close on outside click
      setTimeout(() => {
        document.addEventListener("click", closeDropdownOnOutsideClick)
      }, 0)
    } else {
      dropdown.classList.add("hidden")
      profileBtn.classList.remove("open")
      document.removeEventListener("click", closeDropdownOnOutsideClick)
    }
  }
  
  function closeDropdownOnOutsideClick(e) {
    const dropdown = document.getElementById("user-dropdown")
    const profileBtn = document.getElementById("user-profile-btn")
  
    if (!dropdown.contains(e.target) && !profileBtn.contains(e.target)) {
      dropdown.classList.add("hidden")
      profileBtn.classList.remove("open")
      document.removeEventListener("click", closeDropdownOnOutsideClick)
    }
  }
  