/**
 * Insights articles, written for Faizan Khokhar.
 *
 * Each article is a list of content blocks, rendered by
 * src/app/insights/[slug]/page.tsx. To publish a new article, add it to
 * `insightArticles` with a `publishedAt` date (YYYY-MM-DD). An article appears
 * on the site from that date (Pakistan time) onwards, so a future date
 * schedules it: the Insights pages and sitemap re-check every hour, with no
 * new deploy needed. Articles are shown newest first. Keep facts checkable: link official sources in `sources`, and
 * never invent client results or statistics.
 */

export type InsightCategory =
  | "Paid Ads & Tracking"
  | "Outbound & Lead Generation"
  | "Websites & Automation"
  | "Social & Sourcing";

export type InsightBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "tip"; title: string; text: string };

export interface InsightArticle {
  slug: string;
  title: string;
  category: InsightCategory;
  /** First publication date, YYYY-MM-DD. */
  publishedAt: string;
  /** Last meaningful update, YYYY-MM-DD. Defaults to publishedAt. */
  updatedAt?: string;
  /** One or two sentences shown on the Insights index and as the intro. */
  summary: string;
  seoTitle: string;
  seoDescription: string;
  relatedServiceSlugs: string[];
  body: InsightBlock[];
  sources?: { label: string; url: string }[];
}

export const insightCategories: InsightCategory[] = [
  "Paid Ads & Tracking",
  "Outbound & Lead Generation",
  "Websites & Automation",
  "Social & Sourcing",
];

