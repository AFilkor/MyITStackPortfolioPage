"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import { Mail, MessageSquare, PhoneCall, Send } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { GlassCard } from "@/components/ui/card";
import { Terminal } from "@/components/ui/terminal";
import { Button } from "@/components/ui/button";
import { StatusPill } from "@/components/ui/status-pill";
import { useAppLanguage } from "@/components/providers";

export default function ContactPage() {
  const { lang } = useAppLanguage();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setLoading(false);
    setSent(true);
  };

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 py-6 md:py-10">
      <SectionHeading
        eyebrow={lang === "hu" ? "Kapcsolat" : "Contact"}
        title={lang === "hu" ? "Kapcsolatfelvétel, mint egy operátorral" : "Reach out like you would to an operator"}
        description={
          lang === "hu"
            ? "Modern kapcsolat oldal űrlappal, közösségi linkekkel, terminál widgettel és elérhetőségi státusszal."
            : "A modern contact page with form, social links, terminal widget and availability status."
        }
      />

      <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <GlassCard>
          <form className="grid gap-4" onSubmit={submit}>
            <div className="grid gap-4 md:grid-cols-2">
              <label className="grid gap-2">
                <span className="text-sm text-white/60">Name</span>
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-white outline-none transition placeholder:text-white/30 focus:border-cyan-400/35"
                  placeholder="Your name"
                />
              </label>
              <label className="grid gap-2">
                <span className="text-sm text-white/60">Email</span>
                <input
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-white outline-none transition placeholder:text-white/30 focus:border-cyan-400/35"
                  placeholder="you@example.com"
                />
              </label>
            </div>
            <label className="grid gap-2">
              <span className="text-sm text-white/60">Message</span>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                rows={6}
                className="rounded-3xl border border-white/10 bg-white/6 px-4 py-3 text-white outline-none transition placeholder:text-white/30 focus:border-cyan-400/35"
                placeholder="Describe the role, project or infrastructure challenge."
              />
            </label>
            <div className="flex flex-wrap items-center gap-3">
              <Button type="submit" disabled={loading}>
                <Send size={16} />
                {loading ? "Sending..." : "Send message"}
              </Button>
              {sent ? <StatusPill status="online" /> : <StatusPill status="demo" />}
            </div>
          </form>
        </GlassCard>

        <div className="grid gap-4">
          <Terminal title="connect@my-it-stack">
            <div className="space-y-2">
              <p>$ whoami</p>
              <p>IT Support Specialist / Home Lab Builder</p>
              <p>$ availability</p>
              <p>Open for roles, freelance work and infrastructure projects</p>
              <p>$ contact</p>
              <p>hello@example.com</p>
            </div>
          </Terminal>

          <GlassCard>
            <p className="text-sm text-white/45">Social links</p>
            <div className="mt-4 grid gap-3">
              {[
                { label: "GitHub", href: "https://github.com", icon: Mail },
                { label: "LinkedIn", href: "https://www.linkedin.com", icon: PhoneCall },
                { label: "Email", href: "mailto:hello@example.com", icon: MessageSquare },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                    className="flex items-center justify-between rounded-2xl border border-white/8 bg-white/5 px-4 py-3 text-white/75 transition hover:bg-white/10 hover:text-white"
                  >
                    <span className="flex items-center gap-3">
                      <Icon size={16} />
                      {item.label}
                    </span>
                    <span className="text-xs text-white/45">Open</span>
                  </a>
                );
              })}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
