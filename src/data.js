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
  { title: 'Brand Identity', img: img('brand11'), tags: ['Branding', 'Print', 'Packaging'], tab: 'Branding' },
  { title: 'Custom Logos', img: img('CustomLogo7'), tags: ['Logo', '3D'], tab: 'Custom' },
  { title: 'Website Design', strip: [1, 4, 12, 3, 10].map((i) => gallery['Website Design'][i - 1]), tags: ['Website', 'UI/UX', 'Responsive'], tab: 'Website Design' },
  { title: 'Mobile Apps', img: img('Mobile-App10'), tags: ['App', 'UI/UX'], tab: 'Mobile Apps' },
  { title: 'Illustrated Logos', img: img('Illustration7-1'), tags: ['Logo', 'Illustration'], tab: 'Illustration' },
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
}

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

/* ---------- Services ---------- */
export const services = [
  {
    slug: 'web-design-company', name: 'Web Design', group: 'Design',
    blurb: 'Crafting visually stunning and user-friendly websites tailored to your brand.',
    list: ['Static Websites', 'Dynamic Websites', 'E-Commerce Stores', 'Portal Websites', 'Mobile Apps'],
    h1: 'Top Dover Website Design Company, Creative & Innovative',
    title: 'Creative, Functional, and Growth-Driven Web Design Solutions',
    intro: 'At Northlane Design Agency (NDA), we specialize in building websites that don’t just look good, they work to grow your business. As the top Dover web design company, we focus on delivering responsive, modern, and custom-designed websites that help your company stand out in competitive markets.',
    img: img('web-design-e1788882445266'),
    sections: [
      { title: 'Achieve Success with Our Web Design Expertise', body: 'Your website is more than just an online space, it’s the foundation of your company’s identity. At NDA, we combine creativity, strategy, and technical expertise to craft websites tailored to your business goals. We have helped startups, small businesses, and growing enterprises create a user friendly website that boosts visibility, engagement, and brings in conversions.', img: img('PRICING') },
      { title: 'A Dynamic, Systematic, and Client-Centered Process', body: 'Our process begins with understanding your company’s unique needs and target audience. From there, we design, develop, and refine your website to ensure it gets you more bookings and customer phone calls.', img: img('image-9') },
    ],
    pointsTitle: 'Functional, Appealing, and User-Friendly Websites at Your Service',
    points: [['Strong online presence', 'Businesses can connect with more clients with a website.'], ['Improves credibility', 'A well-designed website can boost a company’s credibility.'], ['Increases brand awareness', 'Website development can boost brand awareness.'], ['Provides 24/7 access', 'Websites allow users to shop 24/7, unlike conventional stores.'], ['Customer experience', 'Businesses can improve customer satisfaction.'], ['Generates leads', 'A brand can generate leads with contact forms.'], ['Search engine visibility', 'An effective SEO website can boost a business’s traffic.'], ['E-commerce capabilities', 'Enabling e-commerce websites can assist businesses in growing.']],
    tabs: ['Website Design', 'Mobile Apps'], packages: ['Website Design', 'Logo To Website'],
    packagesTitle: 'Affordable Web Design Packages For Every Business',
  },
  {
    slug: 'logo-design-service', name: 'Logo Design', group: 'Design',
    blurb: 'Designing unique and memorable logos that define your brand identity.',
    list: ['Animated Logos', 'Iconic Logos', 'Typography', 'Illustration', 'Wordmarks'],
    h1: 'Custom Logo Design Service in Dover, Delaware',
    title: 'We Don’t Just Design Logos. We Create Identities',
    intro: 'At Northlane Design Agency we believe a logo is more than just a symbol, it’s the face of your brand. Our custom logo design service is dedicated to crafting a unique identity that resonates with your audience and stands the test of time. Let’s build an online presence that’s not just seen, but remembered.',
    img: img('portfolio'),
    sections: [
      { title: 'Create a Memorable Identity with a Custom Logo', body: 'In a world crowded with brands, a unique logo is your first and best chance to make a memorable impression. Our team at NDA specializes in creating custom logos that are not only visually stunning but also artistically designed to connect with your target audience. Your company deserves to be unforgettable.', img: img('Illustration8-1') },
      { title: 'Our Simple 4-Step Process To Get A Perfect Logo Designed', body: 'First, we discover your brand’s vision through detailed discussion. Next, our logo design experts work on creative logo designs with multiple design concepts for your review. Your feedback then guides us as we refine the chosen concept to perfection. The journey concludes when we deliver your final logo files in all required formats for versatile use across print and web.', img: img('CustomLogo10') },
    ],
    pointsTitle: 'Creative Logos That Bring Businesses to Life',
    points: [['Memorable Brand Identity', 'Create a unique visual representation of your brand.'], ['Professional Image', 'Convey a sense of credibility and professionalism.'], ['Increased Brand Recognition', 'Establish a strong presence in the market.'], ['Improved Customer Loyalty', 'Create a sense of brand loyalty among your customers.'], ['Marketing Opportunities', 'Helpful to be used across a range of marketing materials.'], ['Brand Consistency', 'Assist in a cohesive and recognizable brand image.'], ['Competitive Advantage', 'Set you apart from competitors.'], ['Investment in Future Growth', 'It provides you with a strong brand foundation.']],
    tabs: logoTabs, packages: ['Logo Design', '2 in 1 Bundles'],
    packagesTitle: 'Professional Logos, Affordable Pricing',
  },
  {
    slug: 'branding-services', name: 'Branding', group: 'Design',
    blurb: 'Building a strong and cohesive brand presence that resonates with your audience.',
    list: ['Brand Identity', 'Business Stationery', 'Style Guides', 'Social Media Covers', 'Poster Design'],
    h1: 'Transform Your Business with Expert Brand Identity Designs',
    title: 'Dover Brand Identity Design Services to Elevate Your Brand',
    intro: 'At Northlane Design Agency (NDA), our brand identity design services turn your business vision into a cohesive brand image. Based in Dover, Delaware, we specialize in crafting logos, visual assets, color palettes, and style guides that reflect your story, engage your audience, and make your business unforgettable.',
    img: img('BRANDING-2'),
    sections: [
      { title: 'Why Your Brand Identity Design Deserves Precision', body: 'A strong brand tells your story before you speak. It builds trust, recognition, and loyalty. From every touch point, your logo, website, social media, and your visual identity should be consistent, clear, and memorable. With NDA, we ensure every design decision reflects your values and connects with your market.', img: img('portfolio-2') },
      { title: 'Garner Attention with One of the Leading Brand Design Services', body: 'We specialize in custom poster design services that grab attention instantly. Whether placed in retail stores, office spaces, or coffee shop bulletin boards, our posters deliver strong visual impact and reinforce your brand identity.', img: img('BRANDING-1-scaled') },
    ],
    pointsTitle: 'How We Work, Brand Identity Design Process',
    points: [['Discovery & Strategy', 'We’ll get to know your unique story, target audience, and business goals.'], ['Concept & Design', 'We’ll create several initial brand identity concepts for you to review and give feedback on.'], ['Refinement & Approval', 'We’ll revise and perfect every detail, from colors and typography to imagery, until you absolutely love the result.'], ['Delivery & Support', 'All final assets in various formats, a complete brand guideline document, and ongoing help as your brand grows.']],
    tabs: ['Branding', 'Custom'], packages: ['Branding Kit', '2 in 1 Bundles'],
    packagesTitle: 'We Have Services for Everyone',
  },
  {
    slug: 'social-media-marketing', name: 'Social Media Marketing', short: 'SMM', group: 'Marketing',
    blurb: 'Engaging strategies to boost your brand’s online presence and reach.',
    list: ['Content Creation', 'Facebook & Instagram Ads', 'Community Management', 'Page Optimization', 'Monthly Reporting'],
    h1: 'Dominate Your Market with Strategic Social Media Marketing in Dover',
    title: 'We Craft Data-Driven SMM Strategies to Amplify Your Brand',
    intro: 'In today’s digital landscape, a powerful social media presence isn’t an option, it’s essential. Our Dover-based team of experts leverages platforms like Facebook, Instagram, LinkedIn, and more to connect you with your ideal customers. Stop guessing and start growing. Get your free social media audit today.',
    img: img('smm-2'),
    sections: [
      { title: 'Beyond the Feed: Compelling Creative That Captures Attention', body: 'A successful SMM strategy is powered by stunning visuals. Our creative team designs everything you need to stand out, from polished social media graphics and ad creatives to cohesive branding assets. We ensure your visual identity is professional, memorable, and optimized for every platform.', img: img('SMM2') },
    ],
    pointsTitle: 'Your Roadmap to Social Media Success: A Proven, Transparent Framework',
    points: [['Deep Dive & Strategy Blueprint', 'We immerse ourselves in your brand, industry, target audience, and business objectives, then develop a custom social media strategy tailored specifically to your goals.'], ['Content Creation & Campaign Launch', 'Our team develops compelling, high-quality content, manages your content calendar and launches precisely targeted Facebook and Instagram advertising campaigns.'], ['Optimization, Reporting & Scaling', 'We continuously monitor key performance indicators (KPIs) to optimize your campaigns. You’ll receive clear, easy-to-understand monthly reports.'], ['Result-Driven Campaigns', 'By combining data-driven insights with creative strategies, we help you build brand awareness, drive engagement, and generate high-quality leads.']],
    tabs: ['Branding'], packages: ['Social Media'],
    packagesTitle: 'Affordable SMM Packages Designed for Growth',
  },
  {
    slug: 'seo-services', name: 'SEO Services', short: 'SEO', group: 'Marketing',
    blurb: 'Optimizing your website for higher rankings and better visibility in search results.',
    list: ['SEO Audit', 'Keyword Research', 'On-Page Optimization', 'Off-Page SEO', 'Local SEO'],
    h1: 'Climb Google’s Rankings with Dover’s Premier SEO Services',
    title: 'We Drive Organic Traffic and Deliver Real Results',
    intro: 'In a crowded digital marketplace, visibility is everything. Our expert SEO team uses proven on-page, off-page, and technical SEO tactics to put your business in front of the customers who are actively searching for you. Stop being your industry’s best-kept secret. Request your free SEO analysis today.',
    img: img('seo-2'),
    sections: [
      { title: 'More Than SEO: A Full-Service Digital Partner', body: 'Great SEO drives traffic, but great design converts it. While our core focus is on getting you ranked, our creative design services ensure that your visitors have a seamless and engaging experience. From website UI/UX to compelling ad creatives, we build digital experiences that work in harmony with your SEO strategy.', img: img('seo-1') },
    ],
    pointsTitle: 'Your Blueprint for Search Engine Dominance: A Data-First Approach',
    points: [['Comprehensive SEO Audit & Keyword Research', 'A thorough technical SEO audit identifies any issues holding you back, while keyword research uncovers the high-value search terms your customers are using.'], ['On-Page Optimization & Content Strategy', 'We meticulously optimize every critical on-page element, from Meta titles and descriptions to header tags and content quality.'], ['Off-Page SEO & Authority Building', 'We build high-quality backlinks from reputable sources, signalling to Google that your website is trustworthy and relevant.'], ['Transparent Reporting & Continuous Improvement', 'Detailed periodic reports track your keyword rankings, organic traffic growth, and other key metrics.']],
    tabs: ['Website Design'], packages: ['SEO'],
    packagesTitle: 'Affordable SEO Packages Built for Every Website',
  },
  {
    slug: 'book-publishing-services', name: 'Book Publishing', group: 'Publishing & AI', isNew: true,
    blurb: 'Taking your manuscript from first draft to a finished book readers can buy.',
    list: ['Editing & Proofreading', 'Book Cover Design', 'Interior Formatting', 'eBook & Print Setup', 'Author Marketing'],
    h1: 'Book Publishing Services for First-Time and Established Authors',
    title: 'You Wrote It. We’ll Make It a Book Worth Picking Up',
    intro: 'A good manuscript deserves more than a file on your desktop. We edit, design, format and publish your book in print and digital, then help readers find it. You stay the author and keep control of your work, while one dedicated project manager looks after everything else.',
    art: 'book',
    sections: [
      { title: 'Covers That Get Your Book Opened', body: 'Readers do judge a book by its cover. Our designers, the same team behind our logos and brand identities, create a custom front, spine and back cover that suits your genre and still reads clearly as a small online thumbnail.', img: img('brand1') },
      { title: 'Ready for Print, Kindle and Beyond', body: 'We prepare print-ready and eBook files to each platform’s specifications and help you set up your listings on stores such as Amazon KDP, IngramSpark, Apple Books and Barnes & Noble Press, including metadata, categories and ISBN guidance.', img: img('brand10') },
    ],
    pointsTitle: 'From Manuscript to Bookshelf, One Clear Step at a Time',
    points: [['Manuscript Review', 'We read your draft, learn your goals and agree a publishing plan with you.'], ['Editing & Proofreading', 'Developmental notes, line editing and a final proofread that keep your voice intact.'], ['Cover & Interior Design', 'A custom cover plus clean, comfortable page layouts for print and eBook.'], ['Publishing Setup', 'ISBN guidance, metadata, pricing and store listings prepared for launch.'], ['Author Website & Branding', 'A home for your book, your bio and your mailing list.'], ['Launch & Marketing', 'Social media campaigns, ads and search visibility for you and your title.']],
    tabs: ['Illustration', 'Branding'], quote: true,
    faqs: [['Do I keep the rights to my book?', 'Your book is your work. We provide publishing services, and the ownership terms are set out in writing before the project starts.'], ['Can you help if my manuscript isn’t finished?', 'Yes. Tell us where you are and we’ll suggest the right starting point, whether that is editorial guidance or a full edit.'], ['Which formats can you prepare?', 'Paperback, hardcover and eBook files, formatted to the requirements of the platforms you choose.'], ['How much does it cost?', 'It depends on word count, the level of editing and the formats you need. Share a few details and we’ll send a free estimate.']],
  },
  {
    slug: 'ai-automation-services', name: 'AI Automation', group: 'Publishing & AI', isNew: true,
    blurb: 'Putting repetitive work on autopilot so your team can focus on customers.',
    list: ['AI Chatbots', 'Workflow Automation', 'Lead Follow-Up', 'CRM Integration', 'AI Voice Agents'],
    h1: 'AI Automation Services for Growing Businesses',
    title: 'Let the Busywork Run Itself',
    intro: 'Missed calls, slow replies and copy-paste admin cost you customers. We build practical AI automations that answer enquiries, qualify leads, book appointments and keep your tools in sync, around the clock and in your brand’s voice.',
    art: 'ai',
    sections: [
      { title: 'Chatbots and Assistants That Know Your Business', body: 'We set up assistants on your website, WhatsApp and social inboxes using your own services, prices and policies. They answer common questions, collect lead details and hand over to a person whenever one is needed.', img: img('Mobile-App5') },
      { title: 'Your Tools, Finally Talking to Each Other', body: 'Forms, calendars, email, spreadsheets, CRM and invoicing: we connect the software you already use so information moves on its own. No more re-typing, and no more leads lost in an inbox.', img: img('seo-1') },
    ],
    pointsTitle: 'A Simple Path from Manual to Automatic',
    points: [['Workflow Audit', 'We map how work gets done today and find the tasks worth automating first.'], ['Automation Plan', 'You get a clear plan covering the tools, the steps and where people stay in control.'], ['Build & Integrate', 'We build the workflows and connect them to your website, CRM and inboxes.'], ['Test with Real Cases', 'Every automation is checked against real scenarios before it reaches a customer.'], ['Launch & Training', 'Your team learns how to use, pause and adjust what we’ve built.'], ['Monitoring & Support', 'We watch performance and refine the system as your business changes.']],
    tabs: ['Mobile Apps', 'Website Design'], quote: true,
    faqs: [['What can be automated in a small business?', 'Common starting points are enquiry replies, appointment booking, lead follow-up, review requests, invoicing reminders and reporting.'], ['Do I need to change the software I use?', 'Usually not. We start with the tools you already have and only suggest a change when something can’t be connected.'], ['Will customers still be able to reach a person?', 'Yes. Every assistant we build includes a clear hand-over to your team.'], ['How much does it cost?', 'It depends on the number of workflows and integrations. Tell us what slows you down and we’ll send a free estimate.']],
  },
]
export const serviceGroups = ['Design', 'Marketing', 'Publishing & AI']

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
