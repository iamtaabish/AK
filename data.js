/* =====================================================================
   AK Graphics Designer Academy: editable content
   Change text, fees, dates and images here. No other file needs editing.
   Items marked  sample: true  are placeholders until the academy confirms them.
   ===================================================================== */
window.SITE = {
  whatsapp: "923164252822",          // international format, no + or spaces
  phoneDisplay: "0316 4252822",
  email: "akgraphicdesign871@gmail.com",
  payment: { title: "Abdul Kareem", easypaisa: "03164252822", sadapay: "03164252822" },
};

window.CATEGORIES = {
  design: "Graphic Design",
  ai: "AI & Technology",
  business: "Freelancing & Business",
  creative: "Marketing & Video",
};

const P = "assets/posters/", G = "assets/gen/";

window.COURSES = [
  { id: "photoshop-illustrator", title: "Graphic Design: Photoshop & Illustrator", cat: "design", level: "Beginner to Advanced",
    mode: "Live online classes", duration: "Admissions open", start: "February 2027", time: "8:00 PM – 9:00 PM", fee: "PKR 3,000", status: "open",
    mentor: "Abdul Kareem", img: P + "photoshop-illustrator.jpg", poster: true,
    blurb: "Complete software training from beginner to advanced, with practical graphic design projects.",
    outline: ["Complete software training", "Beginner to advanced level", "Practical graphic design projects", "Professional tools and techniques", "Live online classes", "Interactive learning sessions"] },

  { id: "photoshop-urdu", title: "Adobe Photoshop (Urdu)", cat: "design", level: "Beginner to Advanced",
    mode: "Online, in Urdu", duration: "2 months", start: "1 February", time: "8:00 PM – 9:00 PM · Saturday & Sunday", fee: "Ask on WhatsApp", status: "open",
    mentor: "Abdul Kareem", img: P + "photoshop-urdu.jpg", poster: true,
    blurb: "A complete graphic design course in Urdu, from the basics to advanced. Run together with Precious Pearl Studios.",
    outline: ["Complete graphic design course", "Beginner to advanced", "Certificate on completion", "Weekend classes only (Saturday & Sunday)", "Evening time, 8 to 9 PM"] },

  { id: "claude-ai", title: "Claude AI Course", cat: "ai", level: "Open for all students",
    mode: "Online classes", duration: "1 month", start: "January 2027", time: "To be announced", fee: "PKR 800", status: "open",
    mentor: "Farah Zeeshan", img: P + "claude-ai.jpg", poster: true, badge: "Batch 01",
    blurb: "Master Claude-based AI tools and skills for a smarter future.",
    outline: ["Introduction to Claude AI", "AI tools & applications", "Prompt engineering", "AI practical projects", "AI content & video creation", "AI image generation & editing", "AI for productivity & automation"] },

  { id: "ai-advanced", title: "AI Course: Learn Advanced AI", cat: "ai", level: "Beginner to Advanced",
    mode: "Online classes", duration: "Batch 2", start: "January 2027", time: "To be announced", fee: "Ask on WhatsApp", status: "open",
    mentor: "Academy mentors", img: P + "ai-batch2.jpg", poster: true, badge: "2nd Batch",
    blurb: "Learn advanced AI and create beyond limits, with hands-on projects and lifetime access to lectures.",
    outline: ["Advanced AI tools & techniques", "AI for graphic designing & content creation", "AI-powered image & video generation", "Prompt engineering", "AI tools for productivity & automation", "Social media & marketing with AI", "Practical projects & real-world applications", "Latest AI trends & useful tools"] },

  { id: "ai-web", title: "AI Web Development", cat: "ai", level: "Beginner friendly",
    mode: "Live online classes", duration: "1 month", start: "Registration open", time: "To be announced", fee: "Ask on WhatsApp", status: "open",
    mentor: "Academy mentors", img: P + "ai-web.jpg", poster: true, badge: "New",
    blurb: "Build modern websites with AI and take your skills to the next level.",
    outline: ["HTML & CSS fundamentals", "Modern website design", "JavaScript basics", "Responsive web design", "AI tools for website creation", "Deploy your website"] },

  { id: "ebay", title: "eBay Practical Training", cat: "business", level: "Practical, step by step",
    mode: "Live practical classes", duration: "2 months", start: "Registration open", time: "To be announced", fee: "Special first-10 offer", status: "open",
    mentor: "Academy mentors", img: P + "ebay.jpg", poster: true, badge: "First 10 students",
    blurb: "Learn eBay skills, practise, and turn your skills into dollars.",
    outline: ["Step-by-step training", "Product hunting & research", "Listing creation & optimisation (SEO)", "Order processing & inventory management", "Customer handling & message management", "Earn from anywhere with global market access"] },

  { id: "graphic-design", title: "Graphic Designing: Basic to Advance", cat: "design", level: "Beginner to Advanced",
    mode: "Live online classes", duration: "To be confirmed", start: "Next batch soon", time: "To be confirmed", fee: "Ask on WhatsApp", status: "soon",
    mentor: "Abdul Kareem", img: P + "graphic-design.jpg", poster: true, sample: true,
    blurb: "The complete journey from basics to professional design skills: Canva, Photoshop, logos, social media and print.",
    outline: ["Software introduction (Canva & Photoshop)", "Social media post design", "Logo design", "Standee and flex design", "Pro tips & freelancing guide"] },

  { id: "ai-basic", title: "Artificial Intelligence (AI) Basic Course", cat: "ai", level: "Beginner",
    mode: "Online", duration: "To be confirmed", start: "Soon", time: "To be confirmed", fee: "Ask on WhatsApp", status: "soon",
    mentor: "Academy mentors", img: P + "ai-basic.jpg", poster: true, sample: true,
    blurb: "Responsible use of AI tools and workflows for study, work and creativity.",
    outline: ["What AI is and how it works", "Everyday AI tools", "Writing good prompts", "AI for productivity and creativity"] },

  { id: "social-media", title: "Social Media Marketing", cat: "creative", level: "Beginner",
    mode: "Online", duration: "To be confirmed", start: "Soon", time: "To be confirmed", fee: "Ask on WhatsApp", status: "soon",
    mentor: "Academy mentors", img: P + "social-media.jpg", poster: true, sample: true,
    blurb: "Campaign graphics, content planning and platform basics.",
    outline: ["Content planning", "Campaign graphics", "Platform basics", "Analytics basics"] },

  { id: "video-editing", title: "Video Editing Course", cat: "creative", level: "Beginner",
    mode: "Online", duration: "To be confirmed", start: "Soon", time: "To be confirmed", fee: "Ask on WhatsApp", status: "soon",
    mentor: "Academy mentors", img: P + "video-editing.jpg", poster: true, sample: true,
    blurb: "Short-form video and motion fundamentals.",
    outline: ["Editing basics", "Reels and short videos", "Titles and motion", "Export and publishing"] },

  { id: "freelancing", title: "Freelancing Course (Fiverr & Upwork)", cat: "business", level: "Beginner",
    mode: "Online", duration: "To be confirmed", start: "Soon", time: "To be confirmed", fee: "Ask on WhatsApp", status: "soon",
    mentor: "Abdul Kareem", img: P + "freelancing.jpg", poster: true, sample: true,
    blurb: "Profile positioning, gig creation and client communication.",
    outline: ["Profile positioning", "Gig creation", "Client communication", "Pricing and delivery"] },

  { id: "coreldraw", title: "CorelDRAW Software", cat: "design", level: "Beginner",
    mode: "Online", duration: "To be confirmed", start: "Soon", time: "To be confirmed", fee: "Ask on WhatsApp", status: "soon",
    mentor: "Abdul Kareem", img: P + "coreldraw.jpg", poster: true, sample: true,
    blurb: "Vector design, print layouts and production files.",
    outline: ["Interface and tools", "Vector design", "Print layouts", "Production-ready files"] },

  { id: "canva", title: "Canva Design Masterclass", cat: "design", level: "Beginner",
    mode: "Online", duration: "To be confirmed", start: "Soon", time: "To be confirmed", fee: "Ask on WhatsApp", status: "soon",
    mentor: "Abdul Kareem", img: P + "canva.jpg", poster: true, sample: true,
    blurb: "Social posts, presentations, brand assets and templates with Canva.",
    outline: ["Canva interface and templates", "Typography and colour basics", "Social posts and stories", "Presentations and brand kit"] },

  { id: "logo-brand", title: "Logo & Brand Identity Design", cat: "design", level: "Intermediate",
    mode: "Online", duration: "To be confirmed", start: "Soon", time: "To be confirmed", fee: "Ask on WhatsApp", status: "soon",
    mentor: "Abdul Kareem", img: P + "logo-brand.jpg", poster: true, sample: true,
    blurb: "Logo concepts, brand systems and guidelines.",
    outline: ["Logo concepts", "Colour and typography", "Brand guidelines", "Presenting to a client"] },

  { id: "data-excel", title: "Data Entry & Excel / Google Sheets", cat: "business", level: "Beginner",
    mode: "Online", duration: "To be confirmed", start: "Soon", time: "To be confirmed", fee: "Ask on WhatsApp", status: "soon",
    mentor: "Academy mentors", img: P + "data-excel.jpg", poster: true, sample: true,
    blurb: "Accurate data entry, formulas, tables and reporting.",
    outline: ["Accurate data entry", "Formulas and tables", "Sorting and reporting", "Data cleaning and formatting"] },
];