export const insightArticles: InsightArticle[] = [
  {
    slug: "meta-conversions-api-setup-guide",
    title: "Meta Conversions API (CAPI): A Practical Setup Guide",
    category: "Paid Ads & Tracking",
    publishedAt: "2026-12-15",
    summary:
      "Why the Meta Pixel alone misses conversions, how the Conversions API fills the gap, and the setup steps that matter most: the right events, deduplication, customer data and testing.",
    seoTitle: "Meta Conversions API (CAPI) Setup Guide | Faizan Khokhar",
    seoDescription:
      "A practical guide to setting up the Meta Conversions API alongside the Pixel: choosing events, deduplicating with event_id, improving Event Match Quality and testing.",
    relatedServiceSlugs: ["marketing-technology", "performance-marketing"],
    body: [
      {
        type: "p",
        text: "If you run Meta ads, the campaigns can only optimise towards the conversions Meta can actually see. For years that meant the Meta Pixel: a piece of JavaScript in the visitor's browser that reports page views, add-to-carts, leads and purchases. The problem is that a browser is an unreliable messenger. Ad blockers, browser privacy features, slow pages and people closing the tab before the thank-you page finishes loading all mean some conversions never reach Meta.",
      },
      {
        type: "p",
        text: "The Conversions API (CAPI) is Meta's answer. It lets your server send the same events directly to Meta, so a purchase or a lead is reported even when the browser drops it. When it is set up properly, Meta gets a more complete picture of what your ads are producing, which helps both reporting and how the algorithm finds new buyers.",
      },
      { type: "h2", text: "The Pixel and CAPI work together" },
      {
        type: "p",
        text: "CAPI is not a replacement for the Pixel. Meta's own recommendation is a redundant setup: send the same events from the browser and from the server, to the same Pixel (dataset) ID. The browser event carries rich context about the visit, and the server event makes sure the conversion is not lost. Meta then matches the two copies and keeps one.",
      },
      {
        type: "p",
        text: "That last part is where most setups go wrong. If Meta cannot tell that the browser purchase and the server purchase are the same purchase, it counts both, your reported conversions double, and your cost per purchase looks better than it really is.",
      },
      { type: "h2", text: "Step 1: Decide which events matter" },
      {
        type: "p",
        text: "Start with the few events that map to real business outcomes, not every click on the site. For most businesses that is a short list:",
      },
      {
        type: "ul",
        items: [
          "E-commerce: ViewContent, AddToCart, InitiateCheckout and Purchase.",
          "Lead generation: Lead, CompleteRegistration or Schedule, depending on what a qualified enquiry looks like for you.",
          "Purchase events need a value and a currency. Without them, Meta cannot optimise for revenue or report return on ad spend.",
        ],
      },
      {
        type: "p",
        text: "Use Meta's standard event names wherever they fit, and spell them exactly the same way in the browser and on the server. 'Purchase' and 'purchase' are two different events.",
      },
      { type: "h2", text: "Step 2: Choose how to send server events" },
      {
        type: "p",
        text: "There is no single right way to implement CAPI. The best option depends on your platform, budget and how much control you need:",
      },
      {
        type: "ul",
        items: [
          "Platform integrations: Shopify, WooCommerce and other platforms offer built-in or partner integrations. They are the fastest to set up, but you get less control over exactly what is sent.",
          "Meta's Conversions API Gateway: set up from Events Manager and hosted in your own cloud account or by a hosting partner, useful when you want server events without writing code.",
          "Server-side Google Tag Manager: a server container (self-hosted or through a hosting provider) receives events from the website and forwards them to Meta. This is my usual choice when a business already uses GTM, because one setup can also feed GA4 and other platforms.",
          "A direct integration from your backend: the most control and the most development work. Best for custom checkouts and CRMs, where the server already knows when a sale or qualified lead happens.",
        ],
      },
      { type: "h2", text: "Step 3: Get deduplication right" },
      {
        type: "p",
        text: "Meta deduplicates a browser event and a server event when two things match: the event name and the event ID. In the Pixel the ID is passed as eventID, and in the Conversions API it is event_id. Both must carry the same value for the same action.",
      },
      {
        type: "ul",
        items: [
          "For purchases, the order ID is the natural event ID. It is unique and both the browser and the server already know it.",
          "For other events, generate a unique ID when the action happens and pass the same ID to the Pixel and to the server.",
          "According to Meta's documentation, when matching events arrive within 48 hours of each other, only the first is counted, and if they arrive within about five minutes, the browser event is preferred.",
        ],
      },
      {
        type: "tip",
        title: "Quick check",
        text: "In Events Manager, open the event and look at the deduplication information. If browser and server events are both being counted for the same purchases, the event IDs are not matching.",
      },
      { type: "h2", text: "Step 4: Send good customer information" },
      {
        type: "p",
        text: "Meta has to match each server event to a person on its platforms before the event can be used for attribution and optimisation. It does that using the customer information parameters you send with the event, and it scores the result as Event Match Quality (EMQ) in Events Manager.",
      },
      {
        type: "ul",
        items: [
          "Contact details such as email (em), phone (ph), first name (fn) and last name (ln) must be normalised and hashed with SHA-256 before sending. Meta does not accept unhashed contact information.",
          "Browser identifiers are sent as they are: the client IP address, the user agent, the fbp cookie and the fbc click ID that comes from the fbclid parameter on ad clicks.",
          "Meta treats email and the click ID (fbc) as high-priority match keys, so make sure they are captured where they exist.",
          "external_id, such as your own customer or lead ID, helps Meta connect events from the same person over time.",
        ],
      },
      {
        type: "p",
        text: "Only send customer data you are allowed to send. Your privacy policy should say that you share data with Meta for advertising, and in regions with consent rules, the server should respect the same consent choice as the browser.",
      },
      { type: "h2", text: "Step 5: Include the required fields" },
      {
        type: "p",
        text: "Every website event sent through CAPI needs a small set of fields. Missing one is a common reason events are rejected or cannot be used:",
      },
      {
        type: "ul",
        items: [
          "event_name, event_time and action_source (set to 'website' for website events).",
          "event_source_url, the page where the action happened.",
          "client_user_agent and the user_data object with your customer information parameters.",
          "Send events in real time. Meta's API rejects events with an event_time more than seven days in the past.",
        ],
      },
      { type: "h2", text: "Step 6: Test before you trust it" },
      {
        type: "ol",
        items: [
          "Use the Test Events tool in Events Manager with a test event code, and complete a real test purchase or form submission.",
          "Confirm that both the browser and server versions arrive, and that they are deduplicated.",
          "Check the Diagnostics tab for warnings about missing parameters, formatting or duplicate events.",
          "After a week of live traffic, compare Meta's purchase count with the orders in your store or the leads in your CRM. They will never match perfectly, but a large gap in either direction means something is still wrong.",
        ],
      },
      { type: "h2", text: "Common mistakes I look for in audits" },
      {
        type: "ul",
        items: [
          "The Pixel and the server use different event names or different Pixel IDs.",
          "event_id is missing on one side, so every conversion is counted twice.",
          "Purchase fires again when a customer reloads the thank-you page.",
          "Value and currency are missing, or the value includes shipping and tax on one side but not the other.",
          "Email addresses are hashed twice, or not normalised (spaces and capital letters) before hashing.",
          "A plugin and a manual setup both send the same events, without anyone noticing.",
        ],
      },
      {
        type: "p",
        text: "None of this is glamorous, but it is the foundation every Meta campaign optimises on. Fix the data first, then scale the budget. If you want a second pair of eyes on your setup, I'm happy to look at it with you.",
      },
    ],
    sources: [
      {
        label: "Meta: Handling duplicate Pixel and Conversions API events",
        url: "https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events",
      },
      {
        label: "Meta: Conversions API server event parameters",
        url: "https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/server-event",
      },
      {
        label: "Meta: Customer information parameters",
        url: "https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/customer-information-parameters",
      },
      {
        label: "Meta: Conversions API best practices",
        url: "https://developers.facebook.com/docs/marketing-api/conversions-api/best-practices",
      },
    ],
  },
  {
    slug: "cold-email-deliverability-guide",
    title: "Email Deliverability: How to Keep Cold Emails Out of Spam",
    category: "Outbound & Lead Generation",
    publishedAt: "2026-12-16",
    summary:
      "What Gmail, Yahoo and Outlook now require from senders, and the domain setup, warm-up, list hygiene and writing habits that keep cold email landing in the inbox.",
    seoTitle: "Cold Email Deliverability Guide: SPF, DKIM, DMARC | Faizan Khokhar",
    seoDescription:
      "How to keep cold emails out of spam: Gmail and Outlook sender requirements, SPF, DKIM and DMARC, separate sending domains, warm-up, list cleaning and spam-rate limits.",
    relatedServiceSlugs: ["email-marketing", "lead-generation"],
    body: [
      {
        type: "p",
        text: "A cold email campaign can have the perfect list and the perfect copy and still produce nothing, because the emails are quietly landing in spam. Deliverability is the part of outbound that nobody sees until it breaks, and it breaks faster than most people expect.",
      },
      {
        type: "p",
        text: "Mailbox providers like Gmail and Outlook decide where your email goes based on three things: whether you can prove the email really comes from your domain, how your domain and sending servers have behaved in the past, and how recipients react to what you send. This guide covers all three.",
      },
      { type: "h2", text: "What the big mailbox providers require" },
      {
        type: "p",
        text: "Since 2024, Gmail and Yahoo have enforced clear rules for senders, and Outlook followed in 2025. The headline requirements:",
      },
      {
        type: "ul",
        items: [
          "Gmail requires every sender to authenticate with SPF or DKIM.",
          "Senders who send more than 5,000 messages a day to Gmail must have SPF, DKIM and a DMARC record (a policy of p=none is the minimum), with the From domain aligned.",
          "Marketing and subscription emails from those senders must support one-click unsubscribe, and unsubscribe requests must be honoured within 48 hours.",
          "Gmail asks senders to keep their user-reported spam rate below 0.1% and never let it reach 0.3%.",
          "Outlook began enforcing SPF, DKIM and DMARC for domains sending more than 5,000 emails a day to its consumer addresses in May 2025. Non-compliant mail goes to junk first and can later be rejected.",
        ],
      },
      {
        type: "p",
        text: "Most cold email programmes send far less than 5,000 emails a day per domain, but set up all three records anyway. They cost nothing, they prove you are who you say you are, and they protect your domain from being spoofed.",
      },
      { type: "h2", text: "Step 1: Protect your main domain" },
      {
        type: "p",
        text: "Your company domain carries your everyday email: invoices, client conversations and password resets. If cold outreach damages its reputation, all of that suffers. That is why most outbound teams send cold email from separate domains that look related to the main brand, and point those domains' websites to the main site.",
      },
      {
        type: "ul",
        items: [
          "Register one or more secondary domains that are clearly yours, not lookalikes designed to confuse anyone.",
          "Set up SPF, DKIM and DMARC on every sending domain, using the records your email provider gives you.",
          "Create a small number of real inboxes per domain, with real names, profile photos and signatures.",
        ],
      },
      { type: "h2", text: "Step 2: Warm up slowly" },
      {
        type: "p",
        text: "A brand-new domain has no reputation. If it suddenly sends hundreds of cold emails, it looks exactly like a spammer. Increase volume gradually over several weeks, starting with low daily numbers per inbox and normal two-way email activity.",
      },
      {
        type: "p",
        text: "Even after warm-up, keep daily volume per inbox modest. Many outbound teams stay in a conservative range of a few dozen cold emails per inbox per day, and add more inboxes when they need more volume rather than pushing one inbox harder. The exact safe number depends on your domain's history and how recipients respond, so watch the signals in Step 5 rather than treating any number as guaranteed.",
      },
      { type: "h2", text: "Step 3: Send only to addresses that exist" },
      {
        type: "p",
        text: "Bounces are one of the fastest ways to damage a sending domain. Every email to an address that does not exist tells the receiving server that you do not know who you are writing to.",
      },
      {
        type: "ul",
        items: [
          "Verify every list with an email verification tool before it goes into a campaign.",
          "Be careful with catch-all domains, which accept every address and so cannot be verified fully.",
          "Remove hard bounces immediately and never send to them again.",
          "A common rule of thumb is to keep bounce rates in the low single digits, ideally around 2% or below. If a campaign goes above that, stop and clean the list.",
        ],
      },
      { type: "h2", text: "Step 4: Write emails people do not report" },
      {
        type: "p",
        text: "Spam complaints matter more than anything else you control. The best protection is sending to the right people in the first place: a tightly defined list of companies and roles that genuinely have the problem you solve.",
      },
      {
        type: "ul",
        items: [
          "Keep the first email short, in plain text, with one clear and easy ask.",
          "Personalise with something real and relevant, not just a first-name merge field.",
          "Avoid attachments and multiple links in the first touch. One link, or none, is safer.",
          "Open tracking adds an invisible image and click tracking rewrites your links, which some filters dislike. If you use them, set up a custom tracking domain. Many teams leave open tracking off for first-touch cold email and judge campaigns on replies instead.",
          "Give people an easy way to say no, even in cold email. A simple 'reply stop and I won't follow up' line costs you very little and prevents spam reports.",
        ],
      },
      { type: "h2", text: "Step 5: Monitor and react" },
      {
        type: "ul",
        items: [
          "Google Postmaster Tools shows your spam rate, authentication results and compliance status for Gmail recipients.",
          "DMARC reports show who is sending email using your domain and whether it passes authentication.",
          "Run occasional inbox placement tests across Gmail and Outlook addresses before scaling a campaign.",
          "Watch reply rates. A sudden drop with no change in copy or targeting is often the first sign of a deliverability problem.",
          "When bounces or complaints spike, pause the affected inboxes, find the cause and fix it before sending again.",
        ],
      },
      {
        type: "tip",
        title: "Legal note",
        text: "Rules for unsolicited business email vary by country, from CAN-SPAM in the United States to GDPR and PECR in Europe and the UK. Always identify yourself honestly, include a way to opt out, and check the rules for the countries you target. This is general guidance, not legal advice.",
      },
      { type: "h2", text: "A short checklist before any campaign" },
      {
        type: "ol",
        items: [
          "SPF, DKIM and DMARC pass on every sending domain.",
          "New domains and inboxes have been warmed up.",
          "The list is verified, targeted and free of hard bounces.",
          "The email is short, relevant, plain and easy to say no to.",
          "Daily volume per inbox is modest, and someone is watching the results.",
        ],
      },
      {
        type: "p",
        text: "Deliverability is not a one-time setup. It is a habit. If your outbound is getting fewer replies than it used to, the infrastructure is the first place I would look.",
      },
    ],
    sources: [
      {
        label: "Google: Email sender guidelines",
        url: "https://support.google.com/a/answer/81126",
      },
      {
        label: "Google: Email sender guidelines FAQ",
        url: "https://support.google.com/a/answer/14229414",
      },
      {
        label: "Microsoft: Outlook's requirements for high-volume senders",
        url: "https://techcommunity.microsoft.com/blog/microsoftdefenderforoffice365blog/strengthening-email-ecosystem/4399730",
      },
    ],
  },
  {
    slug: "linkedin-outreach-that-gets-replies",
    title: "LinkedIn Outreach That Gets Replies: A Practical Guide",
    category: "Outbound & Lead Generation",
    publishedAt: "2026-12-17",
    summary:
      "How to prepare your profile, choose the right people, write connection requests and follow-ups that start real conversations, stay within LinkedIn's limits, and use automation tools like Dripify carefully.",
    seoTitle: "LinkedIn Outreach Guide: Targeting, Messages & Limits | Faizan Khokhar",
    seoDescription:
      "LinkedIn outreach guide: profile set-up, Sales Navigator targeting, connection requests, follow-ups, invitation limits and using automation carefully.",
    relatedServiceSlugs: ["linkedin-outreach", "lead-generation"],
    body: [
      {
        type: "p",
        text: "LinkedIn is where most B2B buyers spend their professional time online, which makes it one of the best places to start sales conversations. It is also where buyers are most tired of being pitched. The difference between outreach that works and outreach that gets ignored is rarely the tool. It is who you contact, what you say first, and whether your profile gives them a reason to reply.",
      },
      { type: "h2", text: "Step 1: Fix your profile before you send anything" },
      {
        type: "p",
        text: "Almost everyone you contact will look at your profile before accepting. In a few seconds it should tell them who you help, with what, and why you are credible.",
      },
      {
        type: "ul",
        items: [
          "Headline: say what you do and for whom in plain words, not just your job title.",
          "Photo and banner: a clear, friendly photo, and a banner that repeats your offer.",
          "About section: a short explanation of the problems you solve, written for the buyer, not for a recruiter.",
          "Featured section: link to your website, a case study or a useful resource.",
          "Recent activity: a few genuine posts or comments show you are a real, active person.",
        ],
      },
      { type: "h2", text: "Step 2: Choose fewer, better-fit people" },
      {
        type: "p",
        text: "Write down your ideal customer before you search: the industry, company size, location, and the roles that feel the problem and can make the decision. Then build small lists that match it closely. LinkedIn Sales Navigator helps here, with filters for role, seniority, company headcount, geography and signals like people who have posted recently or changed jobs.",
      },
      {
        type: "p",
        text: "A list of 200 well-chosen people will almost always outperform 2,000 loosely matched ones, because acceptance and reply rates are higher and fewer people ignore or report you.",
      },
      { type: "h2", text: "Step 3: Respect the limits" },
      {
        type: "p",
        text: "LinkedIn limits how many connection requests you can send, and it does not publish an official number. In practice, most accounts report a cap of around 100 invitations per rolling week, sometimes more for older, well-established accounts. Premium and Sales Navigator do not meaningfully raise that cap. InMail messages are separate and do not count towards it.",
      },
      {
        type: "ul",
        items: [
          "Spread requests across the week instead of sending them in one burst.",
          "Withdraw old invitations that have been pending for weeks. A large pile of ignored requests is a bad signal.",
          "If people often ignore your requests or click 'I don't know this person', LinkedIn can restrict you further. Better targeting fixes that faster than anything else.",
        ],
      },
      { type: "h2", text: "Step 4: Write a connection request that is not a pitch" },
      {
        type: "p",
        text: "The connection request has one job: to get accepted. A short, specific reason to connect works better than a sales message. For example:",
      },
      {
        type: "tip",
        title: "Example connection note",
        text: "Hi Sara, I saw your post on rising ad costs for DTC skincare brands. I work on Meta ads and tracking for e-commerce teams and thought it would be good to connect.",
      },
      {
        type: "p",
        text: "If you cannot find something genuine to mention, sending the request without a note is often better than a generic template.",
      },
      { type: "h2", text: "Step 5: Follow up like a person" },
      {
        type: "p",
        text: "Once someone accepts, do not paste a pitch into the chat straight away. A simple sequence works well:",
      },
      {
        type: "ol",
        items: [
          "A short thank-you with a relevant question or observation about their business, with no ask.",
          "A few days later, something useful: a short insight, a relevant resource or a quick idea specific to them.",
          "Only then a soft ask, such as 'Would it be useful if I shared how we approached this for a similar brand?' or an offer of a short call.",
          "If there is no reply after one or two follow-ups, stop. Engaging with their posts keeps you visible without being pushy.",
        ],
      },
      { type: "h2", text: "Using automation tools carefully" },
      {
        type: "p",
        text: "Tools like Dripify can take the repetitive work off your hands: sending connection requests on a schedule, following up with people who accept, and stopping the sequence when someone replies. I use Dripify in my own LinkedIn campaigns. Automation does not change what makes outreach work, though. It repeats whatever you set up, so a weak list or a pushy message simply fails faster.",
      },
      {
        type: "p",
        text: "LinkedIn watches for activity that looks automated and can restrict accounts that behave like bots, so set up any tool to act like a careful person rather than a machine:",
      },
      {
        type: "ul",
        items: [
          "Start slowly, especially with a newer account or a new campaign, and raise daily volumes gradually while staying well under the weekly invitation limit.",
          "Send during working hours, at a human pace, with gaps between actions.",
          "Write for a narrow audience. Use variables for names and companies, but make the note read as if it was written for that group.",
          "Make sure the sequence stops the moment someone replies, and answer every reply yourself.",
          "Watch your acceptance rate and any warnings from LinkedIn. If acceptance drops or a warning appears, pause the campaign and fix the targeting or the message before you restart.",
          "Run one tool per LinkedIn account, not several at once.",
        ],
      },
      {
        type: "p",
        text: "Set up this way, automation saves hours every week without turning your outreach into spam. The conversations that follow are still yours to have.",
      },
      { type: "h2", text: "Step 6: Measure what matters" },
      {
        type: "ul",
        items: [
          "Acceptance rate tells you whether your targeting and profile are right.",
          "Reply rate tells you whether your first messages are relevant.",
          "Meetings booked, and the quality of those meetings, tell you whether the whole system is working.",
          "Change one thing at a time, such as the audience, the first message or the offer, so you know what made the difference.",
        ],
      },
      {
        type: "p",
        text: "LinkedIn works best alongside other channels. Posting useful content makes people more likely to accept your requests, and combining LinkedIn with a well-run cold email programme gives every prospect two ways to hear from you. Treat it as a place to start relationships, not to send ads, and it will keep producing conversations long after spammier approaches have burned out.",
      },
    ],
    sources: [
      {
        label: "LinkedIn Help: Invitation limit reached",
        url: "https://www.linkedin.com/help/billing/answer/a550555",
      },
      {
        label: "LinkedIn Help: Automated activity on LinkedIn",
        url: "https://www.linkedin.com/help/linkedin/answer/90586",
      },
    ],
  },
  {
    slug: "b2b-lead-generation-system",
    title: "Lead Generation That Doesn't Depend on Luck: Building a Predictable Pipeline",
    category: "Outbound & Lead Generation",
    publishedAt: "2026-12-18",
    summary:
      "A practical framework for building a lead generation system: who you target, what you offer, which channels to use, how fast you follow up, and how to measure cost per qualified lead.",
    seoTitle: "Lead Generation System: A Practical Framework | Faizan Khokhar",
    seoDescription:
      "How to build a predictable lead generation system: defining your ideal customer, offers, choosing channels (ads, cold email, LinkedIn), follow-up speed, qualification and tracking.",
    relatedServiceSlugs: ["lead-generation", "performance-marketing", "email-marketing"],
    body: [
      {
        type: "p",
        text: "Many small and growing businesses get most of their customers from referrals. Referrals are great, but they are not something you can turn up when you need more work. Lead generation is about building a system that brings in a steady flow of potential customers you can predict, measure and improve.",
      },
      {
        type: "p",
        text: "A good system has six parts: a clear target, an offer worth responding to, the right channels, a place to capture interest, fast follow-up, and measurement that tells you what is working. Skipping any one of them is usually why lead generation 'doesn't work' for a business.",
      },
      { type: "h2", text: "1. Know exactly who you are looking for" },
      {
        type: "p",
        text: "Before choosing channels, define your ideal customer in specific terms: industry, size, location, budget, the role of the person who buys, and the problem that makes them start looking. 'Small businesses' is not a target. 'E-commerce brands doing their own Meta ads, spending a few thousand dollars a month, whose founder still manages marketing' is.",
      },
      {
        type: "p",
        text: "The clearer this is, the easier everything else becomes: your ad targeting, your outbound lists, your messaging and even which leads you politely turn away.",
      },
      { type: "h2", text: "2. Give people a reason to raise their hand" },
      {
        type: "p",
        text: "'Contact us' is not an offer. People respond when there is something valuable and low-risk in it for them. Good lead generation offers usually take little time for the prospect and give them something useful straight away:",
      },
      {
        type: "ul",
        items: [
          "A free audit of something specific, such as their ad account, tracking setup or email deliverability.",
          "A short consultation with a clear outcome, not a disguised sales pitch.",
          "A practical resource like a checklist, template or calculator, in exchange for an email address.",
        ],
      },
      { type: "h2", text: "3. Pick one or two channels and do them properly" },
      {
        type: "p",
        text: "There are only a handful of ways to reach new customers. Each has different strengths:",
      },
      {
        type: "ul",
        items: [
          "Paid ads on Meta, Google, TikTok or LinkedIn: fast to start and easy to scale, but you pay for every click and need solid tracking to know what is working. Instant lead forms bring more leads at a lower cost, but often lower quality than a landing page with a few qualifying questions.",
          "Cold email: direct and highly targeted, especially for B2B. It depends on good lists, relevant messages and careful deliverability.",
          "LinkedIn outreach: ideal when your buyers are professionals with visible job titles, and slower but more personal than email.",
          "Content and SEO: slow to build, but leads keep arriving long after the work is done, and they usually arrive already trusting you.",
          "Referrals and partnerships: often the highest quality, and worth making systematic with a simple ask after every successful project.",
        ],
      },
      {
        type: "p",
        text: "Trying all of them at once usually means doing all of them badly. Start with the one or two channels where your ideal customers already spend time, and add more once those are working.",
      },
      { type: "h2", text: "4. Capture interest without friction" },
      {
        type: "p",
        text: "Wherever a lead comes from, they need a simple next step. A focused landing page with one goal, a short form and a clear promise of what happens next will outperform a busy homepage. Ask only for what you need to qualify and follow up, and consider letting qualified leads book a call directly through a calendar link.",
      },
      { type: "h2", text: "5. Follow up fast, and keep following up" },
      {
        type: "p",
        text: "Interest fades quickly. A lead who fills in a form and hears nothing for two days has often moved on or spoken to a competitor. Respond as quickly as you realistically can, ideally within the same working day.",
      },
      {
        type: "ul",
        items: [
          "Send an automatic confirmation immediately, so the person knows their request arrived and what happens next.",
          "Put every lead into a CRM, even a simple one, with its source, status and next action.",
          "Plan several follow-ups across different days and channels. Many deals happen after the second or third touch, not the first.",
        ],
      },
      { type: "h2", text: "6. Qualify, then measure what matters" },
      {
        type: "p",
        text: "Not every lead is a good lead. Agree on a simple definition of a qualified lead, for example the right type of company, a real need, and a budget and timeline that fit, and track how many of your leads meet it.",
      },
      {
        type: "p",
        text: "Then measure the system with numbers that connect to revenue, not vanity metrics:",
      },
      {
        type: "ul",
        items: [
          "Cost per qualified lead, not just cost per lead.",
          "Lead-to-meeting and meeting-to-customer rates for each channel.",
          "The source of every customer, captured with UTM parameters on links and a source field in your CRM.",
          "For paid ads, send qualified leads and sales back to the ad platforms, through the Meta Conversions API or offline conversion imports, so the algorithms optimise for leads that turn into revenue, not just form fills.",
        ],
      },
      {
        type: "tip",
        title: "A simple weekly review",
        text: "Once a week, look at leads by source, how many were qualified, how many became meetings, and what each cost. Make one change to the weakest step, and check the effect the following week.",
      },
      { type: "h2", text: "Common reasons lead generation stalls" },
      {
        type: "ul",
        items: [
          "The target is too broad, so the message speaks to nobody in particular.",
          "The offer asks for a big commitment, such as a sales call, before giving any value.",
          "Leads arrive, but nobody follows up quickly or consistently.",
          "Tracking stops at the form fill, so budgets go to whatever produces the most leads, not the best customers.",
          "Too many channels are started at once, and none gets enough attention to work.",
        ],
      },
      {
        type: "p",
        text: "Lead generation is less about a clever trick and more about connecting these parts and improving them steadily. Get the target, offer, channel, follow-up and measurement working together, and the pipeline stops depending on luck.",
      },
    ],
  },
];

/** Published articles, newest first. */
/** Today's date in Pakistan time, as YYYY-MM-DD. */
export function todayInPakistan(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Karachi",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/** True once the article's publish date (Pakistan time) has arrived. */
export function isInsightLive(article: InsightArticle, now: Date = new Date()): boolean {
  return article.publishedAt <= todayInPakistan(now);
}

/** Articles that are live today, newest first. */
export function getPublishedInsights(now: Date = new Date()): InsightArticle[] {
  return insightArticles
    .filter((article) => isInsightLive(article, now))
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

/** A live article by slug; scheduled (future) articles return undefined. */
export function getInsightBySlug(slug: string, now: Date = new Date()): InsightArticle | undefined {
  return insightArticles.find(
    (article) => article.slug === slug && isInsightLive(article, now),
  );
}

/** Rough reading time from the article body, at about 220 words per minute. */
export function readingTimeMinutes(article: InsightArticle): number {
  const words = article.body
    .flatMap((block) =>
      "items" in block ? block.items : "title" in block ? [block.title, block.text] : [block.text],
    )
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

/** Formats YYYY-MM-DD as e.g. "15 Dec 2026". */
export function formatInsightDate(isoDate: string): string {
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
