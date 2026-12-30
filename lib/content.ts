export const LINKEDIN_URL = "https://www.linkedin.com/in/emil-gutsan-66b223237/";
export const EMAIL = "gutsanemil@gmail.com";
export const PHONE = "+972-53-277-8723";
export const PHONE_HREF = "tel:+972532778723";
export const SITE_URL = "https://emilio-portfolio-one.vercel.app";
export const SITE_LABEL = "emilio-portfolio-one.vercel.app";
export const CV_PATH = "/Emil_Gutsan_CV.pdf";

export type Lang = "en" | "he";

const en = {
  name: "Emil Gutsan",
  headline:
    "Technical Support Engineer Tier 3 | AI-Assisted Support (ChatGPT, Claude, Gemini) | Azure & DataDog",
  tagline: ["I find the bug", "behind the bug"],
  portraitAlt: "Portrait of Emil Gutsan",
  nav: {
    label: "Main navigation",
    experience: "Experience",
    about: "About",
    skills: "Skills",
    projects: "Projects",
    contact: "Contact",
  },
  linkedinShort: "LinkedIn",
  linkedinLong: "Connect on LinkedIn",
  downloadCv: "Download CV",
  experience: {
    title: "Tier 3 at Essence Group",
    company: "Essence Group",
    location: "Herzliya",
    role: "Technical Engineer, Tier 3",
    dates: "2022-2024",
    items: [
      {
        short: "Deep-dive defect investigations",
        title: "Defect investigations",
        text: "Deep-dive technical investigations to identify and document critical software defects, bridging operations and R&D.",
      },
      {
        short: "Production monitoring in Azure and DataDog",
        title: "Production monitoring",
        text: "Azure and DataDog to follow application performance, detect anomalies proactively and improve system stability.",
      },
      {
        short: "Database optimisation",
        title: "Database optimisation",
        text: "Managed databases for large-scale customer bases, refining queries for faster data retrieval and a more responsive application.",
      },
      {
        short: "QA and fix validation",
        title: "QA and fix validation",
        text: "Validated fixes and the technical quality of software releases, contributing to a better user experience and less downtime.",
      },
    ],
  },
  about: {
    title: "About",
    paragraphs: [
      "Tier 3 Technical Support Engineer with 2 years in hi-tech at Essence Group. I find the root cause behind complex defects, monitor production with Azure and DataDog, and bridge customers, operations and R&D.",
      "I pair that with AI: ChatGPT, Claude and Gemini, every day, to investigate faster, summarise logs and tickets, and draft clear documentation. Next step: operating support bots and AI agents - currently learning Claude Code and MCP.",
      "Technical base: Python, Node.js, REST APIs, MongoDB. Looking for a Tier 3 / AI Support role in Tel Aviv-Ramat Gan. Hebrew, English, Russian.",
    ],
  },
  skills: {
    title: "Skills",
    groups: [
      { title: "Investigation", items: ["Tier 3 troubleshooting", "Root-cause analysis"] },
      { title: "Monitoring and tools", items: ["Azure", "DataDog", "JIRA", "Postman", "Swagger"] },
      { title: "AI-assisted support", items: ["ChatGPT", "Claude", "Gemini", "Prompt design"] },
      { title: "Technical base", items: ["Python", "Node.js", "REST APIs", "MongoDB"] },
    ],
    base: "Technical base: Python, Node.js, REST APIs and MongoDB, from a 640-hour bootcamp at Coding Academy.",
  },
  projects: {
    title: "Projects",
    triage: {
      title: "AI Support Triage",
      status: "In progress",
      text: "A small demo that reads a customer ticket, classifies its urgency and category, and drafts a root-cause investigation checklist.",
      note: "A personal project I am building now, not production experience.",
      exampleLabel: "Example of the intended output",
      ticketLabel: "Customer ticket",
      ticket:
        "Since last night our dashboard only shows yesterday's data. Refreshing doesn't help, and two other branches see the same thing.",
      urgencyLabel: "Urgency",
      urgency: "High",
      categoryLabel: "Category",
      category: "Data sync",
      checklistLabel: "Investigation checklist",
      checklist: [
        "Confirm the scope: which accounts, and since when",
        "Find the last successful run of the sync job",
        "Compare the API response with the database record",
        "Review monitoring for errors around the start time",
      ],
    },
    earlierTitle: "Earlier coding projects",
    earlier: [
      { title: "CorpComment", text: "Public feedback board for companies." },
      { title: "rmtDev", text: "Remote job board with filtering, sorting and pagination." },
      { title: "Word Analytics", text: "Word, character and social-post limit counter." },
    ],
  },
  contact: {
    title: "Hiring for Tier 3 or AI Support?",
    text: "LinkedIn is the fastest way to reach me. Email and phone work too.",
    email: "Email",
    phone: "Phone",
    portfolio: "Portfolio",
    formTitle: "Or send a message here",
    formEmail: "Your email",
    formMessage: "Your message",
    submit: "Send message",
    sending: "Sending...",
    success: "Message sent. Thank you!",
    failure: "The message was not sent. Please email me directly.",
  },
};

export type Content = typeof en;

