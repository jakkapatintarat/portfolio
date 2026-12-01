import type {
  DeveloperProfile,
  EducationItem,
  ExperienceItem,
  SkillGroup,
} from '@/domain/entities/profile';
import type { Project } from '@/domain/entities/project';

/**
 * ============================================================================
 * PORTFOLIO CONTENT — SINGLE SOURCE OF TRUTH
 * ข้อมูลส่วนตัว ผลงาน ทักษะ และประสบการณ์ทำงานจริงของคุณ จักรพรรดิ อินทรัตน์
 * Edit your personal profile, showcase projects, skills, and career history here.
 * ============================================================================
 */

export const DEVELOPER_PROFILE: DeveloperProfile = {
  name: {
    th: 'จักรพรรดิ อินทรัตน์',
    en: 'Jakkapat Intarat',
  },
  monogram: 'JI',
  role: {
    th: 'Full-Stack Developer & DevSecOps Engineer',
    en: 'Full-Stack Developer & DevSecOps Engineer',
  },
  availability: {
    th: 'เปิดรับงานพัฒนาซอฟต์แวร์ & ที่ปรึกษาระบบ',
    en: 'Open to software projects & advisory',
  },
  isAvailable: true,
  headline: {
    th: 'พัฒนาซอฟต์แวร์ครบวงจร ตั้งแต่ Web App, Microservices, AI/OCR จนถึง DevSecOps',
    en: 'Building end-to-end software across Web Apps, Microservices, AI/OCR, and DevSecOps.',
  },
  subheadline: {
    th: 'นักพัฒนาซอฟต์แวร์ Full-Stack ที่มีประสบการณ์สร้างระบบองค์กรระดับ Production, แพลตฟอร์ม B2B SaaS, ระบบ AI ประมวลผลภาพ (OCR) และโครงสร้างพื้นฐาน SSO / Docker / Kubernetes โดยให้ความสำคัญกับ Clean Architecture และความเสถียรของระบบ',
    en: 'Full-Stack Software Engineer experienced in shipping production institutional platforms, B2B SaaS applications, AI/OCR microservices, and SSO/Docker/Kubernetes infrastructure with Clean Architecture.',
  },
  aboutParagraphs: [
    {
      th: 'ผมมีประสบการณ์พัฒนาและดูแลระบบซอฟต์แวร์แบบครบวงจร ทั้งระบบบริหารจัดการคลินิกและนักศึกษาภายในคณะทันตแพทยศาสตร์ ม.อ. รวมถึงผลิตภัณฑ์ SaaS และระบบอัตโนมัติที่ใช้จริง เช่น ระบบเวชระเบียนสัตว์แพทย์ (PetDoc), ระบบตรวจสลิปด้วย AI OCR และ PWA จัดการกระแสเงินสด (FlowGuard)',
      en: 'I design and ship full-stack production software ranging from university clinical & academic platforms at PSU Faculty of Dentistry to B2B SaaS products, AI OCR microservices, and offline-first Progressive Web Apps.',
    },
    {
      th: 'นอกจากการพัฒนา Frontend (Next.js / React / TypeScript) และ Backend (Express / NestJS / FastAPI / Prisma) แล้ว ผมยังวางระบบ Authentication ด้วย Keycloak SSO, Nginx Reverse Proxy, Database Replication, Monitoring (Prometheus) และ Docker / Kubernetes สำหรับการ Deploy จริง',
      en: 'Beyond Frontend (Next.js / React / TypeScript) and Backend (Express / NestJS / FastAPI / Prisma), I architect Keycloak SSO authentication, Nginx reverse proxies, database replication, Prometheus monitoring, and containerized Docker/Kubernetes deployments.',
    },
  ],
  location: {
    th: 'สงขลา, ประเทศไทย (Remote / Hybrid)',
    en: 'Songkhla, Thailand (Remote / Hybrid)',
  },
  currentFocus: {
    th: 'Next.js, Microservices, AI/OCR & DevSecOps (Docker / Keycloak)',
    en: 'Next.js, Microservices, AI/OCR & DevSecOps (Docker / Keycloak)',
  },
  email: 'jakkapatintarat92@gmail.com',
  websiteUrl: 'https://github.com/jakkapatintarat',
  highlightStats: [
    {
      value: '15+',
      label: {
        th: 'ระบบและโปรเจกต์ที่พัฒนาจริง',
        en: 'Production & Product Repositories',
      },
    },
    {
      value: 'Full-Stack',
      label: {
        th: 'ครบวงจรตั้งแต่ UI, API จนถึง AI/OCR',
        en: 'End-to-End Web, API & AI/OCR',
      },
    },
    {
      value: 'SSO & DevOps',
      label: {
        th: 'Keycloak, Docker, Nginx & K8s',
        en: 'Keycloak, Docker, Nginx & K8s',
      },
    },
  ],
  engineeringValues: [
    {
      id: 'clean-architecture',
      title: {
        th: 'Clean Architecture & Maintainability',
        en: 'Clean Architecture & Maintainability',
      },
      description: {
        th: 'แยกชั้น Domain Logic ออกจาก Framework และ Database Adapter พร้อมวางเอกสารสถาปัตยกรรมและกฎของระบบให้ทีมและ AI Agent ทำงานต่อได้อย่างแม่นยำ',
        en: 'Separate domain logic from framework and database adapters, backed by clear architecture docs and testable boundaries.',
      },
    },
    {
      id: 'fail-fast-reliability',
      title: {
        th: 'Fail-Fast Validation & Security',
        en: 'Fail-Fast Validation & Security',
      },
      description: {
        th: 'ตรวจสอบ Environment Variables และ Request Payload ด้วย Zod, Rate Limiting, Helmet และมาตรฐาน OIDC / JWKS เพื่อให้ระบบปลอดภัยตั้งแต่ Startup',
        en: 'Enforce startup environment checks with Zod, rate limiting, Helmet, and OIDC/JWKS verification for predictable security.',
      },
    },
    {
      id: 'devops-observability',
      title: {
        th: 'Containerized Delivery & Monitoring',
        en: 'Containerized Delivery & Monitoring',
      },
      description: {
        th: 'ออกแบบระบบให้พร้อม Deploy ด้วย Multi-stage Docker Compose, Nginx Proxy, Prometheus Metrics และสคริปต์สำรองฐานข้อมูลอัตโนมัติ',
        en: 'Build production-ready services with multi-stage Docker Compose, Nginx reverse proxies, Prometheus metrics, and automated DB backups.',
      },
    },
  ],
  socialLinks: [
    {
      platform: 'github',
      label: 'GitHub',
      url: 'https://github.com/jakkapatintarat',
      handle: '@jakkapatintarat',
    },
    {
      platform: 'email',
      label: 'Email',
      url: 'mailto:jakkapatintarat92@gmail.com',
      handle: 'jakkapatintarat92@gmail.com',
    },
    // เพิ่ม LinkedIn หรือ X ของคุณได้โดยเอาคอมเมนต์ด้านล่างออก:
    // {
    //   platform: 'linkedin',
    //   label: 'LinkedIn',
    //   url: 'https://linkedin.com/in/your-handle',
    //   handle: 'in/your-handle',
    // },
  ],
};

