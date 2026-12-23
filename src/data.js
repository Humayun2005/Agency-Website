import { bookPackages } from './books.js'

export const site = {
  name: 'Northlane Design Agency',
  phone: '+1 (302) 345-3783',
  tel: 'tel:+13023453783',
  whatsapp: 'https://wa.me/13023453783',
  email: 'support@northlanedesignagency.com',
  email2: 'info@northlanedesignagency.com',
  address: '8 The Green, Suite-B, Dover, Delaware, United States, 19901',
  social: [
    ['Facebook', 'https://www.facebook.com/people/Northlane-Design-Agency/61593802241312/'],
    ['Instagram', 'https://www.instagram.com/northlanedesignagency/'],
    ['Google', 'https://share.google/7zHauuEFpz4jfVBni'],
    ['LinkedIn', 'https://www.linkedin.com/company/northlane-design-agency/'],
  ],
}

const img = (n) => `/images/${n}.webp`
const range = (n, f) => Array.from({ length: n }, (_, i) => f(i + 1))

/* ---------- Portfolio ---------- */
export const gallery = {
  'Website Design': range(12, (i) => img(i === 12 ? 't-12' : `t-${i}-scaled`)),
  Branding: range(12, (i) => img(`brand${i}`)),
  'Mobile Apps': range(12, (i) => img(`Mobile-App${i}`)),
  Animated: range(12, (i) => `/images/${String(i).padStart(2, '0')}.gif`),
  Iconic: range(12, (i) => img(`iconic${i}`)),
  Typography: range(12, (i) => img(`typologo${i}`)),
  Illustration: range(12, (i) => img(i <= 8 ? `Illustration${i}-1` : `Illustration${i}`)),
  Custom: range(12, (i) => img(`CustomLogo${i}`)),
  Wordmark: range(12, (i) => img(`Wordmark${i}`)),
}
export const logoTabs = ['Animated', 'Iconic', 'Typography', 'Illustration', 'Custom', 'Wordmark']

export const selectedWork = [
  { title: 'Brand Identity', img: img('BRANDING-2'), tags: ['Branding', 'Print', 'Packaging'], tab: 'Branding' },
  { title: 'Mobile Apps', img: img('smm-2'), tags: ['App', 'UI/UX'], tab: 'Mobile Apps' },
  { title: 'Website Design', strip: [1, 4, 12, 3, 10].map((i) => gallery['Website Design'][i - 1]), tags: ['Website', 'UI/UX', 'Responsive'], tab: 'Website Design' },
  { title: 'Custom Logos', img: img('download-13'), tags: ['Logo', '3D'], tab: 'Custom' },
  { title: 'Illustrated Logos', img: img('portfolio'), tags: ['Logo', 'Illustration'], tab: 'Illustration' },
]

/* ---------- Packages ---------- */
const smmTail = ['Social Community Management (Query + Comment Responses)', 'Social Page Optimization (Cover Photo, About Section, Display Picture, and more)']
const guarantees = ['100% Unique Design Guarantee', '100% Satisfaction Guarantee', '100% Money Back Guarantee']
const kit = ['Business Card Design', 'Letterhead Design', 'Envelope Design']
const kitPro = [...kit, 'Email Signature Design', '4 Social Media Covers', '4 Website Banners', 'T-Shirt Design', 'Bag Design', 'Car Sticker Design']