window.MENTORS = [
  { name: "Abdul Kareem", role: "Founder & CEO", img: "assets/mentors/abdul.jpg", crop: "183.1,-40.1,-33.9",
    bio: "Freelance graphic designer, trainer and mentor. Branding and visual identity specialist.",
    tags: ["Graphic Design", "Branding", "Social Media"], courses: "Photoshop & Illustrator" },
  { name: "Gohar Nadeem", role: "Photoshop & Illustrator Expert", img: "assets/mentors/gohar.jpg", crop: "247.4,-59.8,0.4",
    bio: "Professional graphic designer: logos, brand identity and photo manipulation.",
    tags: ["Photoshop", "Illustrator", "Logo & Brand", "Typography"], courses: "" },
  { name: "Muhammad Amir", role: "Software & Web Developer", img: "assets/mentors/amir.jpg", crop: "111.7,-6.0,-15.5",
    bio: "Front-end and back-end developer building modern, responsive websites.",
    tags: ["Web Development", "Front-End", "Back-End", "Website Design"], courses: "" },
  { name: "Farah Zeeshan", role: "AI Content Creator & Educator", img: "assets/mentors/farah.jpg", crop: "109.2,1.0,4.8",
    bio: "AI content, AI web and app development, video editing and training.",
    tags: ["AI Content", "AI Web & Apps", "Video Editing"], courses: "Claude AI Course" },
  { name: "Hajra Hafeez", role: "Canva Designer", img: "assets/mentors/hajra.jpg", crop: "101.8,-0.7,-0.4",
    bio: "Social media posts, logos and brand identity.",
    tags: ["Canva", "Social Media Posts", "Logo", "Branding"], courses: "" },
  { name: "Anum Asad", role: "Graphic Designer", img: "assets/mentors/anum.jpg", crop: "306.4,-104.5,0.6",
    bio: "Social media, logos, posters and flyers, plus AI image and video creation.",
    tags: ["Social Media", "Logo", "Posters & Flyers", "AI Image & Video"], courses: "" },
  { name: "Sobia Abdul Kareem", role: "Graphic Designer", img: "assets/mentors/sobia.jpg", crop: "120.0,-3.3,6.0",
    bio: "Graphic design, social media posts, logos and posters.",
    tags: ["Social Media", "Logo", "Posters", "Typography"], courses: "" },
  { name: "Taskeen Nadeem", role: "Meta Ads Expert", img: "assets/mentors/taskeen.jpg", crop: "98.3,1.0,-11.9",
    bio: "Meta ads and social media marketing.",
    tags: ["Meta Ads", "Social Media Marketing"], courses: "" },
  { name: "Firza", role: "Photoshop & Illustrator Expert", img: "assets/mentors/firza.jpg", crop: "98.4,1.0,-37.1",
    bio: "Professional graphic designer for logo and brand identity.",
    tags: ["Photoshop", "Illustrator", "Logo & Brand"], courses: "" },
];

