import React from "react";
import CaseStudy from "./CaseStudy";
import FeaturedProject from "./FeaturedProject";
import Section from "./ui/Section";
import { Reveal } from "./ui/motion";

const featuredProject = {
  title: "AI-Assisted Design Pipeline",
  description: "Every personalized order needs its own print file: read what the customer asked for, open the right Photoshop template, swap text and photos, export and check. I built the pipeline that does this automatically, then added LLM steps for the cases fixed rules could not solve — a listing that renamed its form fields, or a product with several templates.",
  technologies: ["Python", "Flask", "Redis / RQ", "Claude API", "OpenAI API", "Photoshop scripting", "PHP", "MySQL"],
  badge: "Live in production",
  highlights: [
    { label: "orders processed", value: "30,000+" },
    { label: "no manual work", value: "~65%" },
    { label: "reviewed field matches", value: "122 of 124 correct" },
    { label: "cost per LLM call", value: "~$0.0002" },
  ],
  points: [
    "Separate render and upload queues, so a slow upload never blocks Photoshop",
    "Face detection, background removal and AI upscaling for customer photos",
    "LLM answers limited to valid options, and the model can say it is not sure",
    "Dry-run mode and accuracy logs against human-approved orders",
    "Mandatory human review, cached answers, Claude / OpenAI failover",
    "AI vision check with prompts redesigned from 2,587 human-reviewed orders",
  ],
};

const caseStudies = [
{
  index: "02",
  eyebrow: "Fulfillment · Partner API",
  title: "TikTok Shop Fulfillment & Label Service",
  metric: { value: "Spec → live", label: "one flow from new order to customer delivery" },
  problem: "The company was opening a new business line on TikTok Shop: buy the product, receive it at a US warehouse, relabel it and ship it on time. The existing back office was built for print-on-demand and had no purchasing, stock or label workflow.",
  built: [
    "The full order flow: purchase queue, warehouse receiving, shipping labels and outbound orders, with ship-by deadlines visible at every step.",
    "A stock ledger reconciled against the warehouse's own numbers, plus restocking suggestions based on recent sales velocity.",
    "A shipping-label service for an external logistics partner: REST API with hashed keys and a separate test environment, an operations dashboard and per-order revenue reporting.",
  ],
  result: "The new business line runs in production inside the same back office, and the label workflow also serves an outside partner through its own API.",
  stack: ["PHP", "MySQL", "REST API", "CRON", "Google Sheets API", "Google Drive API"],
},
{
  index: "03",
  eyebrow: "Back office · Integrations",
  title: "Order Assignment & Supplier Integrations",
  metric: { value: "~9h/day → 0", label: "of manual designer assignment" },
  problem: "Every new order had to be assigned to a designer by hand — a job that took someone from 9 AM to 6 PM, every day, across hundreds of daily orders and even more in peak season.",
  built: [
    "An auto-assignment pipeline that runs every 30 minutes: routes new orders, picks the designer and the reviewer, and kicks off automated test renders.",
    "Supplier integrations over APIs, webhooks and Google Sheets, with duplicate-order protection; tracking numbers and costs flow back on their own.",
    "A database-driven CRON scheduler with its own admin page, powering SLA, ship-by and tracking alerts.",
  ],
  result: "The all-day assignment task now runs on its own and keeps up when peak-season volume spikes.",
  stack: ["PHP", "MySQL", "REST API", "Webhooks", "Shopify GraphQL", "Google Sheets API", "CRON", "Docker"],
},
{
  index: "04",
  eyebrow: "Automation",
  title: "Seller-Dashboard Automation",
  metric: { value: "1–2h → 1 click", label: "sellers' daily customization work" },
  problem: "Sellers spent 1–2 hours every day on repetitive customization work inside marketplace seller dashboards.",
  built: [
    "A Chrome Manifest V3 extension that works inside seller dashboards: syncs orders, fills tracking and pulls reports.",
    "A server-driven job queue with per-account schedules, acknowledgement and retry, so work no longer depends on timers inside each browser.",
    "A circuit breaker that stops a job automatically after repeated login or verification failures.",
  ],
  result: "The 1–2 hours of daily customization work now takes a single click, and scheduled jobs are managed from one place.",
  stack: ["JavaScript", "Chrome MV3", "PHP", "Internal APIs", "Job queue"],
},
];

function ProjectsSection() {
  return (
    <Section id="work" index="01" title="Selected Work">
      <div className="space-y-6">
        <FeaturedProject {...featuredProject} />
        {caseStudies.map((study) => (
          <CaseStudy key={study.title} {...study} />
        ))}
      </div>

      <Reveal>
        <div className="mt-6 rounded-xl border border-white/10 bg-surface p-5">
          <p className="font-mono text-xs uppercase tracking-wider text-gray-500">First end-to-end deployment</p>
          <p className="mt-2 text-sm leading-relaxed text-gray-400">
            <span className="font-semibold text-gray-200">Seller billing app (Laravel, Filament)</span> — a small, short-lived
            company project, and the first time I set up everything myself: hosting, domain, SPF / DKIM email, separate demo and
            production databases, and auto-deploys.
          </p>
        </div>
      </Reveal>

      <Reveal>
        <p className="mt-8 text-sm text-gray-500">
          Most of my work lives in private company repositories, so these are summaries rather than code archives.
          Happy to walk through the details in a conversation.
        </p>
      </Reveal>
    </Section>
  );
}

export default ProjectsSection;