export const packages = {
  'Logo Design': [
    { name: 'Basic Logo', price: '$25', items: ['2 Logo Concepts', '15% off on website order', 'By 1 Designer', '3 Rounds Of Revisions', 'Online Purpose Files (JPG, PNG)', 'No Master Ai File of Logo', 'No Printing Purpose Files', '100% Ownership', ...guarantees] },
    { name: 'Startup Logo', price: '$69', items: ['4 Logo Concepts', '15% off on website order', 'By 2 Designers', '6 Rounds Of Revisions', 'Online Purpose Files (JPG, PNG)', 'Only Small Size Printing File (PDF)', 'No Master Ai File of Logo', '100% Ownership', ...guarantees] },
    { name: 'Pro Logo', price: '$119', items: ['6 Logo Concepts', '15% off on website order', 'By 4 Designers', 'Unlimited Revisions', 'Online Purpose Files (JPG, PNG)', 'Both Large and Small Size Printing Files (PDF, EPS)', 'No Master Ai File of Logo', '100% Ownership', ...guarantees] },
    { name: 'Ultimate Logo', price: '$149', items: ['Unlimited Logo Concepts', '15% off on website order', 'By Team Of Designers', 'Unlimited Revisions', 'Online Purpose Files (JPG, PNG)', 'Both Large and Small Size Printing Files (PDF, EPS)', 'Master AI File of Logo included', '100% Ownership', ...guarantees] },
  ],
  'Website Design': [
    { name: 'Static Website', price: '$399', items: ['5 Custom Pages', '5 Stock Images', '5 Banner Designs', 'Multi-page Navigation', 'Contact Us Form Integration', 'Social Media Integration', 'SEO Friendly Design', 'Mobile Responsive'] },
    { name: 'Dynamic Website', price: '$599', items: ['Easily customizable by anyone', '10 Custom Pages', '10 Stock Images', '5 Banner Designs', 'Advanced UI Effects', 'Multi-page Navigation', 'Contact Us Form Integration', 'Social Media Integration', 'SEO Friendly Design', 'SEO Friendly Sitemap', 'Mobile Responsive', 'On Page Optimization'] },
    { name: 'E-Comm Website', price: '$999', items: ['Unlimited Pages', 'Unlimited Products', 'Unlimited Categories', 'Product Reviews', 'Cart Integration', 'Payment Merchant Integration', '15 Stock Images', '15 Banner Designs', 'Advanced UI Effects', 'Multi-page Navigation', 'Contact Us Form Integration', 'Social Media Integration', 'Basic Search Engine Submission', 'SEO Friendly Design', 'SEO Friendly Sitemap', 'Analytics Integration', 'Mobile Responsive', 'On Page Optimization'] },
    { name: 'Portal Website', price: '$1,999', note: 'Any one: Job, Professional Network, Social Network, Media, Real Estate, Medical, News or Enterprise Portal', items: ['Client/User Dashboard', 'Custom Coding', 'Module-wise Architecture', 'Extensive Admin Panel', 'Complete Deployment'] },
  ],
  'Logo To Website': [
    { name: 'Basic Bundle', old: '$547', price: '$499', items: ['Startup Logo $69', 'Startup Branding Kit $79', 'Static Website $399'] },
    { name: 'Startup Bundle', old: '$847', price: '$649', items: ['Ultimate Logo $149', 'Pro Branding Kit $99', 'Dynamic Website $599'] },
    { name: 'Pro Bundle', old: '$1327', price: '$999', items: ['Award Winning Package $199', 'Ultimate Branding Kit $129', 'E-Commerce Website $999'] },
    { name: 'Ultimate Bundle', old: '$2327', price: '$1,499', items: ['Award Winning Package $199', 'Ultimate Branding Kit $129', 'Portal Website $1,999'] },
  ],
  'Branding Kit': [
    { name: 'Basic Kit', price: '$59', items: [...kit, 'High Res Files'] },
    { name: 'Startup Kit', price: '$79', items: [...kit, 'Email Signature Design', '2 Social Media Covers', '2 Website Banners', 'High Res Files'] },
    { name: 'Pro Kit', price: '$99', items: [...kitPro, 'High Res Files'] },
    { name: 'Ultimate Kit', price: '$129', items: [...kitPro, 'Mug Design', 'Door Hanger Design', 'Mouse Pad Design', 'Invoice Design', 'Fax Template Design', 'High Res Files'] },
  ],
  '2 in 1 Bundles': [
    { name: 'Basic 2 in 1', old: '$84', price: '$60', items: ['Basic Logo $25', 'Basic Branding Kit $59'] },
    { name: 'Startup 2 in 1', old: '$148', price: '$99', items: ['Startup Logo $69', 'Startup Branding Kit $79'] },
    { name: 'Pro 2 in 1', old: '$218', price: '$149', items: ['Pro Logo $119', 'Pro Branding Kit $99'] },
    { name: 'Ultimate 2 in 1', old: '$278', price: '$199', items: ['Ultimate Logo $149', 'Ultimate Branding Kit $129'] },
  ],
  'Special Offers': [
    { name: 'Award Winning Package', price: '$199', note: 'Special offer', items: ['Designed by 20+ years Experienced Art Directors', 'Unlimited Logo Concepts', 'Unlimited Revisions', 'All Master files included (JPG, PNG, PDF, EPS, Ai)', 'Free Business Card Design', 'Free Letterhead Design', 'Free Envelope Design', 'Free 4 Social Media Cover Page Designs', 'Font names, Color codes included', 'Black and White version Files included', ...guarantees] },
    { name: 'Elite Package', price: '$399', note: 'Special offer', items: ['Unlimited Logo Concepts', 'Unlimited Revisions', 'High Res. PNG & JPG file', 'Free Business Card Design', 'Free Letterhead Design', 'Free Envelope Design', 'Email Signature Design', '2 Social Media Covers', '2 Website Banners', 'Three Pager Website', 'Attractive Layout', 'Unlimited UI Effects', '5 Stock Images', '5 Web Banner Designs', 'Facebook + Instagram Integration', 'Responsive Layout'] },
  ],
  'Social Media': [
    { name: 'Starter SMM', old: '$749', price: '$399', items: ['6-8 Social Media Posts', 'Facebook, Instagram, Twitter, LinkedIn, Pinterest', 'Facebook and Instagram Ads', 'Total 1 Campaign Per Month', '05 Ad sets Per Month', 'Facebook Business Manager Setup', 'Facebook Pixel Integration', '01 Dedicated Social Media Copywriter', '01 Dedicated Graphic Designer', '01 Dedicated Ads Expert', '01 Dedicated Account Manager', 'Monthly Social Posts Scheduling', ...smmTail] },
    { name: 'Services SMM', old: '$1199', price: '$749', items: ['10-12 Social Media Posts', 'Facebook, Instagram, Twitter, LinkedIn, Pinterest', 'Facebook and Instagram Ads', 'Total 3 Campaigns Per Month', 'Unlimited Ads Per Month', 'All Ad Objectives Supported', 'Detailed Campaign Monitoring', 'Facebook Business Manager Setup', 'Facebook Pixel Integration', 'Facebook Shop Setup', '03 Dedicated Social Media Copywriters', '02 Dedicated Graphic Designers', '02 Dedicated Ads Experts', '01 Dedicated Account Manager', 'Monthly Social Posts Scheduling', ...smmTail] },
    { name: 'Ecomm SMM', old: '$1899', price: '$1199', items: ['14-16 Social Media Posts', 'Facebook, Instagram, Twitter, LinkedIn, Pinterest', 'All Social Ad Platforms', 'Relevant Campaign Per Month', 'Unlimited Ads Per Month', 'All Ad Objectives Supported', 'Detailed Campaign Monitoring', 'Daily Campaign Optimization', 'Monthly Analytics Report', 'Facebook Business Manager Setup', 'Facebook Pixel Integration', 'Facebook Shop Setup', '05 Dedicated Social Media Copywriters', '03 Dedicated Graphic Designers', '03 Dedicated Ads Experts', '01 Dedicated Account Manager', 'Monthly Content Calendar', ...smmTail] },
    { name: 'Corporate SMM', old: '$2999', price: '$2399', items: ['18-20 Social Media Posts', 'Facebook, Instagram, Twitter, LinkedIn, Pinterest, TikTok', 'All Social Ad Platforms', 'Relevant Campaign Per Month', 'Unlimited Ads Per Month', 'All Ad Objectives Supported', 'Detailed Campaign Monitoring', 'Daily Campaign Optimization', 'Monthly Analytics Report', 'Facebook Business Manager Setup', 'Facebook Pixel Integration', 'Facebook Shop Setup', '05 Dedicated Social Media Copywriters', '03 Dedicated Graphic Designers', '03 Dedicated Ads Experts', '01 Dedicated Account Manager', 'Monthly Content Calendar', ...smmTail, '100% Original Content', '100% Niche Relevancy'] },
  ],
  SEO: [
    { name: 'SEO Startup', old: '$599', price: '$399', items: ['In-depth Site Analysis', 'Content Duplicacy Check', 'Initial Backlinks analysis', 'Keyword Research', 'Keywords plan 20', 'Title & Meta Tags Optimization', 'Content Optimization', 'HTML Code Cleanup & Optimization', 'Internal Link Structuring & Optimization', 'Robots.txt Creation/Analysis', 'Google & Bing Webmaster Tools Setup', 'Google Analytics Setup & Integration', 'Blog Writing', 'Citation Building', 'Search Engine Rank Report', 'SEO Reports', 'Monthly Action Plan'] },
    { name: 'SEO Basic', old: '$999', price: '$599', items: ['In-depth Site Analysis', 'Content Duplicacy Check', 'Initial Backlinks analysis', 'Competition Analysis', 'Keyword Research', 'Keywords plan 30', 'Title & Meta Tags Optimization', 'Content Optimization', 'Page Speed Analysis & Optimization', 'HTML Code Cleanup & Optimization', 'Internal Link Structuring & Optimization', 'Robots.txt Creation/Analysis', 'Google & Bing Webmaster Tools Setup', 'Google Analytics Setup & Integration', 'Blog Writing – 2', 'Guest Blog Outreach – 1', 'DOC/PDF Submission', 'Infographic Creation & Distribution (1 every 3rd month)', 'Citation Building', 'Classified Submissions', 'Search Engine Rank Report', 'SEO Reports', 'Monthly Action Plan'] },
    { name: 'SEO Plus', old: '$1899', price: '$999', items: ['Title & Meta Tags Optimization', 'Content Optimization', 'Page Speed Analysis & Optimization', 'HTML Code Cleanup & Optimization', 'Internal Link Structuring & Optimization', 'Robots.txt Creation/Analysis', 'Google & Bing Webmaster Tools Setup', 'Google Analytics Setup & Integration', 'Blog Writing', 'Guest Blog Outreach – 2', 'DOC/PDF Submission', 'Infographic Creation & Distribution (1 every 3rd month)', 'Citation Building', 'Classified Submissions', 'Search Engine Rank Report', 'SEO Reports', 'Monthly Action Plan'] },
  ],
  'AI Automation': [
    { name: 'AI Chatbot', price: '$399', items: ['1 Website or WhatsApp Assistant', 'Trained on Your Services & Prices', 'Lead Capture', 'Hand-Over to Your Team', 'Testing With Real Questions', '14 Days of Support'] },
    { name: 'AI Workflow', price: '$699', items: ['Up to 3 Automated Workflows', 'Connects Up to 4 of Your Tools', 'Lead Follow-Up & Reminders', 'CRM Integration', 'Testing With Real Cases', 'Team Training', '30 Days of Support'] },
    { name: 'AI Complete', price: '$1,499', items: ['Website & WhatsApp Assistant', 'AI Voice Agent', 'Up to 6 Automated Workflows', 'Appointment Booking', 'CRM Integration', 'Automatic Reports', 'Testing With Real Cases', 'Team Training', '60 Days of Support'] },
  ],
  ...bookPackages,
}
export const bookTabs = Object.keys(bookPackages)
export const mainTabs = Object.keys(packages).filter((t) => !bookTabs.includes(t))