window.WORK = [
  { img: P + "services-main.jpg",      title: "Services poster: Do you need a graphic designer?", cat: "offers" },
  { img: P + "claude-ai.jpg",          title: "Course poster: Claude AI Course", cat: "courses" },
  { img: P + "urdu-design-offer.jpg",  title: "Urdu services flyer: 20% off first order", cat: "urdu" },
  { img: P + "canva-pro.jpg",          title: "Offer poster: Canva Pro", cat: "offers" },
  { img: P + "photoshop-illustrator.jpg", title: "Course poster: Photoshop & Illustrator", cat: "courses" },
  { img: P + "youtube-banner.jpg",     title: "YouTube channel banner", cat: "banners" },
  { img: P + "ats-cv.jpg",             title: "ATS CV templates", cat: "offers" },
  { img: P + "ai-batch2.jpg",          title: "Course poster: AI Course 2nd batch", cat: "courses" },
  { img: P + "urdu-graphics.jpg",      title: "Urdu graphics design poster", cat: "urdu" },
  { img: P + "portfolio-banner.jpg",   title: "Portfolio banner", cat: "banners" },
  { img: P + "website-service.jpg",    title: "Website design service", cat: "offers" },
  { img: P + "photoshop-urdu.jpg",     title: "Course poster: Photoshop in Urdu", cat: "urdu" },
  { img: P + "ai-web.jpg",             title: "Course poster: AI Web Development", cat: "courses" },
  { img: P + "choose-course.jpg",      title: "Choose your course overview", cat: "courses" },
  { img: P + "services-portrait.jpg",  title: "Graphic design services poster", cat: "offers" },
  { img: P + "ebay.jpg",               title: "Course poster: eBay Practical Training", cat: "courses" },
  { img: P + "collaboration.jpg",      title: "Collaboration announcement", cat: "offers" },
  { img: P + "workshop-graphic.jpg",   title: "Workshop poster: How to start graphic designing", cat: "courses" },
  { img: "assets/logo-square.jpg",     title: "Academy logo", cat: "banners" },
];