export const PORTFOLIO_PROJECTS: readonly Project[] = [
  {
    slug: 'dent-unit-2026',
    title: 'Dent Unit 2026',
    tagline: {
      th: 'ระบบจองและจัดสรรยูนิตทันตกรรมแบบ Real-time สำหรับคณะทันตแพทยศาสตร์ ม.อ.',
      en: 'Real-time dental unit booking and clinic allocation platform for PSU Faculty of Dentistry.',
    },
    summary: {
      th: 'แพลตฟอร์มบริหารจัดการการจองยูนิตทันตกรรมของนักศึกษา ตารางอาจารย์ผู้คุมคลินิก ผังคลินิกแบบโต้ตอบ และการจัดการผู้ใช้ พร้อมซิงก์สถานะแบบเรียลไทม์ผ่าน Socket.IO',
      en: 'Comprehensive clinic operations platform managing student unit reservations, instructor schedules, interactive clinic layouts, and unified user profiles with live Socket.IO synchronization.',
    },
    problem: {
      th: 'การจองยูนิตทันตกรรม ตารางอาจารย์ และการจัดสรรพื้นที่คลินิกมีความซับซ้อนและต้องอัปเดตสถานะทันทีเมื่อมีการจองหรือเปลี่ยนแปลง เพื่อป้องกันการจองซ้ำซ้อนระหว่างนักศึกษาและเจ้าหน้าที่',
      en: 'Coordinating dental unit reservations, instructor schedules, and clinic floor allocations required instant state synchronization and strict business rules to prevent double-booking.',
    },
    solution: {
      th: 'พัฒนา Frontend ด้วย Next.js 15 + React 19 + React Query เชื่อมต่อ Express + Prisma + PostgreSQL และ Socket.IO สำหรับอัปเดตข้อมูลแบบเรียลไทม์ พร้อม Unified User Profile Service และระบบค้นหารหัสอ้างอิง BK-XXXXXX',
      en: 'Engineered a Next.js 15 + React Query frontend paired with an Express, Prisma, PostgreSQL, and Socket.IO backend, unified reference formatting (BK-XXXXXX), and a dedicated user-service profile adapter.',
    },
    architectureHighlights: [
      {
        th: 'แยก Architecture ออกเป็น Frontend (Next.js 15), Backend API (Express + Prisma) และ User Service พร้อมเอกสาร API/Data Model/Business Rules ครบถ้วน',
        en: 'Modularized into Frontend (Next.js 15), Backend API (Express + Prisma), and User Service with comprehensive API, data-model, and business-rule documentation.',
      },
      {
        th: 'ซิงก์สถานะตารางและการจองยูนิตแบบ Real-time ผ่าน Socket.IO พร้อมระบบแจ้งเตือนและสคริปต์ Cron/Seed สำหรับงานประจำ',
        en: 'Real-time reservation updates via Socket.IO alongside scheduled cron tasks, rate limiting, and structured Winston logging.',
      },
      {
        th: 'มีชุดทดสอบทั้ง Unit/Integration และ End-to-End ด้วย Playwright รวมถึงการ Deploy ผ่าน Docker Compose',
        en: 'Backed by automated backend test runners, Playwright E2E tests, and production-ready Docker Compose configuration.',
      },
    ],
    impactMetrics: [
      {
        value: 'Real-time',
        label: { th: 'ซิงก์สถานะยูนิตผ่าน Socket.IO', en: 'Live Socket.IO Sync' },
      },
      {
        value: '3 Services',
        label: { th: 'Frontend, API & User Service', en: 'Modular Service Architecture' },
      },
      {
        value: 'E2E Tested',
        label: { th: 'ทดสอบด้วย Playwright & Suite', en: 'Playwright & Automated Tests' },
      },
    ],
    category: 'fullstack',
    techStack: [
      'Next.js 15',
      'React 19',
      'TypeScript',
      'Express',
      'Prisma',
      'PostgreSQL',
      'Socket.IO',
      'Playwright',
      'Docker',
    ],
    featured: true,
    year: '2026',
    role: {
      th: 'Full-Stack Developer & System Architect',
      en: 'Full-Stack Developer & System Architect',
    },
    previewKind: 'dashboard',
  },
  {
    slug: 'petdoc-emr',
    title: 'PetDoc — Veterinary EMR & POS',
    tagline: {
      th: 'ระบบเวชระเบียนและบริหารจัดการคลินิกสัตวแพทย์ (B2B SaaS) พร้อม DICOM Viewer และจอ POS ลูกค้า',
      en: 'Veterinary clinic EMR & POS management platform with built-in DICOM viewer and RBAC.',
    },
    summary: {
      th: 'เว็บแอปพลิเคชันบริหารคลินิกและโรงพยาบาลสัตว์ รองรับสิทธิ์การทำงานแยกตามบทบาท (Admin, สัตวแพทย์, การเงิน) พร้อมระบบดูภาพเอกซเรย์ DICOM, ออกเอกสาร PDF และหน้าจอแสดงผลลูกค้า',
      en: 'B2B SaaS veterinary EMR platform supporting Admin, Veterinarian, and Cashier workflows, featuring a built-in DICOM X-ray parser, PDF export, and customer-facing POS display.',
    },
    problem: {
      th: 'คลินิกสัตวแพทย์ต้องการระบบเดียวที่เชื่อมงานตรวจรักษา ภาพถ่ายรังสี (DICOM) และการคิดเงินเข้าด้วยกันอย่างปลอดภัย โดยต้องรองรับการทำงานหลายบทบาทและตรวจสอบการตั้งค่าก่อนเปิดบริการได้',
      en: 'Veterinary clinics needed a unified system connecting clinical treatment records, DICOM imaging, and POS billing with strict role separation and reliable containerized deployment.',
    },
    solution: {
      th: 'สร้างด้วย Next.js 16 + Tailwind CSS 4 และ Express + Prisma + PostgreSQL โดยออกแบบระบบ Fail-Fast Startup Validation ด้วย Zod และแยกชุดทดสอบความปลอดภัยของ POS และ API',
      en: 'Built on Next.js 16 and Express + Prisma + PostgreSQL with fail-fast Zod startup environment validation, role-based access control, and dedicated POS safety unit tests.',
    },
    architectureHighlights: [
      {
        th: 'รองรับการอ่านไฟล์ภาพทางการแพทย์ DICOM (`dicom-parser`) และสร้างรายงานสรุป PDF (`jsPDF`) ในหน้าเว็บ',
        en: 'Integrated client-side medical imaging support via `dicom-parser` and automated PDF generation via `jsPDF`.',
      },
      {
        th: 'Backend ใช้ Zod ตรวจสอบ Environment Variables ทันทีที่ Startup (Fail-Fast) พร้อม Helmet, Rate Limiter และ JWT Auth',
        en: 'Enforced fail-fast Zod environment validation on backend startup alongside Helmet, rate limiting, and JWT authentication.',
      },
      {
        th: 'เขียนชุดทดสอบ Jest + Supertest + Node unit test (`pos-safety`) และจัดทำ Multi-stage Docker Compose',
        en: 'Verified with Jest, Supertest, React Testing Library, and `pos-safety` tests, packaged with multi-stage Docker Compose.',
      },
    ],
    impactMetrics: [
      {
        value: '3 Roles',
        label: { th: 'Admin / Vet / Cashier RBAC', en: 'Role-Based Clinic Workflows' },
      },
      {
        value: 'DICOM + POS',
        label: { th: 'ดูฟิล์มเอกซเรย์และจอลูกค้า', en: 'Medical Viewer & POS Display' },
      },
      {
        value: 'Fail-Fast',
        label: { th: 'Zod Startup Check & Docker', en: 'Zod Env Guard & Dockerized' },
      },
    ],
    category: 'fullstack',
    techStack: [
      'Next.js 16',
      'React 19',
      'Tailwind CSS 4',
      'Express',
      'Prisma',
      'PostgreSQL',
      'Zod',
      'DICOM Parser',
      'Docker',
    ],
    featured: true,
    year: '2026',
    role: {
      th: 'Lead Full-Stack Developer',
      en: 'Lead Full-Stack Developer',
    },
    repoUrl: 'https://github.com/jakkapatintarat/PetDoc',
    previewKind: 'commerce',
  },
  {
    slug: 'slip-verify',
    title: 'Slip Verification Microservices',
    tagline: {
      th: 'ระบบตรวจสอบสลิปโอนเงินอัตโนมัติด้วย AI OCR, WeChatQRCode และสถาปัตยกรรม Microservices',
      en: 'Automated Thai e-Slip & PromptPay verification microservices powered by AI OCR and WeChatQRCode.',
    },
    summary: {
      th: 'ระบบสร้าง PromptPay QR และตรวจสอบสลิปโอนเงินอัตโนมัติ แยกบริการเป็น NestJS API Gateway, FastAPI AI OCR Service (รองรับ GPU), PostgreSQL, Redis และ MinIO Object Storage',
      en: 'PromptPay order generation and automated e-Slip verification suite combining a NestJS API Gateway, GPU-ready FastAPI OCR engine, PostgreSQL, Redis, and MinIO storage.',
    },
    problem: {
      th: 'การตรวจสอบสลิปโอนเงินด้วยคนเกิดคอขวดและเสี่ยงต่อสลิปปลอมหรือสลิปซ้ำ ขณะเดียวกันสลิปแต่ละธนาคารมีรูปแบบ QR และข้อความวันที่/เวลาแตกต่างกัน',
      en: 'Manual slip checking creates operational bottlenecks and fraud risk, while bank slips vary in QR density, image quality, and date/time formatting.',
    },
    solution: {
      th: 'ออกแบบ Microservices แยก NestJS Gateway (จัดการ Order, PromptPay QR, Rate Limit, WebSocket) ออกจาก Python FastAPI OCR Service ที่ผสาน OpenCV WeChatQRCode + pyzbar + EasyOCR พร้อมตรวจสอบวัน/เวลาเต็มรูปแบบ',
      en: 'Separated a NestJS Gateway (orders, PromptPay payloads, throttling, WebSockets) from a Python FastAPI OCR engine combining OpenCV WeChatQRCode, pyzbar, and EasyOCR with full date/time validation.',
    },
    architectureHighlights: [
      {
        th: 'ผสาน WeChatQRCode + pyzbar + EasyOCR พร้อมโปรไฟล์ `docker-compose.gpu.yml` สำหรับเร่งความเร็วประมวลผลภาพบน GPU',
        en: 'Combined WeChatQRCode, pyzbar, and EasyOCR with a dedicated GPU Docker Compose profile for accelerated inference.',
      },
      {
        th: 'จัดเก็บไฟล์สลิปผ่าน MinIO, ใช้ Redis จัดการคิว/สถานะ และส่งผลตรวจสอบแบบ Real-time ผ่าน WebSockets',
        en: 'Stored slip artifacts in MinIO object storage, coordinated state via Redis, and streamed verification events over WebSockets.',
      },
      {
        th: 'มีเครื่องมือ `benchmark-tool` แยกสำหรับทดสอบประสิทธิภาพและความแม่นยำของ OCR Pipeline',
        en: 'Includes a dedicated `benchmark-tool` and `API_DOCS.md` to measure OCR pipeline latency and recognition accuracy.',
      },
    ],
    impactMetrics: [
      {
        value: 'Microservices',
        label: { th: 'NestJS Gateway + FastAPI OCR', en: 'NestJS + FastAPI Engine' },
      },
      {
        value: 'QR + OCR',
        label: { th: 'WeChatQRCode & EasyOCR', en: 'Multi-Stage Slip Validation' },
      },
      {
        value: 'GPU Ready',
        label: { th: 'รองรับ Docker GPU & Benchmark', en: 'GPU Profile & Benchmark Tool' },
      },
    ],
    category: 'backend',
    techStack: [
      'NestJS',
      'TypeScript',
      'FastAPI',
      'Python',
      'OpenCV',
      'EasyOCR',
      'PostgreSQL',
      'Redis',
      'MinIO',
      'Docker',
    ],
    featured: true,
    year: '2026',
    role: {
      th: 'Backend & AI Systems Engineer',
      en: 'Backend & AI Systems Engineer',
    },
    repoUrl: 'https://github.com/standupmeeting/slip-verify',
    previewKind: 'architecture',
  },
  {
    slug: 'flowguard-pwa',
    title: 'FlowGuard — Cashflow & Debt PWA',
    tagline: {
      th: 'PWA จัดการกระแสเงินสดรายวันและนับถอยหลังปลดหนี้ ตอบคำถามทางการเงินในเวลาไม่ถึง 3 วินาที',
      en: 'Offline-first personal cashflow and debt countdown PWA designed for sub-3-second daily clarity.',
    },
    summary: {
      th: 'Progressive Web App ที่คำนวณ "Safe-to-Spend ต่อวัน" และ "งวดหนี้ที่เหลือจนเป็นไท" ทันทีที่เปิดหน้าจอ พร้อมระบบเก็บข้อมูลแบบ Offline-first บน IndexedDB และรองรับการซิงก์กับ Supabase/Prisma',
      en: 'Progressive Web App computing daily Safe-to-Spend budgets and debt payoff countdowns at a glance, backed by offline-first IndexedDB persistence and Supabase/Prisma data models.',
    },
    problem: {
      th: 'แอปบันทึกรายรับรายจ่ายทั่วไปมีขั้นตอนซับซ้อนเกินไป ทำให้ผู้ใช้ยังกังวลว่า "วันนี้ใช้เงินได้อีกเท่าไหร่" และ "เหลือหนี้อีกกี่งวด" โดยไม่เห็นคำตอบทันที',
      en: 'Traditional expense trackers bury users in forms without immediately answering how much is safe to spend today or how many debt installments remain.',
    },
    solution: {
      th: 'ออกแบบ UX แบบ Single-Screen Hero (`SafeToSpendHero` & Debt Countdown) ด้วย Next.js 16 + React 19 + shadcn/ui + Zustand และเก็บข้อมูลใน IndexedDB (`idb-keyval`) เพื่อเปิดใช้งานได้ทันทีแม้ไม่มีอินเทอร์เน็ต',
      en: 'Crafted a focused SafeToSpendHero and debt countdown interface using Next.js 16, shadcn/ui, Zustand, and IndexedDB (`idb-keyval`) for instant offline-capable interactions.',
    },
    architectureHighlights: [
      {
        th: 'ออกแบบสถาปัตยกรรมและ Product Spec ครบ 8 เอกสาร (Overview, Architecture, Data Models, Business Logic, UI/UX)',
        en: 'Structured with an 8-part product and architecture specification covering domain rules, persistence, and UI/UX guidelines.',
      },
      {
        th: 'ใช้ Zod v4 + Zustand จัดการ State และ Validation อย่างเข้มงวด พร้อม Schema บน Prisma & Supabase',
        en: 'Strictly validated financial calculations with Zod v4 and Zustand alongside Prisma and Supabase schemas.',
      },
      {
        th: 'ทดสอบ Business Logic และ Component ด้วย Vitest + React Testing Library',
        en: 'Covered core financial calculations and UI behaviors with Vitest and React Testing Library.',
      },
    ],
    impactMetrics: [
      {
        value: '< 3 sec',
        label: { th: 'ออกแบบให้อ่านงบวันนี้ได้ทันที', en: 'Instant Daily Budget Clarity' },
      },
      {
        value: 'Offline-First',
        label: { th: 'PWA + IndexedDB Persistence', en: 'PWA + IndexedDB Storage' },
      },
      {
        value: 'Vitest',
        label: { th: 'Automated Unit & UI Tests', en: 'Automated Unit & UI Tests' },
      },
    ],
    category: 'frontend',
    techStack: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Tailwind CSS 4',
      'shadcn/ui',
      'Zustand',
      'IndexedDB',
      'Supabase',
      'Prisma',
      'Vitest',
    ],
    featured: true,
    year: '2026',
    role: {
      th: 'Product Engineer & Architect',
      en: 'Product Engineer & Architect',
    },
    repoUrl: 'https://github.com/jakkapatintarat/FlowGuard',
    previewKind: 'dashboard',
  },
  {
    slug: 'postgrad-evaluation',
    title: 'PSU Postgrad Evaluation System',
    tagline: {
      th: 'ระบบประเมินผลคลินิกและสัมมนาสำหรับนักศึกษาบัณฑิตศึกษา เชื่อมมาตรฐาน CLO/PLO',
      en: 'Clinical and academic evaluation platform for postgraduate dentistry students mapped to CLO/PLO.',
    },
    summary: {
      th: 'แพลตฟอร์มประเมินผลหัตถการคลินิกและสัมมนาแยกพอร์ทัลสำหรับอาจารย์และนักศึกษา พร้อมรายงานสรุปผู้บริหาร รองรับ PSU Passport (OIDC) และ Prisma 7 PostgreSQL Adapter',
      en: 'Dual-portal evaluation platform for instructors and postgraduate students assessing clinical cases and seminars against CLO/PLO standards with PSU Passport OIDC.',
    },
    problem: {
      th: 'การประเมินผลนักศึกษาบัณฑิตศึกษาต้องเชื่อมโยงคะแนนภาคปฏิบัติ (Case Evaluation) และการสัมมนาเข้ากับผลลัพธ์การเรียนรู้ระดับหลักสูตร (CLO/PLO) และตรวจสอบสิทธิ์หลายระดับอย่างรัดกุม',
      en: 'Postgraduate clinical grading required mapping case evaluations and seminars directly to curriculum CLO/PLO outcomes with strict multi-role permissions.',
    },
    solution: {
      th: 'พัฒนาด้วย Next.js 16 (App Router), React 19, Tailwind CSS 4, Radix UI, Prisma 7 (`@prisma/adapter-pg`) และ NextAuth เชื่อมต่อ PSU Passport OAuth/OIDC',
      en: 'Built with Next.js 16 App Router, React 19, Tailwind CSS 4, Radix UI, Prisma 7 PostgreSQL adapter, and NextAuth integrated with PSU Passport OIDC.',
    },
    architectureHighlights: [
      {
        th: 'มีพอร์ทัลแยกชัดเจน (`/instructor/*` และ `/student/*`) พร้อม Permission Matrix และรายงาน Audit ของระบบ',
        en: 'Clean separation between Instructor and Student portals backed by an explicit permission matrix and audit reporting.',
      },
      {
        th: 'รองรับการทดสอบอัตโนมัติด้วย Vitest และสคริปต์ Seed ข้อมูลสำหรับสภาพแวดล้อม Dev/Prod',
        en: 'Tested with Vitest and equipped with separate development and production seeding pipelines.',
      },
    ],
    impactMetrics: [
      {
        value: 'CLO / PLO',
        label: { th: 'เชื่อมเกณฑ์ประเมินระดับหลักสูตร', en: 'Outcome-Based Evaluation' },
      },
      {
        value: 'OIDC SSO',
        label: { th: 'ยืนยันตัวตนผ่าน PSU Passport', en: 'PSU Passport Integration' },
      },
      {
        value: 'Prisma 7',
        label: { th: 'PostgreSQL Adapter & Vitest', en: 'PostgreSQL Adapter & Vitest' },
      },
    ],
    category: 'fullstack',
    techStack: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Tailwind CSS 4',
      'Prisma 7',
      'PostgreSQL',
      'NextAuth',
      'Vitest',
    ],
    featured: false,
    year: '2026',
    role: {
      th: 'Full-Stack Developer',
      en: 'Full-Stack Developer',
    },
    previewKind: 'dashboard',
  },
  {
    slug: 'e-student-platform',
    title: 'e-Student Academic Portal',
    tagline: {
      th: 'ระบบบริหารจัดการข้อมูลนักศึกษาปริญญาตรี คณะทันตแพทยศาสตร์ ม.อ. พร้อม Keycloak SSO และ Prometheus',
      en: 'Undergraduate student management platform featuring Keycloak SSO, Redis caching, and Prometheus monitoring.',
    },
    summary: {
      th: 'ระบบจัดการประวัตินักศึกษา การนำเข้า/ส่งออกข้อมูล Excel, แดชบอร์ดสถิติ, ระบบยืนยันตัวตนผ่าน Keycloak SSO และโครงสร้าง Monitoring + Auto Backup สำหรับ Production',
      en: 'Institutional student portal handling academic records, ExcelJS reporting, interactive dashboards, Keycloak JWKS authentication, and automated DB backup workflows.',
    },
    problem: {
      th: 'UI เดิมมีความซ้ำซ้อนระหว่าง Tab และ Filter รวมถึงข้อมูล Noise ในตาราง และต้องการยกระดับความปลอดภัย API, การแคชข้อมูล และการเฝ้าระวังระบบใน Production',
      en: 'The legacy UI suffered from redundant tabs/filters and visual noise while the backend required stronger SSO token validation, caching, and production observability.',
    },
    solution: {
      th: 'ออกแบบ UX/UI Spec ใหม่ (`frontend-renew` ด้วย Next.js 15 + NextAuth) เชื่อมต่อ Express Backend ที่เสริม Redis, JWKS Verification, Swagger Docs และ `express-prometheus-middleware`',
      en: 'Redesigned the UI in `frontend-renew` (Next.js 15 + NextAuth) connected to an Express backend hardened with Redis, JWKS verification, Swagger API docs, and Prometheus metrics.',
    },
    architectureHighlights: [
      {
        th: 'วางระบบ Monitoring ด้วย `express-prometheus-middleware` และ Stack สังเกตการณ์ในโฟลเดอร์ `monitoring/`',
        en: 'Instrumented API telemetry with `express-prometheus-middleware` and containerized monitoring dashboards.',
      },
      {
        th: 'มีสคริปต์ `backup-database.sh` และ Nginx Config พร้อมใช้งานบน Production',
        en: 'Includes automated nightly PostgreSQL backup scripts (`backup-database.sh`) and Nginx reverse-proxy configuration.',
      },
    ],
    impactMetrics: [
      {
        value: 'Keycloak SSO',
        label: { th: 'NextAuth + JWKS Verification', en: 'NextAuth + JWKS Verification' },
      },
      {
        value: 'Redis + Prom',
        label: { th: 'Caching & Prometheus Metrics', en: 'Caching & Prometheus Metrics' },
      },
      {
        value: 'Auto Backup',
        label: { th: 'Cron Script สำรองข้อมูลอัตโนมัติ', en: 'Automated Nightly DB Backup' },
      },
    ],
    category: 'fullstack',
    techStack: [
      'Next.js 15',
      'TypeScript',
      'Express',
      'Prisma',
      'PostgreSQL',
      'Redis',
      'Keycloak',
      'Prometheus',
      'Docker',
    ],
    featured: false,
    year: '2026',
    role: {
      th: 'Full-Stack & DevOps Developer',
      en: 'Full-Stack & DevOps Developer',
    },
    previewKind: 'commerce',
  },
  {
    slug: 'tiktok-affiliate-bot',
    title: 'TikTok Affiliate AI Automation',
    tagline: {
      th: 'ระบบสร้างวิดีโอคอนเทนต์ด้วย Google GenAI และคิวโพสต์อัตโนมัติผ่าน Playwright + Chrome Extension',
      en: 'AI video creation pipeline powered by Google GenAI paired with Playwright task queues and a Chrome Extension.',
    },
    summary: {
      th: 'แพลตฟอร์ม Automation แบบครบวงจรสำหรับสาย Affiliate ตั้งแต่สร้างสคริปต์ เสียงพากย์ ซับไตเติล AI และวิดีโอด้วย Google GenAI (Veo) ไปจนถึงคิวโพสต์และ Chrome Side-Panel Extension',
      en: 'End-to-end content automation suite generating scripts, voiceovers, AI subtitles, and videos with Google GenAI, paired with a FastAPI queue and Playwright/Chrome extension workflow.',
    },
    problem: {
      th: 'การผลิตวิดีโอรีวิวสินค้าและจัดการหลายบัญชี/คิวโพสต์ต้องทำซ้ำหลายขั้นตอน ตั้งแต่เขียนบท ตัดต่อซับไตเติล จนถึงอัปโหลดและรักษา Session การล็อกอิน',
      en: 'Producing affiliate product videos and scheduling posts across sessions required repetitive scripting, video editing, subtitling, and browser session management.',
    },
    solution: {
      th: 'สร้าง Backend ด้วย FastAPI (Multi-user JWT Auth) เชื่อม Google GenAI SDK, MoviePy/FFmpeg, Playwright Stealth สำหรับจัดการ Session และพัฒนา Chrome Side-Panel Extension ควบคู่กัน',
      en: 'Built a FastAPI backend with per-user JWT auth integrating Google GenAI, MoviePy/FFmpeg video rendering, Playwright Stealth session persistence, and a companion Chrome Side-Panel Extension.',
    },
    architectureHighlights: [
      {
        th: 'แยกระบบ AI Subtitle Engine (`ai_subtitle/`), Video Pipeline และ Browser Automation Worker ออกจากกันเป็นสัดส่วน',
        en: 'Modularized AI subtitle generation, media rendering (`moviepy`/`imageio-ffmpeg`), and Playwright browser automation workers.',
      },
      {
        th: 'รองรับการแยก API Key และ Session การล็อกอินเป็นรายผู้ใช้ พร้อม Queue Manager ในระบบ',
        en: 'Supports isolated per-user API keys, persistent QR session profiles, and queued background publishing tasks.',
      },
    ],
    impactMetrics: [
      {
        value: 'End-to-End AI',
        label: { th: 'Script → Subtitle → Video', en: 'Script → Subtitle → Video' },
      },
      {
        value: 'FastAPI',
        label: { th: 'JWT Multi-User Task Queue', en: 'JWT Multi-User Task Queue' },
      },
      {
        value: 'Chrome Ext',
        label: { th: 'Side-Panel Extension ควบคุมงาน', en: 'Side-Panel Companion UI' },
      },
    ],
    category: 'systems',
    techStack: [
      'Python',
      'FastAPI',
      'Google GenAI',
      'Playwright',
      'MoviePy / FFmpeg',
      'Chrome Extension',
      'JWT',
      'Docker',
    ],
    featured: false,
    year: '2026',
    role: {
      th: 'Creator & Automation Engineer',
      en: 'Creator & Automation Engineer',
    },
    repoUrl: 'https://github.com/jakkapatintarat/TikTok-Affiliate-Bot',
    previewKind: 'ai-workflow',
  },
  {
    slug: 'dent-auth-devsecops',
    title: 'Dent-Auth IAM & DevSecOps Suite',
    tagline: {
      th: 'พอร์ทัลจัดการบัญชี Keycloak SSO และชุดโครงสร้างพื้นฐาน Docker, Nginx, DB Replication & Kubernetes',
      en: 'Keycloak IAM admin portal and DevSecOps suite covering Docker, Nginx, DB replication, and Kubernetes.',
    },
    summary: {
      th: 'ชุดเครื่องมือและระบบโครงสร้างพื้นฐานขององค์กร ประกอบด้วย Dent-Auth Admin Portal (ซิงก์บัญชี 660+ บุคลากรเข้า Keycloak), Custom Keycloak Theme (`login-dent`), Nginx Templates, Database Replication และ Kubernetes Manifests',
      en: 'Institutional identity and infrastructure suite spanning the Dent-Auth Admin Portal (syncing 660+ personnel records with Keycloak), custom SSO themes, Nginx templates, DB replication, and K8s manifests.',
    },
    problem: {
      th: 'การสร้างและดูแลบัญชีผู้ใช้งานกว่า 660 คนใน Keycloak Admin Console ด้วยตนเองเสี่ยงต่อความผิดพลาด ขณะเดียวกันบริการหลายตัวต้องใช้มาตรฐาน Reverse Proxy, SSL และ Database Replication ร่วมกัน',
      en: 'Manually managing 660+ staff accounts in Keycloak was error-prone, while multiple internal apps required standardized SSL reverse proxying, DB replication, and container orchestration.',
    },
    solution: {
      th: 'พัฒนา Dent-Auth Admin Portal ด้วย Next.js 15 แบบ Clean Architecture (มี Unit Test ชั้น Domain) เชื่อม Keycloak Admin REST API กับ Internal Personnel API พร้อมจัดทำ Repo มาตรฐานสำหรับ `login-dent`, `nginx-template`, `database-replication` และ `devsecops`',
      en: 'Engineered Dent-Auth Admin Portal in Next.js 15 using Clean Architecture and domain tests to sync Keycloak with the Internal Personnel API, alongside standardized repos for SSO theming, Nginx, DB replication, and K8s.',
    },
    architectureHighlights: [
      {
        th: 'Dent-Auth ใช้ `node --test` ทดสอบ Domain Matching (Case-Insensitive `staffId`) แยกจาก HTTP Adapter',
        en: 'Dent-Auth isolates case-insensitive `staffId` reconciliation logic in pure domain unit tests.',
      },
      {
        th: 'รวบรวม Template สำหรับ Keycloak Theme, Nginx SSL Proxy, MySQL/PostgreSQL Replication และ Kubernetes PVC/Ingress',
        en: 'Standardized production templates for custom Keycloak themes, Nginx SSL proxy headers, MySQL/PostgreSQL replication, and Kubernetes manifests.',
      },
    ],
    impactMetrics: [
      {
        value: '660+ Staff',
        label: { th: 'ซิงก์บัญชีบุคลากรเข้า Keycloak', en: 'Automated IAM Personnel Sync' },
      },
      {
        value: 'Keycloak + K8s',
        label: { th: 'SSO, Nginx & Container Infra', en: 'SSO, Nginx & Container Infra' },
      },
      {
        value: 'Clean Arch',
        label: { th: 'Domain-Tested Admin Portal', en: 'Domain-Tested Admin Portal' },
      },
    ],
    category: 'systems',
    techStack: [
      'Next.js 15',
      'TypeScript',
      'Keycloak IAM',
      'Nginx',
      'Docker',
      'Kubernetes',
      'PostgreSQL / MySQL Replication',
    ],
    featured: false,
    year: '2026',
    role: {
      th: 'DevSecOps & Systems Engineer',
      en: 'DevSecOps & Systems Engineer',
    },
    previewKind: 'terminal',
  },
];

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    id: 'frontend',
    title: {
      th: 'Frontend & Web Applications',
      en: 'Frontend & Web Applications',
    },
    description: {
      th: 'พัฒนาเว็บแอปพลิเคชันและ PWA ที่ทันสมัย รองรับ Responsive และ Type-Safety',
      en: 'Modern, responsive, strictly typed web applications and PWAs.',
    },
    skills: [
      'TypeScript',
      'Next.js (15 / 16 App Router)',
      'React 19',
      'Tailwind CSS (v3 / v4)',
      'Radix UI / shadcn/ui',
      'React Query & Zustand',
      'Playwright & Vitest',
    ],
  },
  {
    id: 'backend',
    title: {
      th: 'Backend, APIs & Authentication',
      en: 'Backend, APIs & Authentication',
    },
    description: {
      th: 'ออกแบบ REST API, Microservices, Real-time WebSockets และระบบ SSO',
      en: 'REST APIs, microservices, real-time WebSockets, and enterprise SSO.',
    },
    skills: [
      'Node.js & Express',
      'NestJS',
      'Python & FastAPI',
      'Prisma ORM',
      'Socket.IO & WebSockets',
      'Keycloak (OIDC / JWKS)',
      'Zod & REST API Design',
    ],
  },
  {
    id: 'data-infra',
    title: {
      th: 'Database, Storage & DevSecOps',
      en: 'Database, Storage & DevSecOps',
    },
    description: {
      th: 'จัดการฐานข้อมูล, Caching, Object Storage และระบบ Containerized Deployment',
      en: 'Relational databases, caching, object storage, and containerized infrastructure.',
    },
    skills: [
      'PostgreSQL (incl. Replication)',
      'MySQL',
      'Redis',
      'Supabase',
      'MinIO Object Storage',
      'Docker & Docker Compose',
      'Nginx & Kubernetes',
    ],
  },
  {
    id: 'architecture',
    title: {
      th: 'Architecture, AI & Automation',
      en: 'Architecture, AI & Automation',
    },
    description: {
      th: 'วางโครงสร้าง Clean Architecture, ระบบ AI/OCR, Automation และ Telemetry',
      en: 'Clean Architecture boundaries, AI/OCR pipelines, browser automation, and telemetry.',
    },
    skills: [
      'Clean Architecture & DDD',
      'Microservices & API Gateway',
      'OpenCV / WeChatQRCode / EasyOCR',
      'Google GenAI & Playwright',
      'Prometheus & Monitoring',
      'Google Apps Script (IRIMS)',
      'Jest / Vitest / Supertest',
    ],
  },
];