export const bundleOffer = {
  old: '$1598',
  price: '$799',
  groups: [
    ['Custom Website Design', ['Unlimited Pages WordPress Website', 'Easily Customizable By Anyone', 'Unlimited Stock Photos', 'Appointments & Booking Systems', 'Online Payment Processing']],
    ['Professional 3D Logo Design', ['Unlimited Logo Revisions', 'Large & Small Print Ready Files', 'Complete Logo Ownership']],
    ['Value Added Features', ['Complimentary Website Maintenance', 'Up to 03 Business Emails', '100% Custom Design Guarantee', 'Dedicated Project Manager', 'Free Customer Support']],
    ['Business Stationery Set', ['Business Card Designs', 'Letter Head Designs', 'Invoice Designs', 'Envelope Designs', 'Website QR Code']],
  ],
}

export { services, serviceGroups } from './services.js'

/* ---------- Social proof ---------- */
export const reviews = [
  ['James W.', 'Agency was a great experience. He set me up with my own website, Facebook, and Instagram just like he promised. The photos turned out fantastic and he listened carefully to everything I wanted on my website. He delivered exactly what I asked for. I would happily recommend them to any future customers.'],
  ['Jack F.', 'Northlane Design Agency helped us rethink how we present our business online. Alex Murphy guided us through the planning process, helped clarify our priorities, and made it easier to communicate our vision to the design team. The experience was professional, and the project gave us a clearer direction for our online presence.'],
  ['Tom H.', 'Northlane Design Agency designed and developed the Mujeh’s Clothing Accessories website from the ground up, creating a modern eCommerce platform tailored to the business’s branding and goals.'],
  ['Koby W.', 'Fantastic agency with a genuinely client-focused approach'],
  ['Chandra C.', 'Very responsive and professional. Also they have very good rates and are a multi company that can offer you a bundle of benefits to help build your company’s website and QR.'],
  ['Cole H.', 'FIRST DATA is my website and it is now live and very user friendly and responsive website I get this amazing service from Northlane Design Agency and I’m really thankful for the whole team for giving their 100% effort. Thank you!'],
  ['Mira A.', 'Northlane Design Agency delivered exceptional results on our website overhaul. Alex’s strategic insights into branding and site navigation were invaluable. Highly recommend their services to anyone looking to grow online!'],
]

