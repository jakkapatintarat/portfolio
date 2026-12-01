import type { ContactValidationErrorKey } from '@/domain/entities/contact';
import type { Locale } from '@/domain/entities/locale';
import type { ProjectCategory } from '@/domain/entities/project';

export interface UIDictionary {
  nav: {
    about: string;
    projects: string;
    skills: string;
    experience: string;
    contact: string;
    resume: string;
    toggleTheme: string;
    toggleLocale: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    viewProjects: string;
    viewResume: string;
    copyEmail: string;
    emailCopied: string;
    scrollHint: string;
  };
  about: {
    eyebrow: string;
    title: string;
    locationLabel: string;
    focusLabel: string;
    principlesTitle: string;
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    featuredBadge: string;
    viewCaseStudy: string;
    quickPreview: string;
    liveDemo: string;
    sourceCode: string;
    emptyTitle: string;
    emptyDescription: string;
    resetFilters: string;
    categories: Record<ProjectCategory, string>;
    modal: {
      roleLabel: string;
      yearLabel: string;
      problemTitle: string;
      solutionTitle: string;
      architectureTitle: string;
      impactTitle: string;
      stackTitle: string;
      openFullPage: string;
      close: string;
    };
    caseStudy: {
      backToProjects: string;
      relatedTitle: string;
    };
  };
  skills: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  experience: {
    eyebrow: string;
    title: string;
    subtitle: string;
    educationTitle: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    directTitle: string;
    copyEmail: string;
    emailCopied: string;
    socialTitle: string;
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitButton: string;
    submittedTitle: string;
    submittedDescription: string;
    sendAnother: string;
    errors: Record<ContactValidationErrorKey, string>;
  };
  resume: {
    backToPortfolio: string;
    printPdf: string;
    summaryTitle: string;
    experienceTitle: string;
    skillsTitle: string;
    projectsTitle: string;
    educationTitle: string;
  };
  footer: {
    builtWith: string;
    backToTop: string;
  };
  notFound: {
    code: string;
    title: string;
    description: string;
    backHome: string;
  };
}

