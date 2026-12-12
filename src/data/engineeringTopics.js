export const engineeringTopics = [
  {
    id: "rest-api",
    title: "REST API Design & Versioning",
    summary:
      "Consistent resource-oriented URI design, semantic HTTP status codes, structured error envelopes, and request body validation schemas.",
    details:
      "Engineered versioned endpoints (/api/v1/...) with idempotent PUT/DELETE behaviors, consistent pagination envelopes { data, pagination: { total, page, limit } }, and robust error interceptors returning machine-readable error codes.",
    tags: ["Express.js", "Architecture", "API Design"],
  },
  {
    id: "auth-security",
    title: "Authentication & Authorization (RBAC)",
    summary:
      "Stateless JWT tokens, bcrypt cryptographic password hashing, refresh token rotation, and fine-grained Role-Based Access Control middleware.",
    details:
      "Designed role-based middleware verifying claims in JWT payloads to strictly isolate Candidate, Recruiter, and Admin operations, preventing unauthorized horizontal privilege escalation.",
    tags: ["JWT", "Security", "RBAC", "bcrypt"],
  },
  {
    id: "database-modeling",
    title: "Database Relationships & Sequelize ORM",
    summary:
      "Normalized relational schemas, composite keys, indexing strategies, foreign key constraints, and multi-table eager joins.",
    details:
      "Modeled complex associations in Sequelize (hasMany, belongsTo, belongsToMany) with atomic transactions protecting credit balances and invoice records against race conditions.",
    tags: ["MySQL", "Sequelize", "Relational Modeling"],
  },
  {
    id: "background-jobs",
    title: "Background Job Processing & Cron Scheduling",
    summary:
      "Decoupled asynchronous background execution, scheduled multi-stage campaign triggers, and periodic sales inactivity monitoring.",
    details:
      "Orchestrated scheduled tasks using Node-Cron with state persistence in database tables, ensuring that failed worker runs resume safely without re-sending completed batches.",
    tags: ["Node-Cron", "Async Processing", "Reliability"],
  },
  {
    id: "webhook-architecture",
    title: "Webhook Architecture & Idempotent Processing",
    summary:
      "HMAC SHA-256 signature verification, immediate 200 OK acknowledgment, and deduplication queues.",
    details:
      "Handled high-frequency Meta Graph and AWS SNS webhooks by verifying cryptographic signatures, acknowledging reception within 2 seconds, and asynchronously processing payload events against unique message IDs.",
    tags: ["Webhooks", "Meta API", "AWS SNS"],
  },
  {
    id: "realtime-websockets",
    title: "Real-Time Communication & WebSockets",
    summary:
      "Bi-directional full-duplex communication with Socket.IO, room isolation, and low-latency broadcast events.",
    details:
      "Implemented Socket.IO event buses partitioning webinar attendees into room namespaces for live chat, attendee headcounts, and interactive live audience polling.",
    tags: ["Socket.IO", "WebSockets", "Real-Time"],
  },
  {
    id: "android-sync",
    title: "Android-to-Backend Synchronization",
    summary:
      "Native Kotlin modules, Android WorkManager constraints, local SQLite offline caching, and delta synchronization.",
    details:
      "Overcame modern Android battery optimization restrictions (Doze mode) using WorkManager with network constraints and Headless JS to transmit batched call logs without blocking UI threads.",
    tags: ["Kotlin", "React Native", "WorkManager", "SQLite"],
  },
  {
    id: "cloud-email",
    title: "Cloud Email Delivery & Bounce Pipelines",
    summary:
      "AWS SES transactional and bulk email generation, multipart MIME attachments, and SNS bounce suppression.",
    details:
      "Architected an automated email platform respecting AWS SES sending quotas, dynamic parameter injection, PDF attachments, and automated hard bounce blacklisting to protect domain reputation.",
    tags: ["AWS SES", "AWS SNS", "Amazon S3", "Cloud"],
  },
  {
    id: "error-handling",
    title: "Resilient Error Handling & Audit Logging",
    summary:
      "Fail-safe error boundaries, centralized API exception handling, structured database logging, and exponential backoff retries.",
    details:
      "Every production backend service implements centralized error logging capturing request UUID, stack trace, timestamp, and client context for rapid debugging.",
    tags: ["Observability", "Logging", "Resilience"],
  },
];

export const currentlyExploring = [
  {
    topic: "Data Structures & Algorithms (Trees, Graphs & DP)",
    category: "Algorithmic Problem Solving",
    status: "Actively Practicing",
    description:
      "Deepening mastery in advanced graph traversals (BFS/DFS, Dijkstra, Topological Sort), tree operations (Trie, Segment Trees), and dynamic programming patterns.",
  },
  {
    topic: "Low-Level Design (LLD) & Clean Architecture",
    category: "System Architecture",
    status: "Exploring",
    description:
      "Applying SOLID principles, Factory, Strategy, Observer, and Repository patterns in TypeScript and Node.js for decoupled codebases.",
  },
  {
    topic: "High-Level Design (HLD) & Distributed Systems",
    category: "System Architecture",
    status: "Exploring",
    description:
      "Studying distributed caching (Redis), horizontal scaling, load balancing algorithms, database sharding/partitioning, and CAP theorem trade-offs.",
  },
  {
    topic: "Message Queues & Event-Driven Architecture",
    category: "Backend Scalability",
    status: "Exploring",
    description:
      "Investigating RabbitMQ and Apache Kafka for asynchronous event streaming, worker consumer pools, and dead-letter queue patterns.",
  },
  {
    topic: "AI Agents & Retrieval-Augmented Generation (RAG)",
    category: "Emerging Tech",
    status: "Exploring",
    description:
      "Prototyping practical business automation using vector embeddings, LangChain concepts, and LLM API tool-calling workflows.",
  },
];
