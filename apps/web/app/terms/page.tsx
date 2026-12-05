import type { Metadata } from "next";
import Link from "next/link";
import { LegalPageShell, ContactEmails, type LegalSection } from "../components/ui/Design/LegalPageShell";

export const metadata: Metadata = {
  title: "Terms of Service — BuildFlow",
  description: "The terms that govern your use of the BuildFlow workflow automation platform.",
};

const EFFECTIVE_DATE = "December 5, 2026";

const sections: LegalSection[] = [
  {
    id: "acceptance",
    title: "Acceptance of terms",
    content: (
      <p>
        These Terms of Service (&ldquo;Terms&rdquo;) govern your use of BuildFlow, the workflow automation service at{" "}
        <a href="https://build-flow-zeta.vercel.app/">build-flow-zeta.vercel.app</a> (the &ldquo;Service&rdquo;). By
        creating an account or using the Service you agree to these Terms and to our{" "}
        <Link href="/privacy">Privacy Policy</Link>. If you do not agree, do not use the Service.
      </p>
    ),
  },
  {
    id: "the-service",
    title: "The service",
    content: (
      <p>
        BuildFlow lets you design workflows on a visual canvas and run them automatically, for example receiving webhook
        events, applying conditions and filters, and performing actions in connected services such as Gmail and Google
        Sheets. We may add, change or remove features at any time.
      </p>
    ),
  },
  {
    id: "accounts",
    title: "Your account",
    content: (
      <ul>
        <li>You sign in using a Google or GitHub account and must provide accurate information.</li>
        <li>You are responsible for all activity under your account and for keeping access to it secure.</li>
        <li>You must be at least 13 years old, and old enough to form a binding contract where you live.</li>
        <li>Tell us promptly at <ContactEmails /> if you suspect unauthorised use of your account.</li>
      </ul>
    ),
  },
  {
    id: "connected-services",
    title: "Connected services",
    content: (
      <>
        <p>
          When you connect a third-party account (such as Google), you authorise BuildFlow to access that account and
          perform the actions your workflows define, within the permissions you grant. Your use of those services remains
          subject to their own terms and policies.
        </p>
        <p>
          You can disconnect a service at any time. Workflows that depend on it will stop working until it is reconnected.
          How we handle data from connected services is described in our <Link href="/privacy">Privacy Policy</Link>.
        </p>
      </>
    ),
  },
  {
    id: "acceptable-use",
    title: "Acceptable use",
    content: (
      <>
        <p>You agree not to use BuildFlow to:</p>
        <ul>
          <li>Send spam, unsolicited bulk email, phishing or other deceptive messages.</li>
          <li>Break any law, or infringe anyone&rsquo;s privacy, intellectual property or other rights.</li>
          <li>Upload or distribute malware, or attempt to gain unauthorised access to any system or data.</li>
          <li>Overload, disrupt or reverse-engineer the hosted Service, or get around its security or usage limits.</li>
          <li>Violate the terms or policies of any connected service, including Google&rsquo;s.</li>
        </ul>
        <p>We may suspend or remove workflows or accounts that violate these rules.</p>
      </>
    ),
  },
  {
    id: "your-content",
    title: "Your content",
    content: (
      <p>
        You keep ownership of the workflows, configuration and data you put into BuildFlow (&ldquo;Your Content&rdquo;).
        You grant us a limited licence to host, process and transmit Your Content only as needed to operate the Service
        for you. You are responsible for Your Content and for having the right to use it.
      </p>
    ),
  },
  {
    id: "open-source",
    title: "Open-source software",
    content: (
      <p>
        BuildFlow&rsquo;s source code is available under the MIT License at{" "}
        <a href="https://github.com/Dev-Pross/BuildFlow" target="_blank" rel="noreferrer">github.com/Dev-Pross/BuildFlow</a>.
        The MIT License governs your use of the source code. These Terms govern your use of the hosted Service.
      </p>
    ),
  },
  {
    id: "disclaimers",
    title: "Disclaimers",
    content: (
      <p>
        The Service is provided <strong>&ldquo;as is&rdquo; and &ldquo;as available&rdquo;</strong>, without warranties of
        any kind, express or implied, including merchantability, fitness for a particular purpose and non-infringement.
        We do not guarantee that workflows will run without interruption or error, or that connected services will remain
        available. You are responsible for reviewing the actions your workflows perform, such as the emails they send.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Limitation of liability",
    content: (
      <p>
        To the fullest extent permitted by law, BuildFlow and its contributors will not be liable for any indirect,
        incidental, special, consequential or punitive damages, or any loss of data, profits or revenue, arising from your
        use of or inability to use the Service, even if advised of the possibility of such damages.
      </p>
    ),
  },
  {
    id: "termination",
    title: "Termination",
    content: (
      <p>
        You may stop using BuildFlow and ask us to delete your account at any time. We may suspend or end your access if
        you breach these Terms or if we discontinue the Service. On termination, your right to use the Service ends and we
        will delete your data as described in the <Link href="/privacy">Privacy Policy</Link>.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to these terms",
    content: (
      <p>
        We may update these Terms from time to time. We will change the effective date above, and for significant changes
        we will notify you through the Service or by email. Continuing to use BuildFlow after changes take effect means
        you accept the updated Terms.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    content: (
      <p>
        Questions about these Terms? Email <ContactEmails />.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPageShell
      eyebrow="Legal"
      title="Terms of Service"
      summary="The rules for using the hosted BuildFlow workflow automation service."
      effectiveDate={EFFECTIVE_DATE}
      sections={sections}
    />
  );
}