export const UI_DICTIONARY: Record<Locale, UIDictionary> = {
  th: {
    nav: {
      about: 'เกี่ยวกับ',
      projects: 'ผลงาน',
      skills: 'ทักษะ',
      experience: 'ประสบการณ์',
      contact: 'ติดต่อ',
      resume: 'เรซูเม่',
      toggleTheme: 'สลับโหมดสี',
      toggleLocale: 'Switch to English',
      openMenu: 'เปิดเมนู',
      closeMenu: 'ปิดเมนู',
    },
    hero: {
      viewProjects: 'ดูผลงานทั้งหมด',
      viewResume: 'เปิดเรซูเม่ / PDF',
      copyEmail: 'คัดลอกอีเมล',
      emailCopied: 'คัดลอกอีเมลแล้ว!',
      scrollHint: 'เลื่อนลงเพื่อดูผลงานและรายละเอียด',
    },
    about: {
      eyebrow: '01 / เกี่ยวกับผม',
      title: 'แนวคิดการทำงานและสถาปัตยกรรมซอฟต์แวร์',
      locationLabel: 'สถานที่ทำงาน',
      focusLabel: 'สิ่งที่สนใจ',
      principlesTitle: 'หลักการทางวิศวกรรมที่ยึดถือ',
    },
    projects: {
      eyebrow: '02 / ผลงานคัดสรร',
      title: 'โปรเจกต์ที่ออกแบบและส่งมอบจริง',
      subtitle: 'เลือกกรองตามหมวดหมู่หรือค้นหาจากเทคโนโลยีที่ใช้ เพื่อดูปัญหา วิธีแก้ และผลลัพธ์เชิงตัวเลข',
      searchPlaceholder: 'ค้นหาชื่อโปรเจกต์ หรือเทคโนโลยี เช่น Next.js, Go, Rust...',
      featuredBadge: 'Featured',
      viewCaseStudy: 'อ่าน Case Study',
      quickPreview: 'ดูรายละเอียด',
      liveDemo: 'เข้าชมเว็บ',
      sourceCode: 'โค้ดบน GitHub',
      emptyTitle: 'ไม่พบผลงานที่ตรงกับเงื่อนไข',
      emptyDescription: 'ลองเปลี่ยนคำค้นหาหรือรีเซ็ตตัวกรองเพื่อดูโปรเจกต์ทั้งหมด',
      resetFilters: 'แสดงทั้งหมด',
      categories: {
        all: 'ทั้งหมด',
        fullstack: 'Full-Stack',
        frontend: 'Frontend',
        backend: 'Backend',
        systems: 'Systems & CLI',
      },
      modal: {
        roleLabel: 'บทบาท',
        yearLabel: 'ปี',
        problemTitle: 'ปัญหาและโจทย์ทางเทคนิค',
        solutionTitle: 'แนวทางการแก้ไขและสถาปัตยกรรม',
        architectureTitle: 'จุดเด่นด้าน Architecture & Performance',
        impactTitle: 'ผลลัพธ์ที่วัดผลได้',
        stackTitle: 'เทคโนโลยีที่ใช้',
        openFullPage: 'เปิดหน้า Case Study เต็ม',
        close: 'ปิดหน้าต่าง',
      },
      caseStudy: {
        backToProjects: 'กลับไปหน้าผลงาน',
        relatedTitle: 'ผลงานอื่นที่เกี่ยวข้อง',
      },
    },
    skills: {
      eyebrow: '03 / ทักษะทางเทคนิค',
      title: 'เครื่องมือและเทคโนโลยีที่ใช้จริงในงาน Production',
      subtitle: 'จัดกลุ่มตามความรับผิดชอบของระบบ ตั้งแต่ User Interface จนถึง Infrastructure',
    },
    experience: {
      eyebrow: '04 / ประสบการณ์และการศึกษา',
      title: 'เส้นทางการทำงานที่ผ่านมา',
      subtitle: 'ประสบการณ์จริงในการออกแบบ พัฒนา และปรับจูนระบบร่วมกับทีมผลิตภัณฑ์',
      educationTitle: 'การศึกษา',
    },
    contact: {
      eyebrow: '05 / ติดต่อร่วมงาน',
      title: 'มาสร้างซอฟต์แวร์คุณภาพไปด้วยกัน',
      subtitle: 'เปิดรับทั้งตำแหน่ง Full-time, งานที่ปรึกษาด้านสถาปัตยกรรม หรือโปรเจกต์ที่น่าสนใจ',
      directTitle: 'ช่องทางติดต่อโดยตรง',
      copyEmail: 'คัดลอกอีเมล',
      emailCopied: 'คัดลอกเรียบร้อย!',
      socialTitle: 'ติดตามผลงานเพิ่มเติม',
      formTitle: 'ส่งข้อความถึงผม',
      nameLabel: 'ชื่อของคุณ',
      namePlaceholder: 'เช่น สมชาย ใจดี',
      emailLabel: 'อีเมลติดต่อกลับ',
      emailPlaceholder: 'you@company.com',
      subjectLabel: 'หัวข้อ',
      subjectPlaceholder: 'เช่น สนใจร่วมงานตำแหน่ง Senior Engineer',
      messageLabel: 'รายละเอียดข้อความ',
      messagePlaceholder: 'เล่าเกี่ยวกับโปรเจกต์ ตำแหน่งงาน หรือสิ่งที่อยากพูดคุย...',
      submitButton: 'เปิดร่างอีเมลเพื่อส่งข้อความ',
      submittedTitle: 'เตรียมข้อความเรียบร้อยแล้ว',
      submittedDescription: 'ระบบได้เปิดโปรแกรมอีเมลพร้อมข้อความของคุณแล้ว หรือคุณสามารถคัดลอกอีเมลด้านข้างเพื่อติดต่อโดยตรงได้ทันที',
      sendAnother: 'เขียนข้อความใหม่อีกครั้ง',
      errors: {
        name_required: 'กรุณากรอกชื่อของคุณ',
        email_invalid: 'กรุณากรอกอีเมลให้ถูกต้อง',
        subject_required: 'กรุณากรอกหัวข้อเรื่อง',
        message_too_short: 'กรุณากรอกข้อความอย่างน้อย 10 ตัวอักษร',
      },
    },
    resume: {
      backToPortfolio: 'กลับหน้า Portfolio',
      printPdf: 'พิมพ์ / บันทึกเป็น PDF',
      summaryTitle: 'สรุปประวัติ',
      experienceTitle: 'ประสบการณ์ทำงาน',
      skillsTitle: 'ทักษะทางเทคนิค',
      projectsTitle: 'ผลงานเด่น',
      educationTitle: 'การศึกษา',
    },
    footer: {
      builtWith: 'ออกแบบและพัฒนาซอฟต์แวร์ด้วยความใส่ใจในคุณภาพและประสิทธิภาพ',
      backToTop: 'กลับขึ้นด้านบน',
    },
    notFound: {
      code: '404',
      title: 'ไม่พบหน้าที่คุณต้องการ',
      description: 'ลิงก์นี้อาจถูกย้ายหรือยังไม่ได้สร้างใน Portfolio',
      backHome: 'กลับสู่หน้าหลัก',
    },
  },
  en: {
    nav: {
      about: 'About',
      projects: 'Projects',
      skills: 'Skills',
      experience: 'Experience',
      contact: 'Contact',
      resume: 'Resume',
      toggleTheme: 'Toggle color theme',
      toggleLocale: 'สลับเป็นภาษาไทย',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      viewProjects: 'Explore Projects',
      viewResume: 'View Resume / PDF',
      copyEmail: 'Copy Email',
      emailCopied: 'Email Copied!',
      scrollHint: 'Scroll to explore selected work',
    },
    about: {
      eyebrow: '01 / ABOUT',
      title: 'Engineering mindset & architectural discipline',
      locationLabel: 'Location',
      focusLabel: 'Current Focus',
      principlesTitle: 'Core Engineering Principles',
    },
    projects: {
      eyebrow: '02 / SELECTED WORK',
      title: 'Production systems & case studies',
      subtitle: 'Filter by discipline or search by technology to inspect technical constraints, architecture, and measured impact.',
      searchPlaceholder: 'Search projects or tech stack (e.g. Next.js, Go, Rust)...',
      featuredBadge: 'Featured',
      viewCaseStudy: 'Read Case Study',
      quickPreview: 'Quick Preview',
      liveDemo: 'Live Demo',
      sourceCode: 'Source Code',
      emptyTitle: 'No matching projects found',
      emptyDescription: 'Try adjusting your search query or reset filters to browse all case studies.',
      resetFilters: 'Reset Filters',
      categories: {
        all: 'All',
        fullstack: 'Full-Stack',
        frontend: 'Frontend',
        backend: 'Backend',
        systems: 'Systems & CLI',
      },
      modal: {
        roleLabel: 'Role',
        yearLabel: 'Year',
        problemTitle: 'Problem & Constraints',
        solutionTitle: 'Solution & Architecture',
        architectureTitle: 'Architecture & Performance Highlights',
        impactTitle: 'Measured Impact',
        stackTitle: 'Technology Stack',
        openFullPage: 'Open Full Case Study',
        close: 'Close modal',
      },
      caseStudy: {
        backToProjects: 'Back to all projects',
        relatedTitle: 'Related Case Studies',
      },
    },
    skills: {
      eyebrow: '03 / TECH STACK',
      title: 'Tools & technologies used in production',
      subtitle: 'Grouped by system responsibility from accessible UI primitives to distributed cloud infrastructure.',
    },
    experience: {
      eyebrow: '04 / EXPERIENCE & EDUCATION',
      title: 'Career timeline',
      subtitle: 'Building, scaling, and mentoring engineering teams across startups and enterprise platforms.',
      educationTitle: 'Education',
    },
    contact: {
      eyebrow: '05 / CONTACT',
      title: "Let's build something reliable",
      subtitle: 'Open to Senior/Staff Engineering roles, architecture advisory, and selective product collaborations.',
      directTitle: 'Direct Contact',
      copyEmail: 'Copy Email',
      emailCopied: 'Copied!',
      socialTitle: 'Elsewhere on the web',
      formTitle: 'Send a message',
      nameLabel: 'Your Name',
      namePlaceholder: 'Jane Doe',
      emailLabel: 'Email Address',
      emailPlaceholder: 'you@company.com',
      subjectLabel: 'Subject',
      subjectPlaceholder: 'Senior Engineer opportunity / Advisory',
      messageLabel: 'Message',
      messagePlaceholder: 'Share a bit about your team, timeline, or technical challenge...',
      submitButton: 'Compose Email Draft',
      submittedTitle: 'Email draft ready',
      submittedDescription: 'Your default mail client was opened with your message pre-filled. You can also copy the email address directly.',
      sendAnother: 'Write another message',
      errors: {
        name_required: 'Please enter your name.',
        email_invalid: 'Please enter a valid email address.',
        subject_required: 'Please enter a subject.',
        message_too_short: 'Please enter at least 10 characters.',
      },
    },
    resume: {
      backToPortfolio: 'Back to Portfolio',
      printPdf: 'Print / Save PDF',
      summaryTitle: 'Summary',
      experienceTitle: 'Experience',
      skillsTitle: 'Technical Skills',
      projectsTitle: 'Selected Projects',
      educationTitle: 'Education',
    },
    footer: {
      builtWith: 'Crafted with care for clean software and reliable systems.',
      backToTop: 'Back to top',
    },
    notFound: {
      code: '404',
      title: 'Page not found',
      description: 'The requested page or case study could not be found.',
      backHome: 'Back to Home',
    },
  },
};
