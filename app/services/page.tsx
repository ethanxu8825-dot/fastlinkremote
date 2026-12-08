import {
  ButtonLink,
  Container,
  CtaSection,
  Eyebrow,
  Section,
  SectionHeading,
} from "@/app/components/DesignSystem";
import {
  ServiceCapabilityStrip,
  ServiceFaq,
  ServiceModule,
  ServiceProcess,
  ServiceStatusPanel,
  ServiceTaskGrid,
} from "@/app/components/ServicesV2";
import Link from "next/link";
import backdrop from "@/app/components/SubpageBackdrop.module.css";
import styles from "./services-v2.module.css";
import { StructuredData, siteUrl, socialImage } from "@/app/seo";

export const metadata = {
  title: "Remote Hands & Smart Hands Services | FastLink Remote",
  description:
    "Professional Remote Hands and Smart Hands services for Silicon Valley data centers. Rack & Stack, GPU deployment, hardware replacement, receiving & shipping, cable management and emergency support.",
  keywords: [
    "remote hands services",
    "smart hands services",
    "Silicon Valley data center support",
    "San Jose remote hands",
    "Santa Clara data center support",
    "rack and stack services",
    "GPU deployment services",
    "hardware replacement",
    "receiving and shipping",
    "cable management",
    "server troubleshooting",
    "emergency remote hands",
    "AI infrastructure support",
    "colocation support",
  ],
  alternates: {
    canonical: "https://fastlinkremote.com/services",
    languages: { en: "/services", "zh-CN": "/zh/services", "x-default": "/" },
  },
  openGraph: {
    title: "Remote Hands & Smart Hands Services | FastLink Remote",
    description:
      "Professional Remote Hands and Smart Hands services for Silicon Valley data centers.",
    url: "https://fastlinkremote.com/services",
    siteName: "FastLink Remote",
    locale: "en_US",
    type: "website",
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Remote Hands & Smart Hands Services | FastLink Remote",
    description:
      "Professional Remote Hands and Smart Hands services for Silicon Valley data centers.",
    images: [socialImage],
  },
};

const heroStats = [
  { label: "Delivery", value: "On-Site" },
  { label: "Coverage", value: "Silicon Valley" },
  { label: "Availability", value: "24/7" },
  { label: "Support", value: "CN / EN" },
  { label: "Completed Tasks", value: "100+" },
];

const advantages = [
  {
    title: "24/7 Emergency Support",
    desc: "Urgent on-site assistance for outages, failed hardware and time-sensitive requests.",
  },
  {
    title: "Local Coordination",
    desc: "Fast coordination for Silicon Valley facilities when every minute matters.",
  },
  {
    title: "Silicon Valley Coverage",
    desc: "Local engineers supporting major data center campuses across the Bay Area.",
  },
  {
    title: "Bilingual CN / EN Engineers",
    desc: "Clear English and Chinese communication for global infrastructure teams.",
  },
];

