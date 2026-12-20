import {
  CalendarRange,
  Gauge,
  Layers,
  MessageSquareText,
  ShieldCheck,
  Zap,
  type LucideIcon,
} from "lucide-react";

export const navLinks = [
  { href: "#features", label: "Features" },
  { href: "#how", label: "How it works" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export const logos = ["Northwind", "Acmeware", "Lumen Labs", "Bluepeak", "Orbitly", "Fernstack"];

export type Feature = { icon: LucideIcon; title: string; text: string };

export const features: Feature[] = [
  {
    icon: CalendarRange,
    title: "Roadmaps that stay current",
    text: "Drag initiatives across quarters. Every sprint, estimate and dependency updates automatically.",
  },
  {
    icon: Zap,
    title: "Sprints in two clicks",
    text: "Pull work from the backlog, balance capacity per person and start the sprint without a spreadsheet.",
  },
  {
    icon: Gauge,
    title: "Focus time, protected",
    text: "Tasklume blocks deep-work slots in your calendar and holds meetings out of them.",
  },
  {
    icon: MessageSquareText,
    title: "Async stand-ups",
    text: "A daily three-question check-in replaces the 9:30 call. Blockers are flagged to the right lead.",
  },
  {
    icon: Layers,
    title: "Integrates with your stack",
    text: "Two-way sync with GitHub, GitLab, Slack and Google Calendar. No copy-pasting status updates.",
  },
  {
    icon: ShieldCheck,
    title: "Secure by default",
    text: "SSO, role-based access and audit logs on every plan. Your data is encrypted at rest and in transit.",
  },
];

export const steps = [
  { title: "Connect your tools", text: "Link GitHub and your calendar. Tasklume imports issues and meetings in under a minute." },
  { title: "Plan the sprint", text: "Capacity is calculated per teammate. Overloaded people are highlighted before you commit." },
  { title: "Ship and review", text: "Burndown, cycle time and a written sprint summary are generated for your retro." },
];

export type Plan = {
  name: string;
  description: string;
  monthly: number;
  yearly: number; // price per month when billed yearly
  features: string[];
  highlighted?: boolean;
  cta: string;
};

export const plans: Plan[] = [
  {
    name: "Starter",
    description: "For small teams getting organised.",
    monthly: 0,
    yearly: 0,
    features: ["Up to 5 members", "Unlimited tasks", "1 roadmap", "GitHub & Slack sync"],
    cta: "Start free",
  },
  {
    name: "Team",
    description: "For growing product teams.",
    monthly: 12,
    yearly: 10,
    features: ["Unlimited members", "Unlimited roadmaps", "Focus time & async stand-ups", "Sprint analytics", "Priority support"],
    highlighted: true,
    cta: "Start 14-day trial",
  },
  {
    name: "Business",
    description: "For companies with many teams.",
    monthly: 24,
    yearly: 20,
    features: ["Everything in Team", "SSO & SCIM", "Audit log", "Custom roles", "Dedicated success manager"],
    cta: "Contact sales",
  },
];

export const testimonials = [
  {
    quote: "We cut our planning meeting from two hours to twenty minutes. The capacity view alone paid for it.",
    name: "Maya Chen",
    role: "Head of Product, Bluepeak",
  },
  {
    quote: "Async stand-ups gave my engineers their mornings back. Nobody wants to go back to the daily call.",
    name: "Daniel Okafor",
    role: "Engineering Manager, Orbitly",
  },
  {
    quote: "The first planning tool our designers and developers both actually open every day.",
    name: "Sofia Marquez",
    role: "COO, Lumen Labs",
  },
];

export const faqs = [
  {
    q: "Is there a free plan?",
    a: "Yes. Starter is free forever for teams of up to five people and includes unlimited tasks.",
  },
  {
    q: "Can I switch plans later?",
    a: "Any time. Upgrades apply immediately and are prorated; downgrades take effect at the end of the billing period.",
  },
  {
    q: "Do you offer a discount for yearly billing?",
    a: "Yearly billing saves roughly 17% compared with paying monthly on the Team and Business plans.",
  },
  {
    q: "How does the GitHub integration work?",
    a: "Issues and pull requests sync both ways. Closing a PR moves the linked task to Done automatically.",
  },
  {
    q: "Where is my data stored?",
    a: "In EU or US data centres — you choose during sign-up. All data is encrypted at rest and in transit.",
  },
];