export const process = [
  ['Analysis', 'We first understand the client’s needs and project goals to design a successful approach.'],
  ['Strategize', 'We develop a strategy and get client approval before moving to execution.'],
  ['Design', 'We create customized websites with market insights to ensure success.'],
  ['Assemble', 'We deliver the final product, ensuring client satisfaction and support.'],
]

export const homeFaqs = [
  ['What is the average cost of a web designer?', 'The average cost for a web designer typically ranges from $500 to $10,000+. At Northlane Design Agency, we make high-quality sites affordable. Our custom packages start at just $399 for static sites and go up to $999 for full E-commerce stores, ensuring professional results for every budget.'],
  ['What makes a logo stand out?', 'A standout logo is simple, memorable, and reflects your brand’s personality. It needs to work everywhere, from business cards to billboards. At Northlane Design Agency, we create custom, high-impact logos starting at just $25. Whether you need a basic concept or a pro design with unlimited revisions, we ensure your brand looks unique.'],
  ['Do you need coding to make a website?', 'No, you don’t need to code! While DIY builders exist, they can be limited. At Northlane Design Agency, we handle the technical side for you. We build professional, SEO-optimized sites starting at $399 that are easy for you to manage later without any coding knowledge.'],
  ['What are the signs of a good web design?', 'A good design must be mobile-friendly, fast, and easy to navigate. At Northlane Design Agency, we believe in “No Templates, No Nonsense.” We focus on clear calls-to-action and SEO-optimized layouts that turn visitors into customers.'],
  ['Do you provide Digital Marketing and Local SEO services?', 'Yes! As a full-service digital agency, we offer comprehensive Local SEO, Meta (Social Media) marketing campaigns, and Google Ads management. Our goal is to help you rank higher, get more customer calls, and increase brand awareness in your local area and across the US.'],
  ['What is the turnaround time for a custom Logo and Website design?', 'Our typical turnaround is 24-48 hours for initial Logo Design concepts and 48-72 hours for the initial Website Layout. From there, we work closely with you on edits and revisions to ensure the final design meets your exact vision.'],
  ['What is the onboarding process for new clients?', 'Once you sign up for one of our affordable website design packages, we share a detailed Logo and Website Design Questionnaire. You simply fill this out with your business details, and we assign a dedicated project manager to oversee your project from start to launch.'],
  ['Do you offer 24/7 customer support?', 'Absolutely. Customer support is available round-the-clock, and our team is highly responsive via text, phone calls, and email to ensure your project runs smoothly.'],
]
export const serviceFaqs = [
  ['How long will a Website design project take?', 'Our typical turnaround time is 24-48 Hours for the Initial Logo Design concepts. 48-72 Hours for the Initial Website Layout. From there we go on making edits and revisions based upon your feedback.'],
  ['What is the Onboarding process?', 'After having you signed up we will share a Logo and a Website Design Questionnaire with you to fill up with your Business details and we will assign a dedicated project manager to look after your project.'],
  ['What kind of customer support will I receive?', 'Customer support is available round the clock and we are very responsive over Texts, Phone calls and Emails!'],
  ['Do you also offer Marketing and SEO services?', 'Yes! We offer SEO, Meta marketing campaigns and Google ads to help you get more customer calls and increase awareness in your local area.'],
]