export const WORK_EXPERIENCES: readonly ExperienceItem[] = [
  {
    id: 'exp-psu-dent',
    role: {
      th: 'Full-Stack Developer & Systems Architect',
      en: 'Full-Stack Developer & Systems Architect',
    },
    company: 'Faculty of Dentistry, Prince of Songkla University (คณะทันตแพทยศาสตร์ ม.อ.)',
    period: {
      th: '2024 – ปัจจุบัน',
      en: '2024 – Present',
    },
    location: {
      th: 'สงขลา, ประเทศไทย',
      en: 'Songkhla, Thailand',
    },
    summary: {
      th: 'ออกแบบ พัฒนา และดูแลระบบซอฟต์แวร์หลักและโครงสร้างพื้นฐานดิจิทัลของคณะฯ แบบครบวงจร',
      en: 'Architected, developed, and operated core clinical, academic, identity, and DevSecOps platforms.',
    },
    highlights: [
      {
        th: 'พัฒนาระบบหลักระดับองค์กร ได้แก่ Dent Unit 2026 (จองยูนิตทันตกรรม Real-time), e-Student, Postgrad Evaluation (ประเมินผลคลินิก CLO/PLO), Dent-Auth Admin Portal และ IRIMS (Google Apps Script)',
        en: 'Delivered core institutional platforms including Dent Unit 2026 (real-time dental booking), e-Student, Postgrad Evaluation (CLO/PLO clinical assessment), Dent-Auth Admin Portal, and IRIMS.',
      },
      {
        th: 'วางโครงสร้าง Keycloak SSO (login-dent), Nginx Reverse Proxy, PostgreSQL/MySQL Replication, Docker/Kubernetes Deployment, Prometheus Monitoring และสคริปต์สำรองข้อมูลอัตโนมัติ',
        en: 'Managed Keycloak SSO theming, Nginx SSL reverse proxies, database replication, Docker/Kubernetes deployments, Prometheus monitoring, and automated backup pipelines.',
      },
    ],
    techStack: ['Next.js', 'TypeScript', 'Express', 'Prisma', 'PostgreSQL', 'Keycloak', 'Docker', 'Kubernetes'],
  },
  {
    id: 'exp-freelance',
    role: {
      th: 'นักพัฒนาซอฟต์แวร์อิสระ (Freelance Full-Stack Developer)',
      en: 'Freelance Full-Stack Developer',
    },
    company: 'Freelance',
    period: {
      th: '2024 – ปัจจุบัน',
      en: '2024 – Present',
    },
    location: {
      th: 'Remote',
      en: 'Remote',
    },
    summary: {
      th: 'รับพัฒนาซอฟต์แวร์และเว็บแอปพลิเคชันแบบครบวงจร ทั้งระบบ B2B SaaS, ระบบ AI ประมวลผลภาพ, PWA และระบบ Automation ตามโจทย์ลูกค้า',
      en: 'Delivered end-to-end freelance software solutions including B2B SaaS platforms, AI/OCR verification microservices, offline-first PWAs, and automation tools.',
    },
    highlights: [
      {
        th: 'พัฒนา PetDoc (ระบบบริหารคลินิกสัตวแพทย์พร้อม DICOM Viewer & POS) และ FlowGuard (PWA จัดการกระแสเงินสดรายวันแบบ Offline-first)',
        en: 'Built PetDoc (veterinary clinic EMR & POS with DICOM viewer) and FlowGuard (offline-first personal cashflow & debt countdown PWA).',
      },
      {
        th: 'สร้างระบบ Slip Verification Microservices (NestJS + FastAPI + WeChatQRCode/EasyOCR + MinIO) และ TikTok Affiliate AI Automation (Google GenAI + Playwright + Chrome Extension)',
        en: 'Engineered Slip Verification Microservices (NestJS + FastAPI + WeChatQRCode/EasyOCR + MinIO) and TikTok Affiliate AI Automation (Google GenAI + Playwright + Chrome Extension).',
      },
    ],
    techStack: ['Next.js', 'NestJS', 'FastAPI', 'Python', 'OpenCV', 'Supabase', 'Redis', 'MinIO', 'Docker'],
  },
  {
    id: 'exp-coconut-soft',
    role: {
      th: 'นักศึกษาฝึกงาน (Software Developer Intern)',
      en: 'Software Developer Intern',
    },
    company: 'Coconut Soft Creation Co., Ltd.',
    period: {
      th: '2023 – 2024',
      en: '2023 – 2024',
    },
    location: {
      th: 'ประเทศไทย',
      en: 'Thailand',
    },
    summary: {
      th: 'ฝึกงานด้านการพัฒนาซอฟต์แวร์และเว็บแอปพลิเคชันร่วมกับทีมพัฒนาซอฟต์แวร์มืออาชีพ',
      en: 'Completed a software engineering internship collaborating with a professional product development team.',
    },
    highlights: [
      {
        th: 'ร่วมพัฒนาและทดสอบฟีเจอร์เว็บแอปพลิเคชันทั้งฝั่ง Frontend และ Backend ตามมาตรฐานการทำงานของทีม',
        en: 'Contributed to building and testing frontend and backend web application features following team engineering standards.',
      },
      {
        th: 'เรียนรู้กระบวนการทำงานจริงตั้งแต่การใช้ Git Workflow, การเชื่อมต่อ API/ฐานข้อมูล จนถึงการแก้ไขปัญหาในระบบ',
        en: 'Gained hands-on experience in Git workflows, API & database integration, and collaborative debugging.',
      },
    ],
    techStack: ['TypeScript', 'JavaScript', 'React', 'Node.js', 'REST API', 'Git'],
  },
];

// แก้ไขวุฒิการศึกษาและปีการศึกษาเพิ่มเติมได้ที่นี่
export const EDUCATION_HISTORY: readonly EducationItem[] = [
  {
    id: 'edu-bachelor',
    degree: {
      th: 'เทคโนโลยีบัณฑิต (ทล.บ.) สาขาเทคโนโลยีสารสนเทศ',
      en: 'Bachelor of Technology (B.Tech.) in Information Technology',
    },
    institution: {
      th: 'สถาบันการอาชีวศึกษาภาคใต้ 3',
      en: 'Institute of Vocational Education: Southern Region 3',
    },
    institutionUrl: 'https://www.ives3.ac.th/ives3/',
    period: '',
    details: {
      th: 'มุ่งเน้นด้าน Full-Stack Web Engineering, Software Architecture, Database Systems และ DevSecOps',
      en: 'Focused on Full-Stack Web Engineering, Software Architecture, Database Systems, and DevSecOps.',
    },
  },
];
