/**
 * Insights articles, written for Faizan Khokhar.
 *
 * Each article is a list of content blocks, rendered by
 * src/app/insights/[slug]/page.tsx. To publish a new article, add it to
 * `insightArticles` with a `publishedAt` date (YYYY-MM-DD). An article appears
 * on the site from that date (Pakistan time) onwards, so a future date
 * schedules it: the Insights pages and sitemap re-check every hour, with no
 * new deploy needed. Articles are shown newest first. Keep facts checkable: link official sources in `sources`, and
 * never invent client results or statistics. Every article needs a one-sentence
 * `shortAnswer`.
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
  /**
   * One sentence that answers the article's main question directly, shown in a
   * "Short answer" box at the top of the article. Search engines and AI tools
   * quote this kind of line, so keep it plain and complete on its own.
   */
  shortAnswer: string;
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
    title: "How I Set Up Meta's Conversions API (and What Usually Goes Wrong)",
    category: "Paid Ads & Tracking",
    publishedAt: "2026-12-15",
    updatedAt: "2026-12-17",
    summary: "The Pixel on its own misses sales. This is how I set up the Conversions API next to it: which events to send, how to stop double counting, what customer data to pass, and how I test it before trusting the numbers.",
    shortAnswer: "Keep the Pixel and run the Conversions API next to it, send the same key events from both with a matching event ID so Meta counts each sale once, and test it all in Events Manager before you trust the numbers.",
    seoTitle: "Meta Conversions API (CAPI) Setup Guide | Faizan Khokhar",
    seoDescription: "How I set up the Meta Conversions API alongside the Pixel: choosing events, deduplicating with event_id, improving Event Match Quality and testing.",
    relatedServiceSlugs: ["marketing-technology", "performance-marketing"],
    body: [
      {
        type: "p",
        text: "If you run Meta ads, Meta can only optimise for the conversions it can see. For a long time that meant the Pixel, the bit of JavaScript on your site that tells Meta when someone views a product, adds to cart, fills in a form or buys.",
      },
      {
        type: "p",
        text: "The trouble is that the browser isn't a reliable messenger. Ad blockers, privacy settings, slow thank-you pages and people closing the tab too early all mean some conversions never reach Meta. You see fewer purchases in Ads Manager than in your store, and the algorithm learns from half the picture.",
      },
      {
        type: "p",
        text: "The Conversions API (CAPI) fixes most of that. Your server sends the same events straight to Meta, so a sale still gets reported when the browser drops it. This is how I set it up, in the order I'd do it.",
      },
      { type: "h2", text: "Keep the Pixel. CAPI runs next to it" },
      {
        type: "p",
        text: "A lot of people think CAPI replaces the Pixel. It doesn't. Meta recommends a redundant setup, where the same events go from the browser and from the server to the same Pixel (dataset) ID. The browser event brings context about the visit, the server event makes sure the conversion isn't lost, and Meta matches the two and keeps one.",
      },
      {
        type: "p",
        text: "That matching step is where things usually go wrong. If Meta can't tell that the browser purchase and the server purchase are the same order, it counts both. Your conversions double, your cost per purchase looks better than it really is, and you end up scaling campaigns on numbers that were never real.",
      },
      { type: "h2", text: "Start with the events that matter" },
      {
        type: "p",
        text: "I don't try to track every click. I start with the handful of events that line up with money coming in:",
      },
      {
        type: "ul",
        items: [
          "For an online store: ViewContent, AddToCart, InitiateCheckout and Purchase.",
          "For lead generation: Lead, CompleteRegistration or Schedule, depending on what a real enquiry looks like for the business.",
          "Purchase always needs a value and a currency. Without them Meta can't optimise for revenue or show you return on ad spend.",
        ],
      },
      {
        type: "p",
        text: "Use Meta's standard event names where they fit, and spell them the same way on both sides. As far as Meta is concerned, 'Purchase' and 'purchase' are two different events.",
      },
      { type: "h2", text: "Choose how the server events get sent" },
      {
        type: "p",
        text: "There's no single right way to do this. It depends on your platform, your budget and how much control you want.",
      },
      {
        type: "ul",
        items: [
          "Platform integrations. Shopify, WooCommerce and most big platforms have a built-in or partner integration. It's the quickest route, but you don't get much say in what's sent.",
          "Meta's Conversions API Gateway. You set it up from Events Manager and host it in your own cloud account or through a hosting partner. Good if you want server events without writing code.",
          "Server-side Google Tag Manager. A server container (self-hosted or through a provider) receives events from your site and passes them on to Meta. If a business already uses GTM, this is usually what I go for, because the same setup can feed GA4 and other platforms too.",
          "A direct integration from your backend. The most control and the most development work. It makes sense for custom checkouts and CRMs, where the server already knows the moment a sale or a qualified lead happens.",
        ],
      },
      { type: "h2", text: "Get deduplication right" },
      {
        type: "p",
        text: "Meta treats a browser event and a server event as the same action when two things match: the event name and the event ID. In the Pixel the ID is called eventID, and in the Conversions API it's event_id. Both need to carry the same value for the same action.",
      },
      {
        type: "ul",
        items: [
          "For purchases I use the order ID. It's unique, and both the browser and the server already have it.",
          "For other events, generate a unique ID when the action happens and pass that same ID to the Pixel and to the server.",
          "Meta's documentation says that when matching events arrive within 48 hours of each other, only the first one counts. If they arrive within about five minutes, the browser event is the one kept.",
        ],
      },
      {
        type: "tip",
        title: "Quick check",
        text: "Open the event in Events Manager and look at the deduplication details. If browser and server events are both being counted for the same purchases, your event IDs aren't matching.",
      },
      { type: "h2", text: "Send good customer information" },
      {
        type: "p",
        text: "Before Meta can use a server event, it has to work out which person on Facebook or Instagram it belongs to. It does that with the customer information you send, and it scores how well that worked as Event Match Quality (EMQ) in Events Manager.",
      },
      {
        type: "ul",
        items: [
          "Email (em), phone (ph), first name (fn) and last name (ln) have to be normalised and hashed with SHA-256 before you send them. Meta won't accept them unhashed.",
          "Browser details go as they are: the client IP address, the user agent, the fbp cookie and the fbc click ID, which comes from the fbclid parameter on ad clicks.",
          "Meta treats email and the click ID (fbc) as high-priority match keys, so I make sure those are captured whenever they exist.",
          "external_id, your own customer or lead ID, helps Meta link events from the same person over time.",
        ],
      },
      {
        type: "p",
        text: "Only send data you're allowed to send. Your privacy policy should say you share data with Meta for advertising, and where consent rules apply, the server should follow the same choice the visitor made in the browser.",
      },
      { type: "h2", text: "Don't skip the required fields" },
      {
        type: "p",
        text: "Every website event sent through CAPI needs a few fields. Leave one out and the event can be rejected or ignored:",
      },
      {
        type: "ul",
        items: [
          "event_name, event_time, and action_source set to 'website'.",
          "event_source_url, the page where the action happened.",
          "client_user_agent, plus the user_data object with the customer information above.",
          "Send events in real time. Meta's API rejects events whose event_time is more than seven days old.",
        ],
      },
      { type: "h2", text: "Test it before you trust it" },
      {
        type: "ol",
        items: [
          "Open Test Events in Events Manager, use a test event code, and go through a real test purchase or form submission yourself.",
          "Check that both the browser and the server versions show up, and that they're deduplicated.",
          "Look at the Diagnostics tab for warnings about missing parameters, formatting or duplicates.",
          "After a week of real traffic, compare Meta's purchase count with the orders in your store or the leads in your CRM. They'll never match exactly, but a big gap either way means something's still off.",
        ],
      },
      { type: "h2", text: "What I look for when I audit a setup" },
      {
        type: "ul",
        items: [
          "The Pixel and the server using different event names, or different Pixel IDs.",
          "event_id missing on one side, so every conversion is counted twice.",
          "Purchase firing again when someone reloads the thank-you page.",
          "Value and currency missing, or shipping and tax included on one side but not the other.",
          "Emails hashed twice, or hashed before spaces and capital letters were cleaned up.",
          "A plugin and a manual setup both sending the same events, and nobody noticing.",
        ],
      },
      {
        type: "p",
        text: "None of this is exciting work, but every Meta campaign optimises on this data. I'd always fix the tracking before putting more budget in. If you'd like me to look over your setup, get in touch.",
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
    title: "How to Keep Your Cold Emails Out of Spam",
    category: "Outbound & Lead Generation",
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-17",
    summary: "What Gmail, Yahoo and Outlook expect from senders now, and the domain setup, warm-up, list cleaning and writing habits that keep cold email landing in the inbox.",
    shortAnswer: "Send from separate, warmed-up domains with SPF, DKIM and DMARC in place, email only verified addresses, keep each inbox to a modest daily volume, and write short, plain, relevant emails that nobody has a reason to report.",
    seoTitle: "Cold Email Deliverability Guide: SPF, DKIM, DMARC | Faizan Khokhar",
    seoDescription: "How to keep cold emails out of spam: Gmail and Outlook sender rules, SPF, DKIM and DMARC, separate sending domains, warm-up, list cleaning and spam-rate limits.",
    relatedServiceSlugs: ["email-marketing", "lead-generation"],
    body: [
      {
        type: "p",
        text: "You can have a great list and a well-written email and still get nothing back, because the emails are quietly going to spam. Deliverability is the part of outbound nobody notices until it breaks, and it tends to break sooner than people expect.",
      },
      {
        type: "p",
        text: "Gmail and Outlook decide where your email lands based on roughly three things: whether you can prove the email really comes from your domain, how your domain and sending servers have behaved before, and how people react to what you send. I'll go through each one.",
      },
      { type: "h2", text: "What Gmail, Yahoo and Outlook ask for now" },
      {
        type: "p",
        text: "Gmail and Yahoo started enforcing clear sender rules in 2024, and Outlook followed in 2025. The main points:",
      },
      {
        type: "ul",
        items: [
          "Gmail requires every sender to authenticate with SPF or DKIM.",
          "If you send more than 5,000 messages a day to Gmail, you need SPF, DKIM and a DMARC record (p=none at minimum), with your From domain aligned.",
          "Those bulk senders also need one-click unsubscribe on marketing and subscription emails, and have to honour unsubscribes within 48 hours.",
          "Gmail wants your user-reported spam rate below 0.1%, and it should never reach 0.3%.",
          "Since May 2025, Outlook has enforced SPF, DKIM and DMARC for domains sending more than 5,000 emails a day to its consumer addresses. Mail that doesn't comply goes to junk first and can later be rejected.",
        ],
      },
      {
        type: "p",
        text: "Most cold email campaigns send nowhere near 5,000 a day from one domain. I'd still set up all three records. They're free, they prove you are who you say you are, and they stop other people spoofing your domain.",
      },
      { type: "h2", text: "Keep cold email off your main domain" },
      {
        type: "p",
        text: "Your main domain carries the email you can't afford to lose: invoices, client conversations, password resets. If cold outreach hurts its reputation, all of that suffers too. That's why I'd send cold email from separate domains that are clearly related to the brand, and point those domains to the main website.",
      },
      {
        type: "ul",
        items: [
          "Register secondary domains that are obviously yours, not lookalikes meant to confuse anyone.",
          "Set up SPF, DKIM and DMARC on every sending domain, using the records your email provider gives you.",
          "Create a few real inboxes on each domain, with real names, photos and signatures.",
        ],
      },
      { type: "h2", text: "Warm up slowly" },
      {
        type: "p",
        text: "A new domain has no reputation at all. If it suddenly sends hundreds of cold emails, it looks exactly like a spammer. Build volume gradually over several weeks, starting with a small number of emails per inbox per day and normal back-and-forth email activity.",
      },
      {
        type: "p",
        text: "Even after warm-up, I'd keep each inbox to a few dozen cold emails a day. When a campaign needs more volume, add inboxes rather than pushing one inbox harder. No number is guaranteed safe, though. It depends on the domain's history and how people respond, so watch the signals further down instead of trusting a fixed limit.",
      },
      { type: "h2", text: "Only send to addresses that exist" },
      {
        type: "p",
        text: "Bounces damage a sending domain fast. Every email to an address that doesn't exist tells the receiving server you don't really know who you're writing to.",
      },
      {
        type: "ul",
        items: [
          "Run every list through an email verification tool before it goes into a campaign.",
          "Be careful with catch-all domains. They accept every address, so you can't fully verify them.",
          "Remove hard bounces straight away and never email them again.",
          "A common rule of thumb is to keep bounces in the low single digits, ideally around 2% or lower. If a campaign goes above that, I'd pause it and clean the list.",
        ],
      },
      { type: "h2", text: "Write emails people don't report" },
      {
        type: "p",
        text: "Spam complaints matter more than anything else you control. The best protection is emailing the right people in the first place: a tight list of companies and roles that actually have the problem you solve.",
      },
      {
        type: "ul",
        items: [
          "Keep the first email short and in plain text, with one simple ask.",
          "Personalise with something real and relevant. A first-name merge field on its own doesn't count.",
          "Skip attachments, and keep links to one or none in the first email.",
          "Open tracking adds an invisible image and click tracking rewrites your links, and some filters don't like either. If you use them, set up a custom tracking domain. For first-touch cold email I'd usually leave open tracking off and judge the campaign on replies.",
          "Make it easy to say no. A simple line like 'reply stop and I won't follow up' costs you almost nothing and saves you spam reports.",
        ],
      },
      { type: "h2", text: "Keep an eye on it" },
      {
        type: "ul",
        items: [
          "Google Postmaster Tools shows your spam rate, authentication results and compliance status for Gmail recipients.",
          "DMARC reports tell you who's sending email with your domain and whether it passes authentication.",
          "Before scaling a campaign, run an inbox placement test across a few Gmail and Outlook addresses.",
          "Watch reply rates. If they drop suddenly and you haven't changed the copy or the targeting, deliverability is the first thing I'd check.",
          "If bounces or complaints spike, pause the affected inboxes, find out why and fix it before sending again.",
        ],
      },
      {
        type: "tip",
        title: "Legal note",
        text: "Rules for unsolicited business email differ by country, from CAN-SPAM in the US to GDPR and PECR in Europe and the UK. Always say honestly who you are, include a way to opt out, and check the rules for the countries you're emailing. This is general guidance, not legal advice.",
      },
      { type: "h2", text: "My checklist before a campaign goes out" },
      {
        type: "ol",
        items: [
          "SPF, DKIM and DMARC pass on every sending domain.",
          "New domains and inboxes have been warmed up.",
          "The list is verified, well targeted and has no hard bounces.",
          "The email is short, relevant, plain and easy to say no to.",
          "Daily volume per inbox is modest, and someone is actually watching the results.",
        ],
      },
      {
        type: "p",
        text: "Deliverability isn't something you set up once and forget. If your outbound is getting fewer replies than it used to, the sending setup is where I'd look first, and I'm happy to take a look at yours.",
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
    title: "LinkedIn Outreach That Actually Gets Replies",
    category: "Outbound & Lead Generation",
    publishedAt: "2026-12-17",
    summary: "How I approach LinkedIn outreach: getting your profile ready, picking fewer and better people, writing connection requests that aren't pitches, following up like a person, and using tools like Dripify carefully.",
    shortAnswer: "Sort out your profile first, contact a small list of well-chosen people, send connection requests with a genuine reason instead of a pitch, and follow up a couple of times like a person, with any automation set up to behave like one too.",
    seoTitle: "LinkedIn Outreach Guide: Targeting, Messages & Limits | Faizan Khokhar",
    seoDescription: "LinkedIn outreach guide: profile set-up, Sales Navigator targeting, connection requests, follow-ups, invitation limits and using automation carefully.",
    relatedServiceSlugs: ["linkedin-outreach", "lead-generation"],
    body: [
      {
        type: "p",
        text: "LinkedIn is where most B2B buyers spend their working time online, so it's one of the best places to start a sales conversation. It's also where they're most tired of being pitched.",
      },
      {
        type: "p",
        text: "In my view, the tool you use matters much less than who you contact, what you say first, and whether your profile gives them a reason to reply. Here's how I'd approach it.",
      },
      { type: "h2", text: "Sort out your profile first" },
      {
        type: "p",
        text: "Almost everyone you contact will look at your profile before they accept. In a few seconds it should tell them who you help, how, and why they should believe you.",
      },
      {
        type: "ul",
        items: [
          "Headline: say what you do and who for, in plain words. A job title alone won't do it.",
          "Photo and banner: a clear, friendly photo, and a banner that repeats what you offer.",
          "About: a short explanation of the problems you solve, written for a buyer rather than a recruiter.",
          "Featured: a link to your website, a case study or something genuinely useful.",
          "Activity: a few real posts or comments show there's an actual person behind the profile.",
        ],
      },
      { type: "h2", text: "Contact fewer people, and pick them well" },
      {
        type: "p",
        text: "Before you search, write down who your ideal customer is: industry, company size, location, and the roles that feel the problem and can make the decision. Then build small lists that match it closely. Sales Navigator helps a lot here, with filters for role, seniority, headcount and location, and signals like recent posts or job changes.",
      },
      {
        type: "p",
        text: "I'd take a list of 200 well-chosen people over 2,000 loose matches. More of them accept, more of them reply, and fewer ignore or report you.",
      },
      { type: "h2", text: "Stay within the limits" },
      {
        type: "p",
        text: "LinkedIn limits how many connection requests you can send, and it doesn't publish the number. Most people report a cap of around 100 invitations per rolling week, sometimes more for older, well-established accounts. Premium and Sales Navigator don't really raise it. InMail is separate and doesn't count towards it.",
      },
      {
        type: "ul",
        items: [
          "Spread requests through the week instead of sending them all in one go.",
          "Withdraw invitations that have been pending for weeks. A big pile of ignored requests doesn't look good.",
          "If lots of people ignore your requests or click 'I don't know this person', LinkedIn can restrict you further. Better targeting fixes that faster than anything else.",
        ],
      },
      { type: "h2", text: "Don't pitch in the connection request" },
      {
        type: "p",
        text: "The connection request has one job, which is getting accepted. A short, specific reason to connect works far better than a sales message. Something like this:",
      },
      {
        type: "tip",
        title: "Example connection note",
        text: "Hi Sara, I saw your post on rising ad costs for DTC skincare brands. I work on Meta ads and tracking for e-commerce teams and thought it would be good to connect.",
      },
      {
        type: "p",
        text: "If you can't find anything genuine to mention, sending the request with no note is often better than a generic template.",
      },
      { type: "h2", text: "Follow up like a person" },
      {
        type: "p",
        text: "When someone accepts, don't paste your pitch into the chat straight away. A simple sequence works well:",
      },
      {
        type: "ol",
        items: [
          "A short thank-you with a relevant question or observation about their business. No ask yet.",
          "A few days later, something useful: a quick insight, a relevant resource or an idea specific to them.",
          "Only then a soft ask, like 'Would it help if I shared how we approached this for a similar brand?', or an offer of a short call.",
          "If there's no reply after one or two follow-ups, stop. Liking and commenting on their posts keeps you visible without being pushy.",
        ],
      },
      { type: "h2", text: "Using automation tools carefully" },
      {
        type: "p",
        text: "Tools like Dripify take the repetitive work off your hands: sending connection requests on a schedule, following up with people who accept, and stopping the sequence as soon as someone replies. I use Dripify in my own LinkedIn campaigns. Automation won't fix a bad campaign, though. It repeats whatever you set up, so a weak list or a pushy message just fails faster.",
      },
      {
        type: "p",
        text: "LinkedIn watches for activity that looks automated and can restrict accounts that behave like bots. So whatever tool you use, set it up to act like a careful person:",
      },
      {
        type: "ul",
        items: [
          "Start slowly, especially with a newer account or a new campaign, and raise daily volume gradually while staying well under the weekly invitation limit.",
          "Send during working hours, at a human pace, with gaps between actions.",
          "Write for a narrow audience. Variables for names and companies are fine, but the note should read like it was written for that group.",
          "Make sure the sequence stops the moment someone replies, and answer every reply yourself.",
          "Watch your acceptance rate and any warnings from LinkedIn. If acceptance drops or a warning shows up, pause the campaign and fix the targeting or the message before restarting.",
          "Run one tool per LinkedIn account, never several at once.",
        ],
      },
      {
        type: "p",
        text: "Set up like this, automation saves hours every week without turning your outreach into spam. The conversations that come out of it are still yours to have.",
      },
      { type: "h2", text: "Measure what matters" },
      {
        type: "ul",
        items: [
          "Acceptance rate tells you whether your targeting and profile are right.",
          "Reply rate tells you whether your first messages are relevant.",
          "Meetings booked, and how good those meetings are, tell you whether the whole thing is working.",
          "Change one thing at a time, like the audience, the first message or the offer, so you know what made the difference.",
        ],
      },
      {
        type: "p",
        text: "LinkedIn works best alongside other channels. Posting useful content makes people more likely to accept your requests, and pairing LinkedIn with a well-run cold email campaign gives each prospect two ways to hear from you. Use it to start relationships rather than to push offers, and it'll keep bringing in conversations long after spammier approaches have burned out. If you'd like help setting this up, send me a message.",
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
    title: "Lead Generation That Doesn't Depend on Luck",
    category: "Outbound & Lead Generation",
    publishedAt: "2026-12-18",
    summary: "The six parts I'd put in place to make lead generation predictable: a clear target, an offer worth replying to, the right channels, an easy next step, fast follow-up, and numbers that tie back to revenue.",
    shortAnswer: "Lead generation becomes predictable when six things work together: a clear target customer, an offer worth replying to, one or two channels done properly, an easy next step, fast follow-up, and numbers tied to revenue rather than form fills.",
    seoTitle: "Lead Generation System: A Practical Framework | Faizan Khokhar",
    seoDescription: "How to build predictable lead generation: your ideal customer, offers, channels (ads, cold email, LinkedIn), follow-up speed, qualification and tracking.",
    relatedServiceSlugs: ["lead-generation", "performance-marketing", "email-marketing"],
    body: [
      {
        type: "p",
        text: "A lot of small and growing businesses get most of their work from referrals. Referrals are great, but you can't turn them up when you need more work. Lead generation means building something that brings in a steady flow of potential customers you can predict, measure and improve.",
      },
      {
        type: "p",
        text: "The way I see it, a working system has six parts: a clear target, an offer worth responding to, the right channels, an easy way to show interest, fast follow-up, and numbers that tell you what's working. When lead generation 'doesn't work' for a business, one of these is usually missing.",
      },
      { type: "h2", text: "1. Know exactly who you're looking for" },
      {
        type: "p",
        text: "Before picking channels, describe your ideal customer properly: industry, size, location, budget, who makes the buying decision, and the problem that makes them start looking. 'Small businesses' isn't a target. 'E-commerce brands running their own Meta ads, spending a few thousand dollars a month, where the founder still handles marketing' is.",
      },
      {
        type: "p",
        text: "The clearer this is, the easier everything else gets: ad targeting, outbound lists, messaging, and even which leads you politely say no to.",
      },
      { type: "h2", text: "2. Give people a reason to put their hand up" },
      {
        type: "p",
        text: "'Contact us' isn't really an offer. People respond when there's something useful in it for them and very little risk. The offers that work best usually take the prospect a few minutes and give them something valuable straight away:",
      },
      {
        type: "ul",
        items: [
          "A free audit of something specific, like their ad account, tracking setup or email deliverability.",
          "A short call with a clear outcome. Not a sales pitch in disguise.",
          "A practical resource such as a checklist, template or calculator, in exchange for an email address.",
        ],
      },
      { type: "h2", text: "3. Pick one or two channels and do them properly" },
      {
        type: "p",
        text: "There are only a handful of ways to reach new customers, and each has its own strengths:",
      },
      {
        type: "ul",
        items: [
          "Paid ads on Meta, Google, TikTok or LinkedIn. Quick to start and easy to scale, but you pay for every click and need solid tracking to know what's working. Instant lead forms bring more leads for less money, but they're often lower quality than a landing page with a few qualifying questions.",
          "Cold email. Direct and very targeted, especially for B2B. It depends on good lists, relevant messages and careful deliverability.",
          "LinkedIn outreach. Ideal when your buyers are professionals with visible job titles. Slower than email, but more personal.",
          "Content and SEO. Slow to build, but leads keep coming long after the work is done, and they usually arrive already trusting you.",
          "Referrals and partnerships. Often the best quality, and worth making a habit of with a simple ask after every successful project.",
        ],
      },
      {
        type: "p",
        text: "Trying all of them at once usually means doing all of them badly. I'd start with the one or two channels where your ideal customers already spend their time, and add more once those are working.",
      },
      { type: "h2", text: "4. Make the next step easy" },
      {
        type: "p",
        text: "Wherever a lead comes from, they need a simple next step. A focused landing page with one goal, a short form and a clear promise of what happens next will beat a busy homepage. Only ask for what you need to qualify and follow up, and think about letting qualified leads book a call directly through a calendar link.",
      },
      { type: "h2", text: "5. Follow up fast, and keep following up" },
      {
        type: "p",
        text: "Interest fades quickly. Someone who fills in a form and hears nothing for two days has often moved on or spoken to a competitor. Reply as fast as you realistically can, ideally the same working day.",
      },
      {
        type: "ul",
        items: [
          "Send an automatic confirmation straight away, so they know their request arrived and what happens next.",
          "Put every lead into a CRM, even a simple one, with its source, status and next step.",
          "Plan several follow-ups across different days and channels. Plenty of deals come after the second or third touch, not the first.",
        ],
      },
      { type: "h2", text: "6. Qualify, then measure what matters" },
      {
        type: "p",
        text: "Not every lead is a good lead. Agree on a simple definition of a qualified lead, for example the right type of company, a real need, and a budget and timeline that fit, and track how many of your leads meet it.",
      },
      {
        type: "p",
        text: "Then judge the system on numbers that connect to revenue:",
      },
      {
        type: "ul",
        items: [
          "Cost per qualified lead, not just cost per lead.",
          "Lead-to-meeting and meeting-to-customer rates for each channel.",
          "Where every customer came from, captured with UTM parameters on your links and a source field in your CRM.",
          "For paid ads, send qualified leads and sales back to the ad platforms, through the Meta Conversions API or offline conversion imports, so the algorithms optimise for leads that turn into revenue, not just form fills.",
        ],
      },
      {
        type: "tip",
        title: "A simple weekly review",
        text: "Once a week, look at leads by source, how many were qualified, how many turned into meetings and what each one cost. Change one thing at the weakest step, and check the effect the next week.",
      },
      { type: "h2", text: "Why lead generation usually stalls" },
      {
        type: "ul",
        items: [
          "The target is too broad, so the message doesn't speak to anyone in particular.",
          "The offer asks for a big commitment, like a sales call, before giving anything useful.",
          "Leads come in, but nobody follows up quickly or consistently.",
          "Tracking stops at the form fill, so budget goes to whatever brings the most leads instead of the best customers.",
          "Too many channels start at once, and none gets enough attention to work.",
        ],
      },
      {
        type: "p",
        text: "There's no clever trick here. Get the target, offer, channels, follow-up and measurement working together, improve them a little every week, and the pipeline stops depending on luck. If you'd like help putting this together for your business, let's talk.",
      },
    ],
  },
  {
    slug: "meta-google-tiktok-ads-guide",
    title: "How I'd Plan Paid Ads on Meta, Google and TikTok",
    category: "Paid Ads & Tracking",
    publishedAt: "2026-12-24",
    summary: "Before spending more on Meta, Google or TikTok ads, this is the groundwork I'd do: the numbers to work out first, the tracking to check, a simple account structure, creative testing, giving campaigns time to learn, and judging it all on real sales.",
    shortAnswer: "Work out your break-even cost per sale and check your tracking before you spend, start on the platform that matches how your customers buy, keep the account simple, let the creative do the targeting, and judge everything on real sales.",
    seoTitle: "Meta, Google & TikTok Ads: How I Plan Campaigns | Faizan Khokhar",
    seoDescription: "How I'd plan paid ads on Meta, Google and TikTok: break-even numbers, tracking checks, simple account structure, learning phases, creative and budgets.",
    relatedServiceSlugs: ["performance-marketing", "marketing-technology"],
    body: [
      {
        type: "p",
        text: "When paid ads aren't working, people usually blame the targeting or the creative. Quite often the problem started before the first ad went live. Nobody worked out what a customer is worth, the tracking wasn't checked, and the budget got split across more campaigns than it could support.",
      },
      {
        type: "p",
        text: "This is how I'd plan paid ads on Meta, Google and TikTok, roughly in the order I'd do it. The three platforms work differently, but the groundwork is the same.",
      },
      { type: "h2", text: "Work out what you can afford to pay for a customer" },
      {
        type: "p",
        text: "Before I touch an ad account, I want a few numbers: what an average order is worth (or what a new client is worth), your margin, and how many leads usually turn into customers. From those you can work out a break-even cost per sale. That's the most you can pay for a customer before the ads start losing you money.",
      },
      {
        type: "p",
        text: "Without that number, a report can be read any way you like. With it, you can say plainly whether a campaign is making money or not.",
      },
      {
        type: "tip",
        title: "Break-even maths, with made-up numbers",
        text: "Say a product sells for $60, and after product cost, shipping and fees you keep $24. You can pay up to $24 in ad spend for that sale and break even, so your break-even ROAS is 60 ÷ 24 = 2.5. Below that you lose money on the first order, and you'd need repeat purchases to make it worthwhile.",
      },
      { type: "h2", text: "Check the tracking before you spend" },
      {
        type: "p",
        text: "Meta, Google and TikTok all optimise towards the conversions you report to them. If the Pixel fires twice on every purchase, or a page view gets counted as a lead, the algorithm will happily go and find you more of the wrong thing.",
      },
      {
        type: "p",
        text: "So I'd make sure purchases or qualified leads are recorded correctly on each platform, with a value wherever money is involved, before any budget goes up. Server-side tracking, such as Meta's Conversions API, TikTok's Events API or Google's enhanced conversions, makes that data more complete. I've written a separate guide on setting up the Conversions API if you want the detail.",
      },
      { type: "h2", text: "Pick the platform by what people are doing there" },
      {
        type: "p",
        text: "The three platforms catch people at different moments, so I wouldn't split the budget evenly between them.",
      },
      {
        type: "ul",
        items: [
          "Google Search reaches people who are already looking for what you sell. For services and products people actively search for, it's usually where I'd start, because the intent is already there.",
          "Performance Max runs across Search, YouTube, Display, Discover, Gmail and Maps from one campaign. It can suit e-commerce with a good product feed, but I'd run it next to Search, not instead of it. Exact match keywords in a Search campaign get priority over it.",
          "Meta (Facebook and Instagram) is where you create demand. People aren't searching for you there, so the ad has to stop them scrolling and make the offer clear very quickly.",
          "TikTok is similar, but the ads need to look and sound like TikTok. I'd usually start with Spark Ads, which turn your own organic posts (or creators' posts, with their permission) into ads and keep the likes, comments and follows on the original post.",
        ],
      },
      {
        type: "p",
        text: "With a small budget, I'd pick one platform and do it properly before adding a second.",
      },
      { type: "h2", text: "Keep the account structure simple" },
      {
        type: "p",
        text: "Each platform needs a steady flow of conversions to learn who to show your ads to. Meta's own guidance is that an ad set's learning period settles after a minimum of about 50 optimisation events over seven days. Split a modest budget across eight ad sets and none of them gets there.",
      },
      {
        type: "p",
        text: "That's why I'd start with fewer campaigns and fewer ad sets, each with a clear job:",
      },
      {
        type: "ul",
        items: [
          "Prospecting, for people who don't know you yet.",
          "Retargeting, for people who visited, added to cart or engaged, with a different message (more on that below).",
          "On Google, Search campaigns split by intent: your brand name, your products or services, and competitor terms if you want them, so the budgets and results don't blur together.",
          "Lead generation and sales kept in separate campaigns if you run both, because they optimise for different things.",
        ],
      },
      { type: "h2", text: "Keep targeting broad and let the creative do the work" },
      {
        type: "p",
        text: "Targeting on Meta has changed a lot. With Advantage+ audience, the interests and audiences you add are treated as suggestions, and Meta will show your ads to other people when it expects better results. You can still set hard limits on location, minimum age, language and excluded custom audiences.",
      },
      {
        type: "p",
        text: "In practice the creative now does much of the targeting. A video that speaks directly to busy parents tends to find busy parents. So instead of testing ten interest groups, I'd test different angles: the problem you solve, a product demo, a common objection answered, a clear offer.",
      },
      {
        type: "p",
        text: "Test one thing at a time, give each test enough spend to mean something, and keep the winners running instead of replacing them every week.",
      },
      { type: "h2", text: "Leave it alone while it learns" },
      {
        type: "p",
        text: "Every platform has a learning period after launch or after a big change, and results jump around during it. The details differ:",
      },
      {
        type: "ul",
        items: [
          "On Meta, significant edits to an ad set can send it back into learning. If you need to make several changes, Meta suggests making them all at once so the ad set only goes through one learning period.",
          "On Google, Smart Bidding shows a Learning status for up to seven days after structural changes, such as a new bid strategy or new conversion goals. Google says budget and target changes don't trigger it, though results can take a conversion cycle or two to settle after a new target.",
          "On TikTok, a daily budget has to be more than $50 at campaign level and more than $20 per ad group. TikTok suggests raising a budget by no more than 40% at a time during learning (30% once it's out), and not changing it more often than every two days.",
        ],
      },
      {
        type: "p",
        text: "I'd set a review day each week, look at the numbers then, and leave things alone in between unless something is clearly broken.",
      },
      { type: "h2", text: "Give retargeting its own message" },
      {
        type: "p",
        text: "A lot of retargeting is just the same ad shown again to people who have already scrolled past it. I'd use it to answer the reason they didn't buy: delivery times, returns, price, proof that it works, or a reminder of what's still in their basket.",
      },
      {
        type: "p",
        text: "Keep the windows short for warm groups like cart abandoners, and exclude recent buyers so you're not paying to show ads to your own customers.",
      },
      { type: "h2", text: "Judge it on business numbers" },
      {
        type: "p",
        text: "Clicks, impressions and click-through rate help you work out why an ad is or isn't working, but they don't pay the bills. Each week I'd look at:",
      },
      {
        type: "ul",
        items: [
          "Cost per purchase or cost per qualified lead, compared with your break-even number.",
          "Revenue and ROAS reported by each platform, checked against what your store or CRM actually shows.",
          "Lead quality, from whoever follows the leads up.",
          "Which creative angles are still working and which are wearing out.",
        ],
      },
      {
        type: "p",
        text: "The platforms' numbers will never match your own records exactly, and each one gives itself credit in its own way. What matters is the trend, and whether more spend brings in more real customers.",
      },
      { type: "h2", text: "Mistakes I'd fix first" },
      {
        type: "ul",
        items: [
          "Optimising for clicks or traffic when what you actually want is sales or leads.",
          "Boosting posts instead of running campaigns with a proper conversion goal.",
          "Too many ad sets for the budget, so none of them gets out of learning.",
          "Changing budgets, audiences and ads every day, then blaming the platform for unstable results.",
          "Sending ad traffic to the homepage instead of a page that matches the ad.",
          "Running Google Search on broad match without anyone checking the search terms report.",
        ],
      },
      {
        type: "p",
        text: "If you'd like me to look over your Meta, Google or TikTok ads before you spend more, get in touch.",
      },
    ],
    sources: [
      {
        label: "Meta for Developers: Understanding and optimizing your ad campaign",
        url: "https://developers.meta.com/vr/resources/optimize-ad-campaign/",
      },
      {
        label: "Meta: Advantage+ audience",
        url: "https://www.facebook.com/business/ads/meta-advantage-plus/audience",
      },
      {
        label: "Google Ads Help: About Smart Bidding learning",
        url: "https://support.google.com/google-ads/answer/13020501",
      },
      {
        label: "TikTok Ads Manager: About budgets",
        url: "https://ads.tiktok.com/help/article/budget?lang=en",
      },
    ],
  },
  {
    slug: "lead-follow-up-automation",
    title: "How I'd Automate Lead Follow-Up So Nothing Slips Through",
    category: "Websites & Automation",
    publishedAt: "2027-01-04",
    summary: "How I'd get every enquiry from your website forms and lead ads into one CRM, send it to the right person, reply straight away and make sure someone actually follows up, without the whole thing breaking quietly.",
    shortAnswer: "Send every lead from every source into one CRM, route it to a named person with a fallback rule, reply automatically straight away, remind or reassign if nobody acts, and check regularly that nothing has quietly stopped working.",
    seoTitle: "Lead Follow-Up Automation: Forms and Lead Ads to CRM | Faizan Khokhar",
    seoDescription: "How to automate lead handling: send website forms and Meta and Google lead ads to one CRM, route each lead, reply fast, alert your team and catch errors.",
    relatedServiceSlugs: ["automation", "lead-generation", "marketing-technology"],
    body: [
      {
        type: "p",
        text: "For a lot of businesses, the leads are there. What goes wrong is what happens after someone fills in the form. Enquiries arrive from the website, Meta lead ads, Google lead forms, email and WhatsApp, and they end up in five different places. Someone copies them into a spreadsheet when they get a minute. Some get a reply the same day, some a few days later, and a few never get one.",
      },
      {
        type: "p",
        text: "Automation is good at fixing the dull part of this: getting every lead into one place, in front of the right person, with a reminder if nobody acts. It won't fix a weak offer or a slow sales process. It does stop leads you've already paid for from going cold in an inbox. This is how I'd set it up.",
      },
      { type: "h2", text: "Write down what happens now" },
      {
        type: "p",
        text: "Before I open any tool, I'd map the current process on paper. Every place a lead can come from, what happens to it next, who touches it and where it ends up. Include the awkward cases too: duplicates, spam, someone who enquires twice, a lead from outside the area you serve.",
      },
      {
        type: "p",
        text: "This step often shows that part of the problem is the process rather than the software. If nobody has agreed who replies to website leads, automating the hand-off just moves the confusion along faster. I'd fix the process first and automate it second.",
      },
      { type: "h2", text: "Get every lead into one place" },
      {
        type: "p",
        text: "Pick one home for your leads. A CRM is best, even a simple one. A well-organised Google Sheet can work for a very small team, as long as it's the only place leads live. Then connect each source to it:",
      },
      {
        type: "ul",
        items: [
          "Website forms. Most form tools and website builders can send each submission straight to a CRM or a webhook, so nobody has to forward emails around.",
          "Meta lead ads. Meta can pass each new lead on through a webhook as it comes in (it says these updates can take up to a few minutes), and plenty of CRMs and connector tools use this. Leads also sit in Leads Center in Meta Business Suite, but I wouldn't rely on someone remembering to check it.",
          "Google Ads lead forms. As well as CSV downloads, Google offers a webhook, a Zapier integration and its API. Google says these leads expire after 60 days, so if you're still downloading files by hand, do it often. Better still, connect it once and stop worrying about it.",
          "Phone calls, WhatsApp and email enquiries. These are harder to automate fully, so I'd give the team a quick way to log them, such as a short internal form that drops into the same CRM.",
        ],
      },
      {
        type: "p",
        text: "Whatever the source, bring the useful details across, not just the name and email. The answers to your form questions, the campaign or ad the lead came from and the UTM parameters on the link tell you who's worth calling first and which marketing is actually working.",
      },
      { type: "h2", text: "Decide who gets which lead" },
      {
        type: "p",
        text: "Routing rules should be simple enough that anyone on the team could explain them. The usual ones are by service, by location, by size of the deal, or taking turns between salespeople. I'd write the rules down in plain language before building anything.",
      },
      {
        type: "p",
        text: "Then add a fallback. A lead that doesn't match any rule should go to a named person, not into a folder nobody checks.",
      },
      { type: "h2", text: "Reply straight away, then get a human involved" },
      {
        type: "p",
        text: "The first reply can be automatic: a short message confirming you've got their request and saying what happens next. I'd keep it plain, send it from a real person's name, and include a booking link for anyone who's ready to talk now.",
      },
      {
        type: "p",
        text: "The more important part comes after that. Create a task for whoever owns the lead and alert them where they actually look, whether that's email, Slack or their phone. If the lead is still untouched after a set time, remind them or pass it to someone else. Pick a time limit that fits your business and stick to it.",
      },
      {
        type: "p",
        text: "I wouldn't automate the whole conversation. The automatic part buys you time and makes sure nothing is forgotten, but the real reply should come from someone who has read the enquiry.",
      },
      {
        type: "tip",
        title: "Test it with a fake lead",
        text: "Before switching anything on, send a test lead through every source with obviously fake details, like 'Test lead, please ignore'. Check it arrives once, with every field in the right place, reaches the right person and sets off the right alerts. Then delete the test records so they don't end up in your reports.",
      },
      { type: "h2", text: "Use the tools you already have first" },
      {
        type: "p",
        text: "Many CRMs have built-in workflows that can handle routing, tasks and reminders, so I'd check what yours can do before adding anything new. When two apps don't talk to each other, a connector tool like Zapier or Make fills the gap.",
      },
      {
        type: "p",
        text: "One thing worth knowing about Zapier: most of its triggers work by polling, which means Zapier checks the app for new data on a schedule. How often depends on your plan. It's every 15 minutes on Free, every 2 minutes on Professional and every minute on Team and Enterprise. Instant triggers, which use webhooks, don't have that wait. If a fast reply matters, I'd use an instant trigger wherever the app offers one.",
      },
      {
        type: "p",
        text: "I'd also avoid one giant workflow that does everything. A few small ones, each with a clear name and one job, are far easier to fix when something changes. And remember that lead details are personal data, so only send each tool the fields it needs, and connect apps using accounts the business owns rather than someone's personal login.",
      },
      { type: "h2", text: "Expect things to break, and notice when they do" },
      {
        type: "p",
        text: "Automations tend to fail quietly. Someone renames a form field, a password changes or an app connection expires, and leads stop arriving without anyone noticing for a week.",
      },
      {
        type: "ul",
        items: [
          "Send error notifications to someone who will actually read them.",
          "Look through the run history every week for the first month or so after launch.",
          "Compare counts regularly: leads in the ad platform against leads in the CRM. If the numbers don't match, something is leaking.",
          "Know your tool's limits. Zapier, for example, says it will turn off a Zap that has run more than 20 times in the past seven days and errored 95% of the time. That's sensible, but it means a broken Zap can go completely silent.",
          "Keep a short note for each automation: what starts it, what it does and who looks after it.",
        ],
      },
      { type: "h2", text: "Mistakes I'd watch for" },
      {
        type: "ul",
        items: [
          "Automating a process nobody has agreed on.",
          "Sending every lead to a shared inbox, where everyone assumes someone else will reply.",
          "No fallback rule, so unusual leads go nowhere.",
          "Automatic replies that sound like a robot or promise something the team can't deliver.",
          "Copying only the name and email, and losing the form answers and the lead source.",
          "Nobody checking for errors until a salesperson asks why it's gone quiet.",
        ],
      },
      {
        type: "p",
        text: "If your leads are spread across inboxes, spreadsheets and ad accounts and you'd like them handled properly, get in touch and I'll take a look.",
      },
    ],
    sources: [
      {
        label: "Meta for Developers: Retrieving lead ads leads",
        url: "https://developers.facebook.com/documentation/ads-commerce/marketing-api/guides/lead-ads/retrieving",
      },
      {
        label: "Google Ads Help: Download leads",
        url: "https://support.google.com/google-ads/answer/10089020",
      },
      {
        label: "Zapier: How Zap triggers work",
        url: "https://help.zapier.com/hc/en-us/articles/8496244568589",
      },
      {
        label: "Zapier: Zap is not running",
        url: "https://help.zapier.com/hc/en-us/articles/8496216132621",
      },
    ],
  },
];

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