window.SERVICES = [
  { t: "Social media posts", d: "Instagram, Facebook and LinkedIn posts and campaigns.", i: "share" },
  { t: "Reel covers & thumbnails", d: "Eye-catching designs for your content.", i: "play" },
  { t: "Flyers, posters & banners", d: "Creative designs for events and promotions.", i: "image" },
  { t: "Brochures & company profiles", d: "Professional business designs.", i: "book" },
  { t: "Logos & brand identity", d: "Unique and memorable branding.", i: "nib" },
  { t: "Packaging & labels", d: "Modern, attractive product packaging.", i: "box" },
  { t: "Business cards & stationery", d: "Cards, pamphlets and print-ready files.", i: "card" },
  { t: "ATS CV / resume design", d: "Professional CVs built for a 90+ ATS score.", i: "doc" },
  { t: "Website design", d: "Business, portfolio and e-commerce sites with domain & hosting setup.", i: "globe" },
  { t: "Urdu designs", d: "Islamic, school, business and wedding card designs.", i: "pen" },
];

window.FAQ = [
  ["Do I need a laptop?", "For Photoshop, Illustrator and web development a laptop or desktop is recommended. Canva and most AI courses can be followed on a phone, though a laptop is better."],
  ["How do online classes work?", "Classes run live online (for example on Google Meet). After your registration is confirmed, the class link and schedule are shared with you on WhatsApp. Links are never posted publicly."],
  ["How do I register and pay?", "Choose a course, send the registration form (it opens WhatsApp), then pay using the Easypaisa or SadaPay details shown on the page and send the receipt on WhatsApp. We confirm your seat by message."],
  ["Will I get a certificate?", "Participants receive an e-certificate or a course completion certificate, depending on the course. Ask on WhatsApp for the exact certificate for your course."],
  ["I have no design experience. Can I join?", "Yes. Our courses start from the basics and move step by step towards advanced work."],
  ["Which courses are open now?", "Photoshop & Illustrator, Photoshop (Urdu), Claude AI, the AI course (2nd batch), AI Web Development and eBay Practical Training are open. Other courses are marked Coming soon."],
];