const services = [
  {
    title: "Rack & Stack",
    href: "/services/rack-and-stack",
    badge: "Silicon Valley On-Site Support",
    desc: "Professional server, switch, storage and PDU installation for production data center environments.",
    tasks: [
      "Rack mounting and rail installation",
      "Power and network cable routing",
      "Asset labeling and photo documentation",
    ],
    requested: [
      "New cabinet deployment",
      "Server installation",
      "Network equipment installation",
    ],
  },
  {
    title: "GPU Deployment",
    href: "/services/gpu-deployment",
    badge: "AI Infrastructure Ready",
    desc: "Physical deployment support for GPU servers, AI clusters and high-density compute infrastructure.",
    tasks: [
      "GPU server installation",
      "Power path and cable verification",
      "Deployment readiness checks",
    ],
    requested: [
      "AI server rack installation",
      "High-density power checks",
      "Cluster cabling support",
    ],
  },
  {
    title: "Receiving & Shipping",
    href: "/contact",
    cta: "Request Service",
    badge: "Logistics Support",
    desc: "Local receiving, inspection, inventory and outbound shipping coordination for remote teams.",
    tasks: [
      "Shipment receiving and inspection",
      "Inventory verification",
      "Packaging and return coordination",
    ],
    requested: [
      "Hardware receiving",
      "Damage inspection photos",
      "Return shipment preparation",
    ],
  },
  {
    title: "Hardware Replacement",
    href: "/contact",
    cta: "Request Service",
    badge: "Emergency Available",
    desc: "On-site replacement of failed or upgraded components with verification and reporting.",
    tasks: [
      "SSD, HDD and memory replacement",
      "PSU, NIC and component swaps",
      "Post-replacement verification",
    ],
    requested: [
      "Drive replacement",
      "Memory upgrades",
      "Failed power supply swaps",
    ],
  },
  {
    title: "Server Troubleshooting",
    href: "/contact",
    cta: "Request Service",
    badge: "24/7 Available",
    desc: "Remote-guided diagnostics for server power, boot, network and hardware issues.",
    tasks: [
      "Power and boot diagnostics",
      "Network link verification",
      "Hardware failure isolation",
    ],
    requested: [
      "Server not powering on",
      "Network link down",
      "Failed component isolation",
    ],
  },
  {
    title: "Cable Management",
    href: "/contact",
    cta: "Request Service",
    badge: "Clean Deployment",
    desc: "Structured fiber and copper cabling services for reliable, maintainable deployments.",
    tasks: [
      "Fiber and copper cable routing",
      "Labeling and port mapping",
      "Rack cleanup and documentation",
    ],
    requested: [
      "Cabinet recabling",
      "Fiber patching",
      "Cable labeling cleanup",
    ],
  },
];

const commonTasks = [
  {
    title: "Server & Equipment Operations",
    items: [
      "Server rack and unrack; server, storage and switch installation",
      "PDU and power connection verification; power cycle, reboot and status checks",
      "LED and alarm inspection; serial number and asset label verification",
      "HDD, memory, PSU, fan and NIC replacement",
      "Physical connection inspection and initial on-site hardware troubleshooting",
    ],
  },
  {
    title: "Rack Cabling & Cable Management",
    items: [
      "Network and fiber patch cable installation and replacement",
      "DAC, AOC and copper cabling for new equipment",
      "Port and cable verification, cable tracing and labeling",
      "Rack cable management and organization of unused cabling",
      "Connection verification with remote engineering teams",
    ],
  },
  {
    title: "Remote Network Troubleshooting Assistance",
    items: [
      "Patch or reconnect network and fiber cables as directed by remote engineers",
      "SFP, QSFP and transceiver replacement; port link-status checks",
      "Console cable connection and assistance with remote console troubleshooting",
      "Authorized ping or basic connectivity testing and port or device location checks",
      "Physical-layer troubleshooting with the customer's network team",
    ],
  },
  {
    title: "GPU / AI Server Deployment",
    items: [
      "GPU server installation and high-density compute deployment",
      "Power connection and A/B power-path verification",
      "Network connection and GPU server cabling",
      "Asset labeling, photo documentation and deployment completion checks",
    ],
  },
  {
    title: "Receiving, Inspection & Shipping",
    items: [
      "Equipment receiving and packaging condition inspection",
      "Quantity, model and serial number verification with photos",
      "Temporary staging coordination and repacking",
      "Shipment preparation and return or RMA assistance",
    ],
  },
  {
    title: "On-site Inspection & Troubleshooting",
    items: [
      "Equipment, LED, alarm, power and cabling status inspection",
      "Customer-directed physical checks and photo documentation",
      "Hands-on assistance for remote engineers locating faults",
      "Replacement of confirmed failed components",
    ],
  },
];

const processSteps = [
  {
    title: "Request",
    desc: "Submit the task, location, access requirements and service window.",
  },
  {
    title: "Schedule",
    desc: "We confirm scope, timing, materials and engineer availability.",
  },
  {
    title: "Engineer On-site",
    desc: "A local engineer performs the work with live communication as needed.",
  },
  {
    title: "Completion Report",
    desc: "Receive photos, notes, asset details and task completion confirmation.",
  },
];

