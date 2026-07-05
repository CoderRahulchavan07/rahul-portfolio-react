export const SKILLS = [
  { icon: "☕", name: "Java 8", level: 90, color: "#F59E0B", desc: "Streams · Lambda · Optional", tag: "EXPERT" },
  { icon: "🍃", name: "Spring Boot", level: 85, color: "#10B981", desc: "MVC · JPA · Security", tag: "EXPERT" },
  { icon: "🗄️", name: "MySQL", level: 82, color: "#06B6D4", desc: "Index · EXPLAIN · Joins", tag: "ADVANCED" },
  { icon: "🏗️", name: "Hibernate", level: 75, color: "#8B5CF6", desc: "ORM · HQL · Criteria", tag: "ADVANCED" },
  { icon: "🔗", name: "REST APIs", level: 88, color: "#EF4444", desc: "HTTP · JSON · Swagger", tag: "EXPERT" },
  { icon: "🔐", name: "Spring Security", level: 70, color: "#EC4899", desc: "JWT · OAuth2 · RBAC", tag: "ADVANCED" },
  { icon: "🐳", name: "Docker", level: 45, color: "#2196F3", desc: "Containers · Compose", tag: "LEARNING" },
  { icon: "⚡", name: "Redis", level: 25, color: "#F97316", desc: "Cache · Session", tag: "LEARNING" },
  { icon: "📨", name: "Kafka", level: 20, color: "#A855F7", desc: "Events · Streams", tag: "LEARNING" },
  { icon: "☁️", name: "AWS", level: 10, color: "#FBBF24", desc: "EC2 · S3 · RDS", tag: "NEXT" },
];

export const PROJECTS = [
  {
    num: "01",
    emoji: "📦",
    title: "Subscription Management System",
    subtitle: "Module-wise Access Control",
    desc: "Enterprise subscription platform. Clients subscribe to specific modules. Custom @RequiresModule annotation + Spring Interceptor = bulletproof access control.",
    tags: ["Java 8", "Spring Boot", "MySQL", "@RequiresModule"],
    metric: "50k+",
    metricLabel: "Active Clients",
    result: "0 Security Breaches",
    color: "#8B5CF6",
    api: `GET /api/v1/subscriptions/{clientId}\n\n→ 200 OK\n{\n  "status": "ACTIVE",\n  "modules": ["ADMIN","TRACKER"],\n  "expiresAt": "2025-12-31"\n}`,
  },
  {
    num: "02",
    emoji: "🐛",
    title: "Issue Tracker System",
    subtitle: "State Machine Architecture",
    desc: "Full issue management built from scratch — replaced Jira. State Machine enforces OPEN→IN_PROGRESS→RESOLVED. Complete audit trail.",
    tags: ["Spring Boot", "State Machine", "Hibernate", "REST API"],
    metric: "100%",
    metricLabel: "In-House Built",
    result: "Replaced Jira",
    color: "#06B6D4",
    api: `PATCH /api/v1/issues/{id}/transition\n\n→ 200 OK\n{\n  "from": "OPEN",\n  "to": "IN_PROGRESS",\n  "at": "2025-05-22T11:30:00"\n}`,
  },
  {
    num: "03",
    emoji: "⚡",
    title: "MySQL Turbocharge",
    subtitle: "200x Performance Fix",
    desc: "8.2 second API response diagnosed with EXPLAIN. Full table scan on 50k rows. One composite index → 0.04s.",
    tags: ["MySQL", "EXPLAIN", "Composite Index", "Performance"],
    metric: "200x",
    metricLabel: "Speed Boost",
    result: "8.2s → 0.04s",
    color: "#10B981",
    api: `-- Root cause: full table scan\nCREATE INDEX idx_sub\nON subscriptions(client_id, status, module);\n-- Result: type=ref, rows=1 ✅`,
  },
  {
    num: "04",
    emoji: "⚙️",
    title: "Admin Control Center",
    subtitle: "@Transactional Bug Survivor",
    desc: "Admin panel managing 50k+ clients. Fixed critical @Transactional rollback failure crashing production in 60 minutes.",
    tags: ["Spring MVC", "JWT", "MySQL", "@Transactional"],
    metric: "60min",
    metricLabel: "Bug Resolution",
    result: "Production Saved",
    color: "#F59E0B",
    api: `POST /api/v1/admin/clients\n\n→ 201 CREATED\n{\n  "clientId": "CLT-2847",\n  "status": "ONBOARDED",\n  "modules": ["BASIC"]\n}`,
  },
];

export const STORY = [
  { year: "2012", icon: "💔", title: "Lost Father", desc: "Mother started working alone to run our family. School fees, college — she carried everything.", color: "#EF4444" },
  { year: "2016", icon: "🎓", title: "Diploma — ENTC", desc: "Maharashtra State Board. Couldn't afford a degree. Took non-technical jobs to support family.", color: "#F59E0B" },
  { year: "2019–23", icon: "🎯", title: "Police Recruitment", desc: "4 years of preparation. Didn't clear. But built an unbreakable mindset.", color: "#8B5CF6" },
  { year: "2023", icon: "💻", title: "YouTube → Java", desc: "Self-taught. No coaching. No bootcamp. Just YouTube, docs, and 10-hour days.", color: "#06B6D4" },
  { year: "2025", icon: "🚀", title: "Java Backend Developer", desc: "Greentin Solutions — production systems, 50k+ records, real bugs, real solutions.", color: "#10B981" },
];

export const ROADMAP = [
  { icon: "🐳", title: "Docker", desc: "Containerize Spring Boot apps", status: "IN PROGRESS", progress: 45, color: "#2196F3" },
  { icon: "🍃", title: "Spring Boot 3", desc: "Java 17 · Jakarta EE · Virtual Threads", status: "IN PROGRESS", progress: 35, color: "#10B981" },
  { icon: "⚡", title: "Redis Caching", desc: "@Cacheable · Session · Performance", status: "NEXT UP", progress: 0, color: "#EF4444" },
  { icon: "📨", title: "Apache Kafka", desc: "Event-driven architecture", status: "NEXT UP", progress: 0, color: "#8B5CF6" },
  { icon: "☁️", title: "AWS Cloud", desc: "EC2 · S3 · RDS · Lambda", status: "PLANNED", progress: 0, color: "#F59E0B" },
  { icon: "🤖", title: "Spring AI", desc: "LLM integration · AI-powered backend", status: "FUTURE", progress: 0, color: "#84CC16" },
];

export const CONTACT = [
  { icon: "📧", label: "Email", value: "Rahulg.chavan07@gmail.com", href: "mailto:Rahulg.chavan07@gmail.com", color: "#C084FC" },
  { icon: "📞", label: "WhatsApp", value: "9172789004", href: "tel:9172789004", color: "#34D399" },
  { icon: "💼", label: "LinkedIn", value: "Rahul Gorakh Chavan", href: "https://linkedin.com/in/rahul-chavan", color: "#60A5FA" },
  { icon: "📄", label: "Naukri", value: "Rahul Gorakh Chavan", href: "https://naukri.com", color: "#FBBF24" },
];
