import salesCallTelemetryImg from "../assets/projects/sales-call-telemetry.jpg";
import awsEmailImg from "../assets/projects/aws-email.jpg";
import eatPureGreensImg from "../assets/projects/eat-pure-greens.jpg";
import webinarPlatformImg from "../assets/projects/webinar-platform.jpg";
import metaAutomationImg from "../assets/projects/meta-automation.jpg";
import hire48Img from "../assets/projects/hire48.jpg";
import kryzenInfoImg from "../assets/projects/kryzen-info.jpg";
import homedecorImg from "../assets/homedecor.png";
import missminuteImg from "../assets/missminute.png";
import designdecorImg from "../assets/designdecor.png";
import netflixCloneImg from "../assets/netflix-clone.png";

export const projects = [
  {
    id: "sales-call-telemetry",
    slug: "sales-call-telemetry",
    title: "Sales Call Telemetry & CRM Sync Platform",
    category: "Android Engineering / Backend / CRM Automation",
    categoryType: "production",
    role: "Full Stack & Mobile Developer",
    featured: true,
    accentColor: "#38BDF8",
    accentGradient: "from-sky-500 to-cyan-500",
    overview:
      "An internal Android call activity telemetry and sales reporting platform built to provide reliable visibility into team communication workflows. It combines React Native, native Android modules written in Kotlin, local SQLite storage, Node.js APIs, MySQL databases, and scheduled background processing to synchronize call activity with CRM records and monitor team responsiveness.",
    techStack: [
      "React Native",
      "JavaScript",
      "Kotlin",
      "Android SDK",
      "Android WorkManager",
      "Headless JS",
      "SQLite",
      "Node.js",
      "Express.js",
      "Sequelize",
      "MySQL",
      "Node-Cron",
      "Web Push",
    ],
    features: [
      {
        title: "Device registration",
        desc: "Phone-number and device-based registration and verification.",
      },
      {
        title: "Cellular call-log tracking",
        desc: "Native Android integration for reading permitted device call logs.",
      },
      {
        title: "WhatsApp call detection",
        desc: "Uses Android notification-listener functionality to identify relevant WhatsApp and WhatsApp Business call events without accessing private databases.",
      },
      {
        title: "Background synchronization",
        desc: "Uses WorkManager and Headless JS to perform best-effort background synchronization adhering to modern battery-saver restrictions.",
      },
      {
        title: "Incremental synchronization",
        desc: "Transfers only delta records without repeatedly uploading the complete history, minimizing payload size.",
      },
      {
        title: "Bulk synchronization",
        desc: "Supports manual and batch synchronization for historical device records.",
      },
      {
        title: "Duplicate prevention",
        desc: "Backend hash-based duplicate filtering and composite record identity handling.",
      },
      {
        title: "Local persistence",
        desc: "SQLite stores device configuration and synchronization state during offline periods.",
      },
      {
        title: "CRM reporting",
        desc: "Call records are mapped directly to CRM lead workflows for activity analysis.",
      },
      {
        title: "Inactivity monitoring",
        desc: "Backend endpoints and scheduled jobs calculate sales inactivity intervals and alert team managers.",
      },
      {
        title: "Push notifications",
        desc: "Browser Web Push subscriptions alert supervisors on extended sales team inactivity.",
      },
    ],
    architecture: `Android Device
  |-- React Native UI
  |-- Kotlin Native Modules
  |     |-- Call Log Access
  |     |-- Notification Listener (WhatsApp Event Detection)
  |     |-- WorkManager Background Tasks
  |     |-- SQLite Local State Cache
  |     +-- Headless JS Background Task Runner
  |
  v (HTTPS REST API / JWT Authentication)
Node.js & Express REST Backend
  |-- Device Verification Service
  |-- Incremental Sync Controller
  |-- Bulk Sync & Payload Batching
  |-- Hash-Based Duplicate Filter
  |-- CRM Analytics & Activity Aggregator
  +-- Inactivity Monitoring Service
  |
  +---> MySQL Database (Normalized Call Logs & CRM Records)
  |
  +---> Scheduled Jobs (Node-Cron) & Web Push Notification Service`,
    engineeringChallenges: [
      {
        title: "React Native & Kotlin Interoperability",
        solution:
          "Created custom native modules bridging Android SDK permissions and CallLog content providers directly into React Native state without thread blocking.",
      },
      {
        title: "Android Background Execution Restrictions",
        solution:
          "Implemented Android WorkManager with periodic constraints combined with Headless JS to execute resilient sync even when the app is minimized or device is in Doze mode.",
      },
      {
        title: "Notification-based WhatsApp Detection",
        solution:
          "Leveraged NotificationListenerService to inspect incoming/ongoing VoIP call notification events from WhatsApp Business without infringing on private databases.",
      },
      {
        title: "Duplicate Call Synchronization",
        solution:
          "Constructed deterministic composite keys (device_id + timestamp + normalized_phone + duration) checked via database index constraints before upserting.",
      },
      {
        title: "Timestamp Normalization",
        solution:
          "Normalized device UTC epochs against server timezone offsets to ensure consistent activity timeline plotting on the CRM dashboard.",
      },
      {
        title: "Network Interruptions & Offline State",
        solution:
          "Employed local SQLite transactional queues holding unsynced records until connectivity was restored and verified via exponential backoff.",
      },
    ],
    businessOutcome:
      "Built as an in-house alternative to third-party mobile call-tracking SaaS tools, substantially reducing recurring per-seat licensing costs while integrating call telemetry directly with internal CRM workflows.",
    previewImage: salesCallTelemetryImg,
  },

  {
    id: "aws-email-platform",
    slug: "aws-email-platform",
    title: "AWS Email Marketing & Automation Platform",
    category: "Cloud Engineering / Backend / Marketing Automation",
    categoryType: "production",
    role: "Backend Developer",
    featured: true,
    accentColor: "#F59E0B",
    accentGradient: "from-amber-500 to-orange-500",
    overview:
      "A backend-driven email marketing and transactional communication platform developed using Node.js, AWS Simple Email Service (SES), AWS Simple Notification Service (SNS), Amazon S3, SQL databases, and scheduled background jobs. The platform supports automated transactional notifications, document attachments, customer updates, and scheduled drip campaigns.",
    techStack: [
      "Node.js",
      "Express.js",
      "AWS SES",
      "AWS SNS",
      "Amazon S3",
      "MySQL / SQL",
      "Node-Cron",
      "HTML Email Templates",
      "AWS SDK v3",
      "REST APIs",
      "MIME Email Construction",
    ],
    features: [
      {
        title: "Email campaign management",
        desc: "Backend workflows for creating, scheduling, and dispatching targeted recipient lists.",
      },
      {
        title: "Dynamic email templates",
        desc: "Personalized templates populated with recipient names, booking summaries, attachments, and dynamic schema-validated parameters.",
      },
      {
        title: "Template variable validation",
        desc: "Strict parameter schema validation preventing broken dynamic tags from reaching recipient inboxes.",
      },
      {
        title: "Transactional dispatch",
        desc: "Event-triggered notifications for core operational milestones, onboarding sequences, and follow-up events.",
      },
      {
        title: "Bulk email sending",
        desc: "Chunked batch dispatch engine keeping AWS SES rate-limits balanced.",
      },
      {
        title: "Scheduled campaigns",
        desc: "Cron-driven workers orchestrating multi-stage email nurturing sequences.",
      },
      {
        title: "AWS SES & SNS integration",
        desc: "Raw and templated email transmission coupled with SNS webhook web listeners.",
      },
      {
        title: "Bounce & suppression management",
        desc: "Automated parsing of hard bounces and complaints, persisting immediate suppressions to safeguard sender reputation.",
      },
      {
        title: "Unsubscribe workflows",
        desc: "One-click unsubscribe endpoints with database persistence and preference updating.",
      },
      {
        title: "MIME attachments",
        desc: "Dynamically constructing multipart MIME payloads to attach generated PDF invoices and program docs.",
      },
      {
        title: "SQL audit logging",
        desc: "Full traceability of sending events, delivery confirmations, retry attempts, and raw error payloads.",
      },
    ],
    architecture: `Admin / Business Application
  |
  v (REST Endpoints)
Node.js & Express Backend
  |-- Campaign Controller & Batch Chunking
  |-- Template Engine & Parameter Validation
  |-- Recipient Filter & Suppression List
  |-- Node-Cron Scheduler
  |
  +---> AWS Simple Email Service (SES)
  |       |-- Transactional Emails
  |       |-- Bulk Nurturing Campaigns
  |       +-- MIME Multipart PDF Attachments (S3-hosted)
  |       |
  |       v
  |     Recipient Mailboxes
  |
AWS SES Event Feed (Bounces, Deliveries, Complaints)
  |
  v
AWS Simple Notification Service (SNS Topic)
  |
  v (Webhook Callback)
Event Processing Endpoint (/api/webhooks/aws-sns)
  |-- Delivery Confirmation Logger
  |-- Hard/Soft Bounce Classifier
  |-- Recipient Auto-Suppression Engine
  +-- Campaign Analytics Aggregator
  |
  v
MySQL / SQL Database`,
    engineeringChallenges: [
      {
        title: "AWS Sending Quotas and Throttling",
        solution:
          "Engineered a token-bucket rate limiter that batches dispatches according to SES max-send-rate, preventing rate-exceeded 400 errors.",
      },
      {
        title: "Bounce and Suppression Management",
        solution:
          "Configured AWS SNS topics sending webhooks on Bounce/Complaint events, automatically updating the recipient blacklist before future sends.",
      },
      {
        title: "Safe Bulk Processing & Retries",
        solution:
          "Maintained transactional status records (queued, sending, sent, failed) to resume safely from failures without duplicating delivered emails.",
      },
      {
        title: "Dynamic MIME Construction",
        solution:
          "Used raw MIME builder to stream S3-stored PDF attachments into multipart payloads without exhausting Node.js heap memory.",
      },
    ],
    businessOutcome:
      "Automated multi-stage transactional and scheduled email communications, eliminating manual dispatch overhead while safeguarding domain sender reputation.",
    previewImage: awsEmailImg,
  },

  {
    id: "eat-pure-greens",
    slug: "eat-pure-greens",
    title: "Eat Pure Greens",
    category: "React Native / Mobile Commerce",
    categoryType: "production",
    role: "Mobile Application Developer",
    featured: true,
    liveUrl: "https://eatpuregreens.com/",
    accentColor: "#10B981",
    accentGradient: "from-emerald-500 to-teal-500",
    overview:
      "A React Native mobile commerce application MVP supporting product browsing, delivery-address workflows, location-based interactions, and payment integration. The project combines mobile UI development, application state management, maps, geolocation, and external payment services.",
    techStack: [
      "React Native",
      "JavaScript",
      "Redux",
      "Google Maps API",
      "Geolocation API",
      "Razorpay SDK",
      "Android / iOS Tooling",
    ],
    features: [
      {
        title: "Mobile commerce interface",
        desc: "High-performance catalog navigation with categorized fresh produce displays.",
      },
      {
        title: "Delivery address management",
        desc: "Save, search, edit, and select multiple delivery addresses with pin-drop precision.",
      },
      {
        title: "Google Maps integration",
        desc: "Interactive location picker with reverse geocoding to auto-fill street addresses.",
      },
      {
        title: "Geolocation services",
        desc: "Device GPS tracking to identify closest available delivery zones.",
      },
      {
        title: "Redux state management",
        desc: "Predictable cart, delivery schedule, and user authentication state.",
      },
      {
        title: "Razorpay mobile checkout",
        desc: "Seamless checkout flow with native Razorpay mobile SDK integration.",
      },
    ],
    architecture: `React Native Application
  |-- Product Catalog & Cart UI
  |-- Address Management & Location Selection
  |-- Redux Central Store (Cart, User, Location State)
  |
  |-- Google Maps Native API & Reverse Geocoding
  |-- Device Geolocation Permission Handlers
  +-- Native Razorpay SDK Module
  |
  v (RESTful API Services)
Application Backend & Order Processing Engine`,
    engineeringChallenges: [
      {
        title: "Location Permissions Across OS Versions",
        solution:
          "Implemented comprehensive permission checks supporting fine-grained location access on Android 12+ and iOS with user-friendly fallbacks.",
      },
      {
        title: "Map Rendering Performance",
        solution:
          "Debounced reverse-geocoding calls and cached rendered markers to prevent map stutters during pin dragging.",
      },
      {
        title: "Payment State Synchronization",
        solution:
          "Secured payment verification via cryptographic signature checks before finalizing order placement state.",
      },
    ],
    businessOutcome:
      "Delivered a working mobile commerce MVP enabling farm-to-table delivery ordering with interactive location selection and digital payments.",
    previewImage: eatPureGreensImg,
  },

  {
    id: "webinar-streaming-platform",
    slug: "webinar-streaming-platform",
    title: "Webinar Management & Live Streaming Platform",
    category: "Full Stack / Real-Time Systems",
    categoryType: "production",
    role: "Full Stack Developer",
    featured: true,
    accentColor: "#818CF8",
    accentGradient: "from-indigo-500 to-purple-500",
    overview:
      "A webinar management platform supporting registration, ticket purchasing, attendee authentication, live video streaming, real-time engagement, and automated customer communication.",
    techStack: [
      "React.js",
      "Node.js",
      "Express.js",
      "Sequelize",
      "SQL",
      "Socket.IO",
      "HLS.js",
      "Video.js",
      "Cloudinary",
      "JWT",
      "Instamojo",
      "OpenAI API",
      "Cron Jobs",
    ],
    features: [
      {
        title: "Webinar administration",
        desc: "Comprehensive schedule creation, speaker profiles, and viewer limits.",
      },
      {
        title: "Ticketing & access validation",
        desc: "Instamojo payments connected to JWT session generation restricting stream access.",
      },
      {
        title: "Adaptive live video streaming",
        desc: "HLS.js and Video.js browser integration with adaptive bitrate streaming.",
      },
      {
        title: "Real-time communication",
        desc: "Socket.IO chat rooms with message moderation and live attendee count.",
      },
      {
        title: "Live polls & QA",
        desc: "Interactive audience polling with real-time percentage visualizations.",
      },
      {
        title: "Media asset hosting",
        desc: "Cloudinary integration for slide decks, recorded replays, and speaker media.",
      },
      {
        title: "Automated notifications",
        desc: "Email and WhatsApp reminders dispatched at 24h, 1h, and live kickoff moments via cron jobs.",
      },
      {
        title: "Meta pixel purchase tracking",
        desc: "Server and client-side conversion tracking for marketing optimization.",
      },
    ],
    architecture: `React Frontend Application
  |-- HLS.js / Video.js Streaming Player
  |-- Socket.IO Real-Time Chat & Polls Client
  |-- Registration & Ticket Purchasing UI
  |
  v (REST APIs & WebSocket Gateway)
Node.js & Express Application Layer
  |-- JWT Ticket Access Gatekeeper
  |-- Instamojo Payment Verification
  |-- Socket.IO Chat & Room Clustering
  |-- Cloudinary Media Management
  |-- OpenAI API Assistant Integration
  |-- Node-Cron Notification Scheduler
  |
  v
SQL Database (Sequelize ORM: Users, Tickets, Webinars, Polls, Logs)`,
    engineeringChallenges: [
      {
        title: "Stream Protection & Access Control",
        solution:
          "Issued time-expiring signed tokens validated before serving live HLS stream manifests, stopping unauthorized URL sharing.",
      },
      {
        title: "Real-Time WebSocket Concurrency",
        solution:
          "Partitioned chat traffic into isolated webinar room namespaces, preventing cross-stream packet leakage.",
      },
      {
        title: "Payment State Consistency",
        solution:
          "Used webhook verification with database transactions to ensure tickets are issued only upon confirmed capture.",
      },
    ],
    businessOutcome:
      "Successfully powered interactive live webinars with real-time participation, automated ticketing, and multi-channel reminders.",
    previewImage: webinarPlatformImg,
  },

  {
    id: "meta-messaging-automation",
    slug: "meta-messaging-automation",
    title: "Meta Messenger & Instagram Automation",
    category: "Backend / Webhooks / Business Automation",
    categoryType: "production",
    role: "Backend Developer",
    featured: true,
    accentColor: "#A855F7",
    accentGradient: "from-purple-500 to-pink-500",
    overview:
      "An internal automation platform integrating Facebook Messenger and Instagram messaging workflows with business lead management. The system uses Meta Graph API, webhooks, backend processing, and CRM integrations to reduce dependence on third-party automation software.",
    techStack: [
      "Node.js",
      "Express.js",
      "Meta Graph API",
      "Webhooks",
      "SQL",
      "Sequelize",
      "REST APIs",
      "Node-Cron",
    ],
    features: [
      {
        title: "Meta webhook verification",
        desc: "Cryptographic signature validation verifying authenticity of incoming Meta events.",
      },
      {
        title: "Instagram DM workflows",
        desc: "Keyword-triggered automated responses handling user inquiries 24/7.",
      },
      {
        title: "Comment-to-DM triggers",
        desc: "Automated instant messaging triggered when users comment designated keywords on posts.",
      },
      {
        title: "Lead capture & CRM sync",
        desc: "Extraction of user contact intent directly into SQL CRM pipelines.",
      },
      {
        title: "Event deduplication",
        desc: "Message ID caching to eliminate duplicate replies caused by Meta retries.",
      },
    ],
    architecture: `Facebook / Instagram Platform
  |
  v (Real-Time Event Webhook)
Node.js Express API Endpoint
  |-- SHA-256 HMAC Signature Verification
  |-- Event Deduplication Cache
  |-- Keyword Matching Engine & Decision Tree
  |-- Lead Extraction & CRM Pipeline Ingestion
  |
  +---> Meta Graph API (Send Direct Message / Reply)
  |
  v
SQL Database (Conversation Records, Inquiries, Audit Logs)`,
    engineeringChallenges: [
      {
        title: "Meta Webhook Idempotency",
        solution:
          "Meta frequently retries webhook delivery if responses take over 20 seconds. Built an immediate 200 OK acknowledgment queue decoupling asynchronous processing.",
      },
      {
        title: "Rate Limits and 24-Hour Messaging Policy",
        solution:
          "Strictly adhered to Meta's 24-hour customer service messaging window with token refreshing.",
      },
    ],
    businessOutcome:
      "Built as an in-house webhook automation engine to replace third-party messaging SaaS tools, substantially lowering recurring automation licensing costs while unifying CRM lead ingestion.",
    previewImage: metaAutomationImg,
  },

  {
    id: "hire48-recruitment",
    slug: "hire48-recruitment",
    title: "Hire48 Recruitment Platform",
    category: "Backend / Recruitment / Business Systems",
    categoryType: "production",
    role: "Backend Developer",
    featured: true,
    accentColor: "#14B8A6",
    accentGradient: "from-teal-500 to-emerald-500",
    overview:
      "Backend development contributions to a recruitment and hiring platform supporting employers, recruiters, and candidates. The platform includes job posting, candidate applications, resume management, recruitment workflows, credit-based features, and payment-related functionality.",
    techStack: [
      "Node.js",
      "Express.js",
      "MySQL",
      "Sequelize",
      "JWT",
      "bcrypt",
      "Instamojo",
      "REST APIs",
    ],
    features: [
      {
        title: "Credit-system backend",
        desc: "Transactional credit balance architecture allowing employers to purchase job posting credits.",
      },
      {
        title: "Resume-builder APIs",
        desc: "Structured data endpoints storing education, projects, skills, and formatting data for candidates.",
      },
      {
        title: "Recruitment workflow endpoints",
        desc: "Application lifecycle tracking: Applied -> Shortlisted -> Interview Scheduled -> Hired.",
      },
      {
        title: "Role-based data access (RBAC)",
        desc: "Secured middleware distinguishing Candidate, Recruiter, and Admin access levels.",
      },
      {
        title: "Complex SQL & Sequelize queries",
        desc: "Optimized relational joins across candidates, job listings, and application states.",
      },
    ],
    architecture: `Client Frontends (Employer & Candidate Portals)
  |
  v (REST API / JWT Middleware)
Node.js & Express Backend
  |-- RBAC Authentication (bcrypt, JWT)
  |-- Credit Wallet Transaction Manager
  |-- Resume Engine & Profile Parser
  |-- Job Application Pipeline Controller
  +-- Instamojo Payment Gateway Handler
  |
  v (Sequelize ORM with Complex Associations)
MySQL Database (Users, Roles, Jobs, Applications, Credits, Transactions)`,
    engineeringChallenges: [
      {
        title: "Atomic Credit Ledger Operations",
        solution:
          "Engineered database transactions for credit deductions to prevent race conditions during concurrent job postings.",
      },
      {
        title: "Relational Modeling & Performance",
        solution:
          "Normalized database schema with proper indexes across foreign keys, eliminating slow table scans on application filtering.",
      },
    ],
    businessOutcome:
      "Delivered production backend services for credit purchasing, resume parsing, and multi-tier hiring pipelines.",
    previewImage: hire48Img,
  },

  {
    id: "kryzen-info",
    slug: "kryzen-info",
    title: "Kryzen.info",
    category: "Full Stack / Content Platform / Newsletter Automation",
    categoryType: "production",
    role: "Full Stack Developer",
    featured: true,
    liveUrl: "https://kryzen.info/",
    accentColor: "#64748B",
    accentGradient: "from-slate-500 to-cyan-500",
    overview:
      "A corporate content and communication platform developed end-to-end, combining a React-based web experience, content publishing workflows, newsletter subscriptions, SEO, and automated communications.",
    techStack: [
      "React.js",
      "React Router",
      "Redux Toolkit",
      "Axios",
      "React Helmet",
      "Astro",
      "MDX",
      "Supabase",
      "Newsletter Automation",
    ],
    features: [
      {
        title: "Corporate web platform",
        desc: "Modern responsive web portal highlighting agricultural technology solutions.",
      },
      {
        title: "Structured content publishing",
        desc: "MDX-based technical publishing engine for agricultural whitepapers and blog insights.",
      },
      {
        title: "Newsletter subscription lifecycle",
        desc: "Double opt-in subscription pipeline with automated verification emails.",
      },
      {
        title: "SEO optimization",
        desc: "Dynamic Open Graph metadata, semantic HTML, and structured JSON-LD schemas.",
      },
      {
        title: "Weekly automated communication",
        desc: "Cron-driven publication summaries delivered to subscriber bases.",
      },
    ],
    architecture: `Reader / Visitor Browser
  |
  v
React & Astro Content Presentation Layer
  |-- Responsive UI Components
  |-- MDX Blog & Whitepaper Engine
  |-- Newsletter Subscription UI
  |-- Dynamic Meta & SEO (React Helmet)
  |
  v (RESTful Endpoints)
Supabase & Backend Services
  |-- Subscription Verification Workflow
  |-- Automated Weekly Digest Dispatcher
  +-- Content Database & Analytics`,
    engineeringChallenges: [
      {
        title: "SEO & Content Architecture",
        solution:
          "Structured content pipelines with dynamic meta tag rendering and pre-rendered sitemaps for optimal search engine crawling.",
      },
      {
        title: "Subscriber Verification at Scale",
        solution:
          "Implemented cryptographic token links for double opt-in to keep bounce rates minimal.",
      },
    ],
    businessOutcome:
      "Delivered a modern corporate digital presence featuring structured MDX content workflows, SEO optimization, and automated weekly newsletter communications.",
    previewImage: kryzenInfoImg,
  },

  // ==========================================
  // MASAI SCHOOL & EARLY PROJECTS (2022–2023)
  // (Preserved as explicitly requested)
  // ==========================================
  {
    id: "shopinn",
    slug: "shopinn",
    title: "ShopInn E-Commerce",
    category: "Full Stack (MERN) / Masai School Project",
    categoryType: "masai",
    role: "Full Stack Developer",
    featured: false,
    accentColor: "#EF4444",
    accentGradient: "from-red-500 to-rose-500",
    overview:
      "ShopInn is a major e-commerce web platform built during Masai School training featuring product catalogs, state management with Redux and Redux-Persist, and complete Razorpay payment integration.",
    techStack: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "Redux",
      "Redux-Persist",
      "Razorpay",
    ],
    frontendLink: "https://shopinn-red.vercel.app/",
    backendLink: "https://github.com/surajbhan-3/shopinn",
    features: [
      { title: "Shopping cart & checkout", desc: "Persistent cart state across sessions using Redux-Persist." },
      { title: "Razorpay payment integration", desc: "Seamless checkout and payment gateway execution." },
      { title: "RESTful API backend", desc: "Custom product inventory and user order handling in Express." },
    ],
    previewImage: homedecorImg,
  },

  {
    id: "miss-minutes",
    slug: "miss-minutes",
    title: "Miss Minutes (DeskTime Clone)",
    category: "Full Stack / Masai School Project",
    categoryType: "masai",
    role: "Full Stack Developer",
    featured: false,
    accentColor: "#3B82F6",
    accentGradient: "from-blue-500 to-indigo-500",
    overview:
      "A productivity companion and time-tracking web app clone developed during Masai School, empowering individuals and teams with time logs, analytics, and activity charts.",
    techStack: ["MongoDB", "Express.js", "React.js", "Node.js"],
    frontendLink: "https://desk-time.netlify.app/",
    backendLink: "https://github.com/kuldeepkd13/DeskTimeClone-Miss-Minutes",
    features: [
      { title: "Time tracking", desc: "Interactive start/stop project time logging." },
      { title: "Productivity analytics", desc: "Visual breakdowns of active and idle work hours." },
    ],
    previewImage: missminuteImg,
  },

  {
    id: "designdecor",
    slug: "designdecor",
    title: "Design & Decor",
    category: "Backend & Frontend / Masai School Project",
    categoryType: "masai",
    role: "Full Stack Developer",
    featured: false,
    accentColor: "#10B981",
    accentGradient: "from-emerald-500 to-teal-500",
    overview:
      "A dynamic e-commerce project built with MongoDB and Node.js for backend operations with search, sorting, and filtering functionalities.",
    techStack: ["Node.js", "MongoDB", "JavaScript", "HTML", "CSS"],
    frontendLink: "https://marvelous-sfogliatella-f816bc.netlify.app/",
    backendLink: "https://github.com/surajbhan-3/crazy-teaching-3595",
    features: [
      { title: "Dynamic filtering", desc: "Multi-parameter product filtering and price sorting." },
      { title: "RESTful endpoints", desc: "CRUD operations on product catalogs." },
    ],
    previewImage: designdecorImg,
  },

  {
    id: "indian-startups",
    slug: "indian-startups",
    title: "Indian Startups Visualization",
    category: "Data Visualization / Masai School Project",
    categoryType: "masai",
    role: "Frontend Developer",
    featured: false,
    accentColor: "#F59E0B",
    accentGradient: "from-amber-500 to-yellow-500",
    overview:
      "A graphical representation of startups in India showcasing key statistics and market sectors using Chart.js.",
    techStack: ["Chart.js", "JavaScript", "HTML", "CSS"],
    frontendLink: "https://tangerine-capybara-531640.netlify.app/",
    backendLink: "https://github.com/surajbhan-3/IndianStartups",
    features: [
      { title: "Interactive charts", desc: "Sector-wise startup funding breakdowns." },
    ],
    previewImage: null,
  },

  {
    id: "crate-and-barrel-clone",
    slug: "crate-and-barrel-clone",
    title: "Crate & Barrel Clone",
    category: "Frontend / Masai School Project",
    categoryType: "masai",
    role: "Frontend Developer",
    featured: false,
    accentColor: "#8B5CF6",
    accentGradient: "from-purple-500 to-violet-500",
    overview:
      "Modern furniture and housewares e-commerce storefront clone built with pure JavaScript and responsive styling.",
    techStack: ["JavaScript", "HTML", "CSS"],
    frontendLink: "https://resplendent-dieffenbachia-5cbb43.netlify.app/",
    backendLink: "https://github.com/8309h/eminent-trucks-727",
    features: [
      { title: "Product catalog", desc: "Interactive browsing and modal quick-views." },
    ],
    previewImage: homedecorImg,
  },

  {
    id: "netflix-clone",
    slug: "netflix-clone",
    title: "Netflix Clone",
    category: "React / Masai School Project",
    categoryType: "masai",
    role: "Frontend Developer",
    featured: false,
    accentColor: "#EF4444",
    accentGradient: "from-red-600 to-rose-600",
    overview:
      "Landing page dynamically fetching real-time movie categories and trailers from TMDB API.",
    techStack: ["React.js", "React-Icons", "TMDB API", "Vercel"],
    frontendLink: "https://netflix-clone-surajbhan.vercel.app/",
    backendLink: "https://github.com/surajbhan-3/netflix-clone",
    features: [
      { title: "TMDB API integration", desc: "Dynamic movie row sliders and category fetching." },
    ],
    previewImage: netflixCloneImg,
  },

  {
    id: "cowboy-ebike",
    slug: "cowboy-ebike",
    title: "Cowboy E-Bike",
    category: "React / UI Conversion / Masai School Project",
    categoryType: "masai",
    role: "Frontend Developer",
    featured: false,
    accentColor: "#06B6D4",
    accentGradient: "from-cyan-500 to-blue-500",
    overview:
      "Conversion of a Figma Hero section into responsive React components.",
    techStack: ["React.js", "React-Icons", "Vercel"],
    frontendLink: "https://cowboy-e-bike.vercel.app/",
    backendLink: "https://github.com/surajbhan-3/cowboy-e-bike",
    features: [
      { title: "Pixel-perfect conversion", desc: "High-fidelity Figma UI translated into interactive code." },
    ],
    previewImage: null,
  },
];