const industries = [
  {
    title: "Cloud Providers",
    desc: "Deployment, migration and maintenance for cloud infrastructure.",
  },
  {
    title: "AI Companies",
    desc: "GPU server deployment and physical support for AI infrastructure.",
  },
  {
    title: "Enterprise IT",
    desc: "On-site support for enterprise production systems.",
  },
  {
    title: "Colocation Customers",
    desc: "Remote Hands and Smart Hands support for colocated environments.",
  },
  {
    title: "Financial Services",
    desc: "Mission-critical infrastructure support for financial institutions.",
  },
];

const faqs = [
  {
    q: "What is Remote Hands?",
    a: "Remote Hands provides on-site data center assistance when your team cannot be physically present. Common tasks include equipment installation, cable checks, power cycling, inventory verification and visual inspection.",
  },
  {
    q: "How quickly can an engineer arrive?",
    a: "Arrival timing depends on task scope, site access and engineer availability. Contact us to confirm scheduling for urgent requests within our Silicon Valley coverage area.",
  },
  {
    q: "Which data centers do you support?",
    a: "We support major facilities throughout San Jose, Santa Clara, Sunnyvale, Milpitas, Fremont and Newark, including colocation, enterprise and AI infrastructure environments.",
  },
  {
    q: "Can you install customer supplied hardware?",
    a: "Yes. We can install customer-supplied servers, switches, storage, GPUs, optics, drives, memory, power supplies and other approved components according to your instructions.",
  },
  {
    q: "Do you provide emergency support?",
    a: "Yes. 24/7 emergency Remote Hands support is available for urgent incidents, failed hardware, power issues, network link checks and time-sensitive troubleshooting.",
  },
  {
    q: "Can you receive and store hardware before installation?",
    a: "Yes. We can receive customer-supplied hardware, inspect packaging, verify inventory, photograph equipment and stage assets before scheduled installation. Short-term storage and deployment coordination can be arranged based on the site and project requirements.",
  },
];

const coverageCities = [
  "San Jose",
  "Santa Clara",
  "Sunnyvale",
  "Milpitas",
  "Fremont",
  "Newark",
];

const relatedResources = [
  {
    title: "Remote Hands vs Smart Hands",
    href: "/blog/remote-hands-vs-smart-hands",
  },
  {
    title: "GPU Deployment Best Practices",
    href: "/blog/gpu-deployment-best-practices",
  },
  {
    title: "Receiving & Shipping Checklist",
    href: "/blog/receiving-shipping-checklist",
  },
  {
    title: "Choosing a Remote Hands Provider",
    href: "/blog/choosing-remote-hands-provider",
  },
];

