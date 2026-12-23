/*
  Service pages. Order on every page: title and text, wide picture (wall / img / art / photo),
  headline with buttons, left/right paragraphs (rows), package cards (packs: a tab in data.js),
  full-cycle process (cycle). Then "flow" carries on with the Northlane sections.
  Words wrapped in *stars* are shown in the brand green. Book services are in books.js.
  flow types: split, gallery, text, cta, points
*/
import { bookServices } from './books.js'

const img = (n) => `/images/${n}.webp`
const many = (n, ...ids) => ids.map((i) => img(`${n}${i}`))
const sites = (...ids) => ids.map((i) => img(i === 12 ? 't-12' : `t-${i}-scaled`))
const bundleCta = { t: 'cta', title: 'In Action With *Creative* Logos' }

export const services = [
  {
    slug: 'web-design-company', name: 'Web Design', group: 'Design',
    blurb: 'Crafting visually stunning and user-friendly websites tailored to your brand.',
    list: ['Static Websites', 'Dynamic Websites', 'E-Commerce Stores', 'Portal Websites', 'Mobile Apps'],
    h1: 'Top Dover Website Design Company, Creative & Innovative',
    title: 'Creative, Functional, And Growth-Driven *Web Design Solutions*',
    intro: 'At Northlane Design Agency (NDA), we specialize in building websites that don’t just look good, they work to grow your business. As the top Dover web design company, we focus on delivering responsive, modern, and custom-designed websites that help your company stand out in competitive markets. Whether you need a Basic Business Website, an Online Shopping Website, or a fully dynamic Business Website, our expert web designers and developers ensure your digital presence leaves a lasting impression locally.',
    wall: sites(10, 1, 3, 4, 6, 12, 7, 9, 11, 2, 8, 5), sites: true,
    rows: { k: 'Website Services', title: 'The Right Website *For Your Business*', body: 'Not every business needs the same website. Here is what we build, and who each one suits.', items: [
      { name: 'Static Website', text: 'If you need a clean, professional place to send customers, a static website is a great start. We design a small set of custom pages that explain who you are, what you offer and how to reach you. It loads quickly, works on every screen and gives new customers a good reason to trust you.', pic: { site: sites(2)[0] } },
      { name: 'Dynamic Website', text: 'When your content changes often, you shouldn’t have to call a developer each time. A dynamic website lets you update text, pictures and pages yourself, without coding. It leaves room to grow, so new services, offers and stories can be added whenever your business needs them.', pic: { site: sites(3)[0] } },
      { name: 'E-Commerce Website', text: 'Selling online should feel easy for you and for your customers. We build stores with clear product pages, a simple cart and secure payment options, so people can find what they want and check out without getting stuck, at any hour of the day.', pic: { site: sites(4)[0] } },
      { name: 'Portal Website', text: 'Some ideas need more than pages. For job boards, communities, real estate listings, medical or media platforms, we develop custom portals with user accounts, dashboards and an admin panel, planned around the way your organization really works.', pic: { site: sites(7)[0] } },
    ] },
    packs: { k: 'Website Packages', title: 'Affordable Web Design Packages For *Every Business*', body: 'Whether you’re a new business needing a simple website or a long running company requiring a detailed Website, we have got you covered. Our web design packages are built to suit your budget without compromising on quality.', tab: 'Website Design' },
    cycle: { title: 'Our Full-Cycle *Web Design Process*', body: 'Every website moves through four clear stages, and we get your approval before we start building.', items: [['Analysis', 'We first understand the client’s needs and project goals to design a successful approach.'], ['Strategize', 'We develop a strategy and get client approval before moving to execution.'], ['Design', 'We create customized websites with market insights to ensure success.'], ['Assemble', 'We deliver the final product, ensuring client satisfaction and support.']] },
    flow: [
      { t: 'text', k: 'Why Choose NDA as Your Dover Web Design Partner', title: 'Achieve Success With Our *Web Design Expertise*', body: 'Your website is more than just an online space, it’s the foundation of your company’s identity. At NDA, we combine creativity, strategy, and technical expertise to craft websites tailored to your business goals. As a top Dover web design company, we have helped startups, small businesses, and growing enterprises create a user friendly website that boosts visibility, engagement, and brings in conversions.' },
      { t: 'gallery', tabs: ['Website Design'] },
      bundleCta,
      { t: 'split', k: 'Our Website Approach', title: 'A Dynamic, Systematic, and *Client-Centered Process*', body: 'At NDA, we believe in designing with purpose. Our process begins with understanding your company’s unique needs and target audience. From there, we design, develop, and refine your website to ensure it gets you more bookings and customer phone calls. By combining easy to use technology with a creative mindset, we’ve built a reputation as the go-to web design company for businesses that want results.', img: img('download-12') },
      { t: 'points', title: 'Functional, Appealing, and User-Friendly *Websites at Your Service*', body: 'Our mission is simple: to create websites that not only look beautiful but also generate leads and sales. We design websites that are mobile-friendly, SEO-optimized, and easy to navigate.', items: [['Strong online presence', 'Businesses can connect with more clients with a website.'], ['Improves credibility', 'A well-designed website can boost a company’s credibility.'], ['Increases brand awareness', 'Website development can boost brand awareness.'], ['Provides 24/7 access', 'Websites allow users to shop 24/7, unlike conventional stores.'], ['Customer experience', 'Businesses can improve customer satisfaction.'], ['Generates leads', 'A brand can generate leads with contact forms.'], ['Search engine visibility', 'An effective SEO website can boost a business’s traffic.'], ['E-commerce capabilities', 'Enabling e-commerce websites can assist businesses in growing.']] },
    ],
  },
  {
    slug: 'logo-design-service', name: 'Logo Design', group: 'Design',
    blurb: 'Designing unique and memorable logos that define your brand identity.',
    list: ['Animated Logos', 'Iconic Logos', 'Typography', 'Illustration', 'Wordmarks'],
    h1: 'Custom Logo Design Service in Dover, Delaware',
    title: 'We Don’t Just *Design Logos.* We Create Identities',
    intro: 'At Northlane Design Agency we believe a logo is more than just a symbol, it’s the face of your brand. Our custom logo design service is dedicated to crafting a unique identity that resonates with your audience and stands the test of time. Let’s build an online presence that’s not just seen, but remembered.',
    wall: [...many('iconic', 1, 2, 3, 4, 5, 6), ...many('CustomLogo', 1, 2, 3, 4, 5, 6), ...many('Wordmark', 1, 2, 3, 4, 5, 6), ...many('typologo', 1, 2, 3, 4, 5, 6)],
    rows: { k: 'Logo Styles', title: 'A Logo Style *For Every Brand*', body: 'Every logo we make is drawn for one business only. These are the directions we work in most.', items: [
      { name: 'Iconic Logos', text: 'A simple symbol can be recognized long before a name is read. We design icons with clean shapes and a clear idea behind them, so they stay sharp as a phone app icon, on a storefront sign or stitched onto a uniform.', pic: { quad: many('iconic', 7, 8, 9, 10) } },
      { name: 'Typography Logos', text: 'Letters carry a mood of their own. We choose, adjust and sometimes draw the lettering from scratch, so that your initials or name feel bold, elegant or playful, whichever suits the way you want customers to see you.', pic: { quad: many('typologo', 7, 8, 9, 10) } },
      { name: 'Wordmarks', text: 'When your business name is your strongest asset, a wordmark puts it front and center. We work on spacing, weight and small details that make the name easy to read, and easy to remember the next time someone needs you.', pic: { quad: many('Wordmark', 7, 8, 9, 10) } },
      { name: 'Custom & Illustrated Logos', text: 'Some brands have a story that deserves a picture. Our designers create illustrated and fully custom logos with characters, scenes or crafted emblems, and simplify them carefully so they still work in small sizes and in one color.', pic: { quad: many('CustomLogo', 7, 8, 9, 10) } },
    ] },
    packs: { k: 'Affordable Logo Design Packages', title: 'Professional Logos, *Affordable Pricing*', body: 'We offer a range of affordable and professional logo design packages to suit your specific requirements and budget. At NDA, we provide transparent pricing and Unlimited Revisions to ensure your complete satisfaction.', tab: 'Logo Design' },
    cycle: { title: 'Our Simple 4-Step Process To Get A *Perfect Logo*', items: [['Discover', 'First, we discover your brand’s vision through detailed discussion.'], ['Design', 'Our logo design experts work on creative logo designs with multiple design concepts for your review.'], ['Refine', 'Your feedback then guides us as we refine the chosen concept to perfection.'], ['Deliver', 'We deliver your final logo files in all required formats for versatile use across print and web.']] },
    flow: [
      { t: 'text', k: 'Logos That Represent Your Services Professionally', title: 'Create a Memorable Identity with a *Custom Logo*', body: 'In a world crowded with brands, a unique logo is your first and best chance to make a memorable impression. Our team at NDA specializes in creating custom logos that are not only visually stunning but also artistically designed to connect with your target audience. Your company deserves to be unforgettable.' },
      { t: 'gallery', k: 'Witness Our Creativity in Every Design', title: 'Make a Lasting Impression with a *Unique Logo Design*', tabs: 'logos' },
      { t: 'cta', title: 'Creative Logos That Bring *Businesses to Life*', body: 'A high quality logo is versatile and looks great on any medium. At NDA, our custom logo design service ensures that your logo is not just a digital asset but a powerful symbol that enhances your business’s presence, from websites and business cards to merchandise and marketing materials.' },
      { t: 'split', k: 'Logo Design Services in Dover, Delaware', title: 'Why Choose *Northlane Design Agency?*', body: 'Choosing NDA for your custom logo design service in Delaware, USA means partnering with a team that is passionate about creating a unique presence for your firm. We offer a seamless design process, from initial concept to final delivery, with a focus on creativity, quality, and customer satisfaction.', img: img('download-13') },
      { t: 'points', k: 'High Quality Logo Designing', title: 'What a *Professional Logo* Does for Your Business', items: [['Memorable Brand Identity', 'Create a unique visual representation of your brand.'], ['Professional Image', 'Convey a sense of credibility and professionalism.'], ['Increased Brand Recognition', 'Establish a strong presence in the market.'], ['Improved Customer Loyalty', 'Create a sense of brand loyalty among your customers.'], ['Marketing Opportunities', 'Helpful to be used across a range of marketing materials.'], ['Brand Consistency', 'Assist in a cohesive and recognizable brand image.'], ['Competitive Advantage', 'Set you apart from competitors.'], ['Investment in Future Growth', 'It provides you with a strong brand foundation.']] },
    ],
  },
  {
    slug: 'branding-services', name: 'Branding', group: 'Design',
    blurb: 'Building a strong and cohesive brand presence that resonates with your audience.',
    list: ['Brand Identity', 'Business Stationery', 'Style Guides', 'Social Media Covers', 'Poster Design'],
    h1: 'Transform Your Business with Expert Brand Identity Designs',
    title: 'Dover Brand Identity Design Services to *Elevate Your Brand*',
    intro: 'At Northlane Design Agency (NDA), our brand identity design services turn your business vision into a cohesive brand image. Based in Dover, Delaware, we specialize in crafting logos, visual assets, color palettes, and style guides that reflect your story, engage your audience, and make your business unforgettable.',
    wall: [...many('brand', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12), ...many('Mobile-App', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12)],
    rows: { k: 'Brand Identity Services', title: 'One Look, *Everywhere You’re Seen*', body: 'Customers meet your brand in many places. We make sure it looks and feels the same in all of them.', items: [
      { name: 'Business Stationery', text: 'A well-designed card or letterhead still leaves an impression. We design business cards, letterheads, envelopes and email signatures that share the same colors, type and spacing as your logo, so every message you send looks like it came from an established business.', pic: { quad: many('brand', 1, 2, 3, 6) } },
      { name: 'Social Media & Web Banners', text: 'Your profile is often the first thing people check. We create covers, banners and post designs sized for each platform, so your pages look complete and visitors know straight away that they’ve found the right company.', pic: { quad: many('brand', 5, 7, 8, 10) } },
      { name: 'Branded Merchandise', text: 'T-shirts, bags, mugs and car stickers carry your name into places that ads can’t reach. We prepare artwork that suits each product and its printing method, so your brand looks just as good on fabric as it does on a screen.', pic: { quad: many('brand', 4, 9, 11, 12) } },
      { name: 'Complete Brand Identity', text: 'When everything is designed together, it works together. We bring your logo, color palette, typography and visual assets into one clear identity with a style guide, so your team, printers and partners always know how to use it.', pic: { img: img('BRANDING-2') } },
    ] },
    packs: { k: 'Branding Packages', title: 'We Have Services *for Everyone*', body: 'We provide support services to assist your brand in obtaining that crucial assistance it requires. The following packages may help you meet your requirements.', tab: 'Branding Kit' },
    cycle: { title: 'How We Work, *Brand Identity Design Process*', items: [['Discovery & Strategy', 'We’ll get to know your unique story, target audience, and business goals.'], ['Concept & Design', 'We’ll create several initial brand identity concepts for you to review and give feedback on.'], ['Refinement & Approval', 'We’ll work closely with you to revise and perfect every detail, from colors and typography to imagery, until you absolutely love the result.'], ['Delivery & Support', 'All the final assets in various formats, a complete brand guideline document, and ongoing help as your brand grows.']] },
    flow: [
      { t: 'gallery', k: 'Custom Digital Branding & Social Media Visuals', title: 'Strategic Visual Marketing Assets Designed for the *Social Presence*', tabs: ['Branding'] },
      { t: 'split', k: 'Why Accurate Branding Matters', title: 'Why Your Brand Identity Design *Deserves Precision*', body: 'A strong brand tells your story before you speak. It builds trust, recognition, and loyalty. From every touch point, your logo, website, social media, and your visual identity should be consistent, clear, and memorable. With NDA, we ensure every design decision reflects your values and connects with your market.', img: img('portfolio-2') },
      bundleCta,
      { t: 'split', k: 'Branding Services', title: 'Garner Attention with One of the *Leading Brand Design Services*', body: 'We specialize in custom poster design services that grab attention instantly. Whether placed in retail stores, office spaces, or coffee shop bulletin boards, our posters deliver strong visual impact and reinforce your brand identity. With high-quality colors, modern typography, and creative layouts, we design posters in all sizes and formats that highlight your message.', img: img('BRANDING-1-scaled') },
    ],
  },
  {
    slug: 'social-media-marketing', name: 'Social Media Marketing', group: 'Marketing & AI',
    blurb: 'Engaging strategies to boost your brand’s online presence and reach.',
    list: ['Content Creation', 'Facebook & Instagram Ads', 'Community Management', 'Page Optimization', 'Monthly Reporting'],
    h1: 'Dominate Your Market with Strategic Social Media Marketing in Dover',
    title: 'We Craft Data-Driven *SMM Strategies* to Amplify Your Brand',
    intro: 'In today’s digital landscape, a powerful social media presence isn’t an option, it’s essential. Our Dover-based team of experts leverages platforms like Facebook, Instagram, LinkedIn, and more to connect you with your ideal customers. Stop guessing and start growing. Get your free social media audit today.',
    img: img('smm-2'),
    rows: { k: 'Social Media Services', title: 'More Than *Just Posting*', body: 'Good social media takes planning, design and conversation. We look after all three.', items: [
      { name: 'Content Creation', text: 'People scroll fast, so your posts need a reason to stop them. Our copywriters and designers plan a monthly calendar and create graphics, captions and short-form ideas in your brand’s style, so your pages stay active and never feel repetitive.', pic: { posts: many('brand', 9, 4) } },
      { name: 'Facebook & Instagram Ads', text: 'Ads work best when they reach a small group of the right people. We define your audience, prepare the creatives and set up the campaigns, then keep watching the numbers and move your budget towards what brings in real enquiries.', pic: { img: img('SMM2') } },
      { name: 'Community Management', text: 'A comment left without an answer is a customer left waiting. We reply to questions and comments in your tone of voice, pass on anything that needs your attention, and help turn casual followers into people who know and trust your business.', pic: { posts: many('brand', 12, 11) } },
      { name: 'Page Optimization & Reporting', text: 'Before we promote a page, we make sure it’s worth visiting, with a clear description, matching visuals and working contact buttons. Every month you get a report in plain language that shows what we did, what it achieved and what comes next.', pic: { posts: many('brand', 3, 8) } },
    ] },
    packs: { k: 'Pricing Plans', title: 'Affordable SMM Packages *Designed for Growth*', body: 'Transparent pricing for every business goal. Choose the plan that’s right for you, or contact us for a custom solution.', tab: 'Social Media' },
    cycle: { title: 'Your Roadmap to Social Media Success: *A Proven, Transparent Framework*', items: [['Deep Dive & Strategy Blueprint', 'We immerse ourselves in your brand, industry, target audience, and business objectives, then develop a custom social media strategy tailored specifically to your goals.'], ['Content Creation & Campaign Launch', 'Our team develops compelling, high-quality content, manages your content calendar and launches precisely targeted Facebook and Instagram campaigns.'], ['Optimization, Reporting & Scaling', 'We continuously monitor key performance indicators (KPIs) to optimize your campaigns. You’ll receive clear, easy-to-understand monthly reports.'], ['Result-Driven Campaigns', 'By combining data-driven insights with creative strategies, we help you build brand awareness, drive engagement, and generate high-quality leads.']] },
    flow: [
      { t: 'cta', title: '*Beyond the Feed:* Compelling Creative That Captures Attention', body: 'A successful SMM strategy is powered by stunning visuals. Our creative team designs everything you need to stand out, from polished social media graphics and ad creatives to cohesive branding assets. We ensure your visual identity is professional, memorable, and optimized for every platform.' },
      { t: 'split', k: 'SMM Services', title: 'Garner Attention With One Of The Leading *Poster Design Services* Today', body: 'Our well-designed posters grab attention wherever you decide to display them. Whether on the side of a building or coffee shop bulletin boards, our posters make an ideal advertisement for your business. We deliver design solutions in all sizes, colors, and fonts in pristine quality so that they become a brilliant introduction for your business.', img: img('SMM2') },
    ],
  },
  {
    slug: 'seo-services', name: 'SEO Services', group: 'Marketing & AI',
    blurb: 'Optimizing your website for higher rankings and better visibility in search results.',
    list: ['SEO Audit', 'Keyword Research', 'On-Page Optimization', 'Off-Page SEO', 'Local SEO'],
    h1: 'Climb Google’s Rankings with Dover’s Premier SEO Services',
    title: 'We Drive Organic Traffic and Deliver *Real Results*',
    intro: 'In a crowded digital marketplace, visibility is everything. Our expert SEO team uses proven on-page, off-page, and technical SEO tactics to put your business in front of the customers who are actively searching for you. Stop being your industry’s best-kept secret. Request your free SEO analysis today and discover your growth potential.',
    img: img('seo-2'),
    rows: { k: 'What Our SEO Covers', title: 'Get Found By *People Already Searching*', body: 'SEO isn’t one trick. It’s a set of steady improvements that build on each other.', items: [
      { name: 'Audit & Keyword Research', text: 'We start by finding out what is holding your website back and what your customers really type into Google. That gives us a realistic list of search terms and a clear order of work, instead of guesses.', pic: { art: 'search' } },
      { name: 'On-Page & Off-Page SEO', text: 'On your website we improve titles, content, speed and internal links, so that search engines understand every page. Beyond it, we build citations and earn relevant links from other sites, which helps show that your business can be trusted.', pic: { art: 'links' } },
      { name: 'Local SEO & Reporting', text: 'For businesses that serve a local area, showing up nearby matters most. We strengthen your local presence, follow your rankings and traffic, and send reports you can read without a dictionary, along with a plan for the next month.', pic: { art: 'growth' } },
    ] },
    packs: { k: 'SEO Pricing Plans', title: 'Affordable SEO Packages *Built for Every Website*', body: 'Transparent, results-driven SEO packages. Select the plan that fits your Website needs, or let us build a custom strategy just for you.', tab: 'SEO' },
    cycle: { title: 'Your Blueprint for Search Engine Dominance: *A Data-First Approach*', items: [['Comprehensive SEO Audit & Keyword Research', 'A thorough technical SEO audit identifies any issues holding you back, while keyword research uncovers the high-value search terms your customers are using.'], ['On-Page Optimization & Content Strategy', 'We meticulously optimize every critical on-page element, from Meta titles and descriptions to header tags and content quality.'], ['Off-Page SEO & Authority Building', 'We build high-quality backlinks from reputable sources, signalling to Google that your website is trustworthy and relevant.'], ['Transparent Reporting & Continuous Improvement', 'Detailed periodic reports track your keyword rankings, organic traffic growth, and other key metrics.']] },
    flow: [
      bundleCta,
      { t: 'split', k: 'SEO Services', title: 'More Than SEO: A *Full-Service Digital Partner*', body: 'Great SEO drives traffic, but great design converts it. While our core focus is on getting you ranked, our creative design services ensure that your visitors have a seamless and engaging experience. From website UI/UX to compelling ad creatives, we build digital experiences that work in harmony with your SEO strategy.', img: img('seo-1') },
    ],
  },
  {
    slug: 'ai-automation-services', name: 'AI Automation', group: 'Marketing & AI', isNew: true,
    blurb: 'Putting repetitive work on autopilot so your team can focus on customers.',
    list: ['AI Chatbots', 'Workflow Automation', 'Lead Follow-Up', 'CRM Integration', 'AI Voice Agents'],
    h1: 'AI Automation Services for Growing Businesses',
    title: 'Let the Busywork *Run Itself*',
    intro: 'Missed calls, slow replies and copy-paste admin cost you customers. We build practical AI automations that answer enquiries, qualify leads, book appointments and keep your tools in sync, around the clock and in your brand’s voice.',
    art: 'ai',
    rows: { k: 'What We Automate', title: 'Practical Automations That *Save You Time*', body: 'We start with the tasks that eat up your week, and automate them one at a time.', items: [
      { name: 'AI Chatbots & Assistants', text: 'We set up assistants on your website, WhatsApp and social inboxes using your own services, prices and policies. They answer common questions at any hour, collect lead details and hand over to a person whenever one is needed, so customers never feel stuck talking to a machine.', pic: { art: 'chat' } },
      { name: 'Workflow Automation', text: 'Replies, reminders, invoices and weekly reports follow the same steps every time, which makes them perfect to automate. We connect the tools you already use so information moves between them by itself, and your team stops copying it by hand.', pic: { art: 'flow' } },
      { name: 'Lead Follow-Up & CRM', text: 'The first business to reply often wins the job. New enquiries are answered, qualified and saved to your CRM within moments, followed by friendly reminders, so no lead is forgotten on a busy day.', pic: { art: 'pipe' } },
      { name: 'AI Voice Agents', text: 'When your team can’t pick up, a voice agent can. It greets the caller, answers simple questions, takes down the details and books an appointment, then sends you a short summary so you know what to do next.', pic: { art: 'voice' } },
    ] },
    packs: { k: 'AI Automation Packages', title: 'Start Small, *Automate More Later*', body: 'One-time setup prices. Monthly fees of the AI and software platforms you use are separate and explained before we start.', tab: 'AI Automation' },

    cycle: { title: 'A Simple Path from *Manual to Automatic*', items: [['Workflow Audit', 'We map how work gets done today and find the tasks worth automating first.'], ['Build & Integrate', 'You approve a clear plan, then we build the workflows and connect them to your website, CRM and inboxes.'], ['Test with Real Cases', 'Every automation is checked against real scenarios before it reaches a customer.'], ['Launch & Support', 'Your team learns how to use it, and we refine the system as your business changes.']] },
    flow: [
      { t: 'cta', title: 'What Would You Do With *an Extra Day a Week?*', body: 'Tell us what takes up your time and get a free estimation.' },
    ],
    faqs: [['What can be automated in a small business?', 'Common starting points are enquiry replies, appointment booking, lead follow-up, review requests, invoicing reminders and reporting.'], ['Do I need to change the software I use?', 'Usually not. We start with the tools you already have and only suggest a change when something can’t be connected.'], ['Will customers still be able to reach a person?', 'Yes. Every assistant we build includes a clear hand-over to your team.'], ['How much does it cost?', 'Our packages are listed on this page. Larger projects depend on the number of workflows and integrations, and we confirm the price before we start.']],
  },
  ...bookServices,
]
export const serviceGroups = ['Design', 'Marketing & AI', 'Book Publishing']
