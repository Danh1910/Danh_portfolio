import React from "react";
import CaseStudy from "./CaseStudy";
import FeaturedProject from "./FeaturedProject";
import Section from "./ui/Section";
import { Reveal } from "./ui/motion";

const featuredProject = {
  title: "Seller Billing Platform & Website",
  description: "An internal platform for managing and billing the company's sellers, plus the public company website — designed and delivered in about a week with AI-assisted development (Claude Code). I owned the system design, database schema, invoice lifecycle rules and Laravel Cloud setup, and reviewed every change before it shipped. Public website (VI / EN), seller portal with invoice history, and an admin panel for subscriptions — 3 surfaces, 1 codebase.",
  technologies: ["PHP 8.5", "Laravel 13", "Filament", "Tailwind v4", "Alpine.js", "MySQL 8.4", "Docker", "Laravel Cloud", "Resend", "Claude Code"],
  badge: "Live in production",
  highlights: [
    { label: "role", value: "Design & delivery" },
    { label: "repo → production", value: "~1 week" },
    { label: "tests", value: "190 passing" },
    { label: "static analysis", value: "PHPStan L5" },
  ],
  points: [
    "Issued invoices are locked; every status change recorded",
    "PDF invoices emailed via Resend from an idempotent queue",
    "Per-seller data isolation, click-wrap ToS with time & IP",
    "Login throttling, activity & email logs",
    "Isolated demo & prod databases, branch-based auto-deploys",
    "Custom domain with SPF / DKIM, runbooks & code-reading guide",
  ],
};

const caseStudies = [
{
  index: "02",
  eyebrow: "AI · Automation",
  title: "AI-Assisted Design Pipeline",
  metric: { value: "30,000+ orders", label: "processed, ~65% completed with no manual work" },
  problem: "Every personalized order needs its own print file: read what the customer asked for, open the right Photoshop template, swap text and photos, export and check. Fixed rules handled most orders, but broke whenever a listing renamed its form fields or a product had several templates.",
  built: [
    "A rendering pipeline that turns order data into print files: Flask + Redis/RQ workers driving Photoshop, with face detection, background removal and AI upscaling for customer photos.",
    "LLM steps only where rules fail: matching renamed form fields and choosing the right template. Rules and past approved orders come first, answers are limited to valid options, and the model can say it is not sure.",
    "Safeguards around the model: dry-run mode, accuracy logs against human-approved orders, mandatory human review, cached answers and Claude / OpenAI failover.",
    "New prompts for an AI vision check that compares each print design with the customer's request — designed from 2,587 human-reviewed orders, with structured JSON output and pass/fail decided in code.",
  ],
  result: "In the latest production log, 98% of human-reviewed field matches were correct, at about $0.0002 per call.",
  stack: ["Python", "Flask", "Redis / RQ", "Claude API", "OpenAI API", "Photoshop scripting", "PHP", "MySQL"],
},
{
  index: "03",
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
  index: "04",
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
  index: "05",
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
        <p className="mt-8 text-sm text-gray-500">
          Most of my work lives in private company repositories, so these are summaries rather than code archives.
          Happy to walk through the details in a conversation.
        </p>
      </Reveal>
    </Section>
  );
}

export default ProjectsSection;