export default function ServicesPage() {
  return (
    <main className={`${styles.page} ${backdrop.page}`}>
      <StructuredData data={{ "@context": "https://schema.org", "@type": "Service", name: "Remote Hands & Smart Hands Services", description: metadata.description, provider: { "@type": "Organization", name: "FastLink Remote", url: siteUrl }, areaServed: "Silicon Valley, California", url: `${siteUrl}/services` }} />
      <section className={`${styles.hero} ${backdrop.hero}`}>
        <Container className={styles.heroGrid}>
          <div>
            <Eyebrow className={styles.heroKicker}>FASTLINK REMOTE SERVICES</Eyebrow>
            <h1 className={styles.heroTitle}>Remote Hands &amp; Smart Hands Services</h1>
            <p className={styles.heroLead}>
              Professional on-site support for Silicon Valley data centers,
              helping global teams deploy, maintain and troubleshoot critical
              infrastructure without sending staff on-site.
            </p>
            <div className={styles.heroActions}>
              <ButtonLink href="/contact">Get a Quote</ButtonLink>
              <ButtonLink href="/contact" variant="secondary">Contact Us</ButtonLink>
            </div>
          </div>
          <ServiceStatusPanel
            label="Service Readiness"
            title="Local data center engineers for urgent and planned work."
            metrics={heroStats}
          />
        </Container>
      </section>

      <Section tone="alternate" className={`${styles.sectionAlt} ${styles.coreSection} ${backdrop.sectionEdge}`}>
        <SectionHeading
          eyebrow="Our Services"
          title="Remote Hands and Smart Hands support"
          description="Enterprise-grade on-site services for deployment, maintenance, logistics and troubleshooting across Silicon Valley data centers."
        />
        <div className={styles.moduleGrid}>
          {services.map((service, index) => (
            <ServiceModule key={service.title} item={service} index={index} />
          ))}
        </div>
      </Section>

      <Section className={styles.section}>
        <SectionHeading
          eyebrow="What We Do On-site"
          title="Common On-site Tasks"
          description="Practical, hands-on work performed to your instructions. Your remote team remains in control of network decisions and troubleshooting."
        />
        <ServiceTaskGrid groups={commonTasks} />
        <div className={styles.taskCta}>
          <div>
            <h3>Need something not listed?</h3>
            <p>Tell us what needs to be done on-site.</p>
          </div>
          <ButtonLink href="/contact">Get a Quote</ButtonLink>
        </div>
      </Section>

      <Section tone="alternate" className={styles.sectionAlt}>
        <SectionHeading
          eyebrow="Why FastLink Remote"
          title="Built for critical infrastructure work"
          description="Fast response, local coverage and precise communication for teams operating production data center environments."
        />
        <ServiceCapabilityStrip items={advantages} />
        <div className={styles.supportNotes}>
          <p className={styles.heroNote}>
            Serving customers worldwide, with local engineers throughout Silicon Valley.
          </p>
          <p className={styles.heroNote}>
            Trusted by AI Infrastructure, Colocation and Enterprise IT Teams.
          </p>
          <div className={styles.facilities}>
            <span className={styles.facilitiesLabel}>Supporting major Silicon Valley data centers including:</span>
            Equinix &middot; Digital Realty &middot; QTS &middot; CoreSite &middot; Vantage &middot; Aligned
          </div>
        </div>
      </Section>

      <Section className={styles.section}>
        <SectionHeading
          eyebrow="Service Process"
          title="A clear path from request to completion"
          description="Every task is scoped, scheduled, executed and documented so remote teams stay informed from start to finish."
        />
        <ServiceProcess steps={processSteps} />
      </Section>

      <Section tone="alternate" className={styles.sectionAlt}>
        <SectionHeading
          eyebrow="Industries"
          title="Supporting teams that cannot afford downtime"
          description="FastLink Remote serves infrastructure teams that need accurate on-site work, clean reporting and responsive communication."
        />
        <div className={styles.industries}>
          {industries.map((industry) => (
            <article className={styles.industry} key={industry.title}>
              <h3>{industry.title}</h3>
              <p>{industry.desc}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section className={styles.section} width="narrow">
        <SectionHeading
          eyebrow="FAQ"
          title="Remote Hands questions, answered"
          description="Practical answers for planning data center support, deployments, logistics and emergency tasks."
        />
        <ServiceFaq items={faqs} />
        <div className={styles.questionPanel}>
          <h3 className="text-heading-3 font-extrabold">Still have questions?</h3>
          <p className="mt-4 text-secondary-text">Contact our engineers today.</p>
          <ButtonLink href="/contact" variant="secondary" className="mt-6">
            Contact Us <span className="ml-2" aria-hidden="true">→</span>
          </ButtonLink>
        </div>
      </Section>

      <Section tone="alternate" className={styles.sectionAlt}>
        <SectionHeading
          eyebrow="Coverage"
          title="Serving Major Silicon Valley Data Centers"
          description="Local support across the core Bay Area data center markets for planned work and urgent response."
        />
        <div className={styles.locations}>
          {coverageCities.map((city) => (
            <div className={styles.location} key={city}>{city}</div>
          ))}
        </div>
      </Section>

      <Section className={styles.section}>
        <SectionHeading
          eyebrow="Related Resources"
          title="Plan your next data center task"
          description="Helpful resources for deployment planning, logistics checklists and Remote Hands workflows."
        />
        <div className={styles.resourceGrid}>
          {relatedResources.map((resource) => (
            <Link className={styles.resourceLink} key={resource.title} href={resource.href}>
              <span>{resource.title}</span><span aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </Section>

      <CtaSection
        className={styles.quietCta}
        title="Need Remote Hands Today?"
        description="FastLink Remote provides responsive on-site support for urgent data center tasks, planned deployments and infrastructure maintenance."
        supplemental="Contact us to confirm availability and scheduling."
        actions={<ButtonLink href="/contact">Get a Quote</ButtonLink>}
      />
    </main>
  );
}
