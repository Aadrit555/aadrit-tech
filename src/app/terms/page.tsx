import { FileText, Check, AlertTriangle, ShieldCheck } from "lucide-react";
import LegalPage from "@/components/LegalPage";

export const metadata = {
  title: "Terms of Use | Aadrit",
  description: "Terms and conditions of use for aadrit.space",
};

export default function TermsPage() {
  return (
    <LegalPage
      tag="TERMS"
      title="Terms of Use"
      lastModified="September 14, 2026"
      effectiveDate="September 14, 2026"
      crossLinkHref="/privacy"
      crossLinkLabel="Privacy Policy"
    >
      <section className="space-y-3">
        <h2 className="text-base font-bold text-zinc-950 font-mono flex items-center gap-2">
          <FileText className="w-4 h-4 text-accent-emerald" />
          <span>1. Agreement & Acceptance</span>
        </h2>
        <p>
          By accessing and using this website (<span className="font-mono text-zinc-900 font-medium">aadrit.space</span>),
          you agree to these Terms of Use and applicable regulations.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-bold text-zinc-950 font-mono flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-accent-cyan" />
          <span>2. Intellectual Property & Code Licensing</span>
        </h2>
        <p>
          The source code of the individual open-source repositories linked from this website (such as SLM,
          Hemlock, SuperRAG) is governed by their respective open-source licenses on GitHub.
        </p>
        <p>
          Original portfolio content, branding, and written material belong to Aadrit unless otherwise noted. Open-source repositories remain subject to their respective licenses.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-bold text-zinc-950 font-mono flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-500" />
          <span>3. Acceptable Use</span>
        </h2>
        <p>
          Users agree not to disrupt the availability of this website, abuse API endpoints with rapid automated requests,
          or attempt unauthorized access to administrative routes.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-bold text-zinc-950 font-mono flex items-center gap-2">
          <Check className="w-4 h-4 text-accent-emerald" />
          <span>4. Disclaimer & Limitation of Liability</span>
        </h2>
        <p>
          The materials and project demonstrations on this site are provided on an &quot;as is&quot; basis without warranties of
          any kind, either expressed or implied.
        </p>
      </section>
    </LegalPage>
  );
}


