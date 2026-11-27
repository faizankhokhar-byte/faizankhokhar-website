export const siteConfig = {
  name: "Faizan Khokhar",
  title: "Digital Growth & Automation Specialist",
  supportingFocus:
    "Performance Marketing · Marketing Technology · E-commerce · Business Automation",
  tagline:
    "Helping businesses acquire customers, build better digital experiences, automate operations, and explore global sourcing opportunities.",
  domain: "faizankhokhar.com",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://faizankhokhar.com",
  location: "Pakistan",
  availability: "Available for international projects worldwide",
  linkedinUrl: "https://www.linkedin.com/in/faizan-khokhar-45685928a/",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@faizankhokhar.com",
  contactEmailActive: process.env.NEXT_PUBLIC_CONTACT_EMAIL_ACTIVE === "true",
  logo: {
    src: "/brand/fk-logo-header.png",
    footerSrc: "/brand/fk-logo-footer.png",
    alt: "Faizan Khokhar monogram logo",
    width: 734,
    height: 452,
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about/" },
    { label: "Services", href: "/services/" },
    { label: "Portfolio", href: "/portfolio/" },
    { label: "Experience", href: "/experience/" },
    { label: "Insights", href: "/insights/" },
    { label: "Contact", href: "/contact/" },
  ],
} as const;

export const approvedAboutPositioning =
  "I’m Faizan Khokhar, a Digital Growth & Automation Specialist with 6+ years of experience working across digital marketing, marketing technology, e-commerce development, business automation, lead generation, and global product sourcing. I help businesses connect marketing, technology, and operations to create practical solutions that support growth.";