const he: Content = {
  name: "Emil Gutsan",
  headline:
    "מהנדס תמיכה טכנית Tier 3 | תמיכה בשילוב AI (ChatGPT, Claude, Gemini) | Azure & DataDog",
  tagline: ["אני מוצא את הבאג", "שמאחורי הבאג"],
  portraitAlt: "תמונה של Emil Gutsan",
  nav: {
    label: "ניווט ראשי",
    experience: "ניסיון",
    about: "אודות",
    skills: "כישורים",
    projects: "פרויקטים",
    contact: "יצירת קשר",
  },
  linkedinShort: "LinkedIn",
  linkedinLong: "דברו איתי בלינקדאין",
  downloadCv: "הורדת קורות חיים",
  experience: {
    title: "Tier 3 ב-⁠Essence Group",
    company: "Essence Group",
    location: "הרצליה",
    role: "מהנדס טכני, Tier 3",
    dates: "2022-2024",
    items: [
      {
        short: "חקירת תקלות לעומק",
        title: "חקירת תקלות",
        text: "חקירות טכניות מעמיקות לאיתור ולתיעוד של תקלות תוכנה קריטיות, כגשר בין התפעול ל-⁠R&D.",
      },
      {
        short: "ניטור פרודקשן ב-⁠Azure וב-⁠DataDog",
        title: "ניטור פרודקשן",
        text: "מעקב אחר ביצועי האפליקציה ב-⁠Azure וב-⁠DataDog, זיהוי יזום של חריגות ושיפור יציבות המערכת.",
      },
      {
        short: "אופטימיזציה של מסדי נתונים",
        title: "אופטימיזציה של מסדי נתונים",
        text: "ניהול מסדי נתונים של בסיסי לקוחות גדולים ושיפור שאילתות לשליפה מהירה יותר ולאפליקציה מגיבה יותר.",
      },
      {
        short: "QA ואימות תיקונים",
        title: "QA ואימות תיקונים",
        text: "אימות תיקונים ובדיקת האיכות הטכנית של גרסאות תוכנה, לחוויית משתמש טובה יותר ולפחות זמני השבתה.",
      },
    ],
  },
  about: {
    title: "אודות",
    paragraphs: [
      "מהנדס תמיכה טכנית Tier 3 עם שנתיים בהייטק ב-⁠Essence Group. אני מוצא את שורש הבעיה מאחורי תקלות מורכבות, מנטר פרודקשן עם Azure ו-⁠DataDog, ומגשר בין לקוחות, תפעול ו-⁠R&D.",
      "לזה אני מוסיף AI: ‏ChatGPT, ‏Claude ו-⁠Gemini, בכל יום, כדי לחקור מהר יותר, לסכם לוגים ופניות ולנסח תיעוד ברור. הצעד הבא: הפעלת בוטים לתמיכה וסוכני AI. כרגע אני לומד Claude Code ו-⁠MCP.",
      "בסיס טכני: Python, ‏Node.js, ‏REST APIs, ‏MongoDB. מחפש תפקיד Tier 3 / AI Support באזור תל אביב-רמת גן. עברית, אנגלית, רוסית.",
    ],
  },
  skills: {
    title: "כישורים",
    groups: [
      { title: "חקירה", items: ["פתרון תקלות Tier 3", "ניתוח שורש הבעיה"] },
      { title: "ניטור וכלים", items: ["Azure", "DataDog", "JIRA", "Postman", "Swagger"] },
      { title: "תמיכה בשילוב AI", items: ["ChatGPT", "Claude", "Gemini", "עיצוב פרומפטים"] },
      { title: "בסיס טכני", items: ["Python", "Node.js", "REST APIs", "MongoDB"] },
    ],
    base: "בסיס טכני: Python, ‏Node.js, ‏REST APIs ו-⁠MongoDB, מבוטקמפ של 640 שעות ב-⁠Coding Academy.",
  },
  projects: {
    title: "פרויקטים",
    triage: {
      title: "AI Support Triage",
      status: "בפיתוח",
      text: "דמו קטן שקורא פנייה של לקוח, מסווג את הדחיפות והקטגוריה, ומנסח רשימת בדיקות לחקירת שורש הבעיה.",
      note: "פרויקט אישי שאני בונה עכשיו, לא ניסיון בפרודקשן.",
      exampleLabel: "דוגמה לתוצאה המתוכננת",
      ticketLabel: "פניית לקוח",
      ticket:
        "מאז אתמול בלילה הדשבורד שלנו מציג רק נתונים של אתמול. רענון לא עוזר, ובשני סניפים נוספים רואים אותו דבר.",
      urgencyLabel: "דחיפות",
      urgency: "גבוהה",
      categoryLabel: "קטגוריה",
      category: "סנכרון נתונים",
      checklistLabel: "רשימת בדיקות",
      checklist: [
        "לוודא את ההיקף: אילו חשבונות, וממתי",
        "לאתר את הריצה המוצלחת האחרונה של הסנכרון",
        "להשוות בין תשובת ה-⁠API לרשומה במסד הנתונים",
        "לבדוק בניטור שגיאות סביב שעת ההתחלה",
      ],
    },
    earlierTitle: "פרויקטי קוד קודמים",
    earlier: [
      { title: "CorpComment", text: "לוח משוב ציבורי לחברות." },
      { title: "rmtDev", text: "לוח משרות מרחוק עם סינון, מיון ועימוד." },
      { title: "Word Analytics", text: "ספירת מילים ותווים ומגבלות אורך לפוסטים." },
    ],
  },
  contact: {
    title: "מגייסים ל-⁠Tier 3 או ל-⁠AI Support?",
    text: "הדרך המהירה ביותר להשיג אותי היא בלינקדאין. אפשר גם במייל או בטלפון.",
    email: "מייל",
    phone: "טלפון",
    portfolio: "אתר",
    formTitle: "אפשר גם לכתוב לי כאן",
    formEmail: "המייל שלך",
    formMessage: "ההודעה שלך",
    submit: "שליחת הודעה",
    sending: "שולח...",
    success: "ההודעה נשלחה. תודה!",
    failure: "ההודעה לא נשלחה. אפשר לכתוב לי ישירות במייל.",
  },
};

export const content: Record<Lang, Content> = { en, he };
