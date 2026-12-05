import type { Metadata } from "next";
import Link from "next/link";
import { LegalPageShell, ContactEmails, type LegalSection } from "../components/ui/Design/LegalPageShell";

export const metadata: Metadata = {
  title: "Privacy Policy — BuildFlow",
  description: "How BuildFlow collects, uses, stores and protects your data, including data received from Google APIs.",
};

const EFFECTIVE_DATE = "December 5, 2026";

const sections: LegalSection[] = [
  {
    id: "overview",
    title: "Overview",
    content: (
      <>
        <p>
          BuildFlow (&ldquo;BuildFlow&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) is an open-source workflow automation
          platform available at <a href="https://build-flow-zeta.vercel.app/">build-flow-zeta.vercel.app</a>. This
          Privacy Policy explains what information we collect when you use BuildFlow, how we use it, and the choices you
          have.
        </p>
        <p>
          By using BuildFlow you agree to this policy. If you do not agree, please do not use the service.
        </p>
      </>
    ),
  },
  {
    id: "information-we-collect",
    title: "Information we collect",
    content: (
      <>
        <p><strong>Account information.</strong> When you sign in with Google or GitHub we receive your name, email address and profile picture from that provider so we can create and identify your account. We do not collect or store passwords.</p>
        <p><strong>Workflow data.</strong> The workflows you build, including node configuration, conditions, variables, webhook endpoints and the settings you enter.</p>
        <p><strong>Execution data.</strong> When a workflow runs we store execution records: status, timing, and the input and output of each node, so you can see live progress and run history.</p>
        <p><strong>Connected account credentials.</strong> When you connect a Google account to a workflow node we store the OAuth access and refresh tokens needed to act on your behalf.</p>
        <p><strong>Technical data.</strong> Standard server and hosting logs such as IP address, browser type and request timestamps, used for security and debugging.</p>
      </>
    ),
  },
  {
    id: "google-user-data",
    title: "Google user data",
    content: (
      <>
        <p>
          BuildFlow lets you connect your Google account to Gmail and Google Sheets nodes. We request only the access each
          node needs, and only when you choose to connect it:
        </p>
        <ul>
          <li><strong>Gmail</strong> (<code>gmail.send</code>): to send emails from your account when a workflow you built runs a Gmail &ldquo;Send email&rdquo; step. BuildFlow does not read, index or store the contents of your inbox.</li>
          <li><strong>Google Sheets</strong> (<code>spreadsheets</code>): to read, append, update, clear and create rows, tabs and spreadsheets that you select in a Google Sheets node.</li>
          <li><strong>Google Drive</strong> (<code>drive.readonly</code>): to list your spreadsheets so you can pick one in the node configuration. We do not open, download or modify other Drive files.</li>
          <li><strong>Email address</strong> (<code>userinfo.email</code>): to show which Google account is connected to a node.</li>
        </ul>
        <p>
          Google user data is used only to perform the actions you configure in your own workflows. We do not use it for
          advertising, we do not sell it, we do not use it to train artificial intelligence or machine learning models,
          and humans do not read it except when you ask us for support, when needed for security, or when required by law.
        </p>
        <p>
          <strong>
            BuildFlow&rsquo;s use and transfer to any other app of information received from Google APIs will adhere to the{" "}
            <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noreferrer">
              Google API Services User Data Policy
            </a>
            , including the Limited Use requirements.
          </strong>
        </p>
      </>
    ),
  },
  {
    id: "how-we-use",
    title: "How we use information",
    content: (
      <ul>
        <li>To provide the service: authenticate you, save your workflows and execute them when triggered.</li>
        <li>To show execution telemetry, logs and run history in your dashboard.</li>
        <li>To keep BuildFlow secure, prevent abuse and fix bugs.</li>
        <li>To contact you about your account or important changes to the service.</li>
      </ul>
    ),
  },
  {
    id: "sharing",
    title: "How we share information",
    content: (
      <>
        <p>We do not sell your personal information. We share it only:</p>
        <ul>
          <li>With the third-party services you connect, and only to perform the actions your workflows request (for example, sending an email through Gmail or writing to Google Sheets).</li>
          <li>With infrastructure providers that host and run BuildFlow on our behalf, such as our hosting and database providers, under confidentiality obligations.</li>
          <li>When required by law, or to protect the rights, safety and security of our users and the service.</li>
        </ul>
      </>
    ),
  },
  {
    id: "storage-security",
    title: "Storage and security",
    content: (
      <>
        <p>
          Data is transmitted over encrypted HTTPS/TLS connections. OAuth tokens are stored in our database, are accessible
          only to the services that execute your workflows, and are never exposed in the browser or shared with other
          users.
        </p>
        <p>
          No method of transmission or storage is completely secure, but we use reasonable technical and organisational
          measures to protect your information.
        </p>
      </>
    ),
  },
  {
    id: "retention-deletion",
    title: "Retention and deletion",
    content: (
      <>
        <p>
          We keep your account, workflow and execution data for as long as your account is active. Stored Google tokens
          are kept until you disconnect the account, delete the related credential, or delete your BuildFlow account.
        </p>
        <p>
          You can revoke BuildFlow&rsquo;s access to your Google account at any time from your{" "}
          <a href="https://myaccount.google.com/permissions" target="_blank" rel="noreferrer">Google Account permissions page</a>.
          To delete your BuildFlow account and associated data, email{" "}
          <ContactEmails /> and we will delete it within 30 days, except
          where we must keep information to meet legal obligations.
        </p>
      </>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    content: (
      <p>
        Depending on where you live, you may have the right to access, correct, export or delete your personal data, or
        to object to certain processing. To make a request, contact us at the address below and we will respond within a
        reasonable time.
      </p>
    ),
  },
  {
    id: "self-hosting",
    title: "Self-hosted deployments",
    content: (
      <p>
        BuildFlow is open source. If you run your own instance, the operator of that instance controls its data, and this
        policy applies only to the hosted service at build-flow-zeta.vercel.app.
      </p>
    ),
  },
  {
    id: "children",
    title: "Children",
    content: <p>BuildFlow is not directed to children under 13 and we do not knowingly collect their personal information.</p>,
  },
  {
    id: "changes",
    title: "Changes to this policy",
    content: (
      <p>
        We may update this policy from time to time. When we do, we will change the effective date at the top of this
        page, and for significant changes we will notify you through the service or by email.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    content: (
      <p>
        Questions about this policy or your data? Email <ContactEmails />.
        See also our <Link href="/terms">Terms of Service</Link>.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPageShell
      eyebrow="Legal"
      title="Privacy Policy"
      summary="What BuildFlow collects, how it is used to run your workflows, and how we handle data from Google APIs."
      effectiveDate={EFFECTIVE_DATE}
      sections={sections}
    />
  );
}
