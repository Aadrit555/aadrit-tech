import { Shield, Lock, EyeOff, Server } from "lucide-react";
import LegalPage from "@/components/LegalPage";
import { profile } from "@/data/portfolio";

export const metadata = {
  title: "Privacy Policy | Aadrit",
  description: "Privacy policy and data handling practices for aadrit.space",
};

export default function PrivacyPage() {
  return (
    <LegalPage
      tag="PRIVACY"
      title="Privacy Policy"
      lastModified="September 14, 2026"
      effectiveDate="September 14, 2026"
      crossLinkHref="/terms"
      crossLinkLabel="Terms of Use"
    >
      <section className="space-y-3">
        <h2 className="text-base font-bold text-zinc-950 font-mono flex items-center gap-2">
          <Shield className="w-4 h-4 text-accent-emerald" />
          <span>1. Overview</span>
        </h2>
        <p>
          This website (<span className="font-mono text-zinc-900 font-medium">aadrit.space</span>) is the personal
          portfolio of Aadrit. It does not use third-party advertising cookies, commercial tracking pixels,
          or invasive behavioral analytics.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-bold text-zinc-950 font-mono flex items-center gap-2">
          <EyeOff className="w-4 h-4 text-accent-cyan" />
          <span>2. Information Collection</span>
        </h2>
        <p>
          No personal information is collected simply by browsing the site. Information processed by this site may include:
        </p>
        <ul className="list-disc list-inside space-y-1.5 pl-2 text-zinc-600 font-mono text-xs">
          <li>Contact Form: Name, email address, subject, and message submitted voluntarily for correspondence. Client IP addresses are not stored in message records.</li>
          <li>Transient Rate Limiting: Client IP addresses are processed strictly in volatile memory (sliding-window buffer) to prevent automated abuse and brute-force attempts. They are never persisted to disk.</li>
          <li>Security Audit Logs: Internal audit records track security events with masked IP representations to protect visitor privacy while maintaining system defenses.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-bold text-zinc-950 font-mono flex items-center gap-2">
          <Server className="w-4 h-4 text-accent-emerald" />
          <span>3. Data Handling & Storage Architecture</span>
        </h2>
        <p>
          Correspondence submitted through the contact endpoint is validated against strict schemas and stored
          locally on the server so I can review and respond to inquiries. Contact entries contain only the information
          you voluntarily provide. They are never sold, shared, or distributed to any third parties.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-bold text-zinc-950 font-mono flex items-center gap-2">
          <Lock className="w-4 h-4 text-accent-cyan" />
          <span>4. Data Rights & Inquiries</span>
        </h2>
        <p>
          You may contact me to request access to or deletion of information submitted through the contact form:
        </p>
        <div className="p-3 rounded bg-zinc-50 border border-border-dim font-mono text-xs text-zinc-900 font-medium">
          {profile.contact.email}
        </div>
      </section>
    </LegalPage>
  );
}


