"use client";

import { useState, type FormEvent } from "react";
import toast from "react-hot-toast";
import { Mail } from "lucide-react";
import { isEmail } from "@/lib/utils";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!isEmail(email)) return toast.error("Enter a valid email address.");
    toast.success("Subscribed. We'll send new drives to your inbox.");
    setEmail("");
  }

  return (
    <section className="section-pad pt-0">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-12 text-primary-foreground sm:px-12 sm:py-14">
          <div className="absolute -right-10 -top-10 size-48 rounded-full bg-accent/90" aria-hidden="true" />
          <div className="relative grid items-center gap-8 lg:grid-cols-2">
            <div>
              <h2 className="section-title">Hear about new drives first</h2>
              <p className="mt-3 max-w-md leading-relaxed opacity-90">One short email a week with events near you. No spam, leave any time.</p>
            </div>
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3 sm:flex-row">
              <label htmlFor="newsletter-email" className="sr-only">Email address</label>
              <div className="relative flex-1">
                <Mail className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <input id="newsletter-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="input pl-11" />
              </div>
              <button type="submit" className="btn btn-accent">Subscribe</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
