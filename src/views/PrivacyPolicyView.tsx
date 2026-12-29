import React from 'react';
import {
  ShieldCheck,
  Mail,
  ArrowUpRight,
  Lock,
  Globe,
  MessageCircle,
  Server,
  Cookie,
  FileText,
  Scale,
  Clock,
  Users,
} from 'lucide-react';
import { PageType } from '../types';
import { WhatsAppIcon, WHATSAPP_LINK, WHATSAPP_PHONE } from '../components/WhatsAppIcon';

interface PrivacyPolicyViewProps {
  onNavigate: (page: PageType) => void;
}

const policySections = [
  { id: 'overview', label: '1. Overview' },
  { id: 'information-collected', label: '2. Information We Collect' },
  { id: 'direct-communication', label: '3. Email & WhatsApp' },
  { id: 'how-we-use', label: '4. How Information Is Used' },
  { id: 'hosting-security', label: '5. Hosting & Technical Logs' },
  { id: 'cookies-fonts', label: '6. Cookies, Meta Pixel & Fonts' },
  { id: 'third-party-links', label: '7. Third-Party Links' },
  { id: 'data-retention', label: '8. Data Retention & Security' },
  { id: 'your-rights', label: '9. Your Privacy Rights' },
  { id: 'childrens-privacy', label: '10. Children’s Privacy' },
  { id: 'policy-updates', label: '11. Policy Updates' },
  { id: 'contact-privacy', label: '12. Contact Us' },
];

export const PrivacyPolicyView: React.FC<PrivacyPolicyViewProps> = ({ onNavigate }) => {
  const email = 'hthemant124@gmail.com';
  const lastUpdated = 'December 29, 2026';

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      {/* 1. Page Header */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-violet-950/40 border border-violet-800/40 text-violet-300 text-xs font-semibold tracking-wide">
          <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Legal &amp; Data Transparency</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight text-balance">
          Privacy Policy
        </h1>
        <p className="text-lg text-slate-300 leading-relaxed font-normal">
          Clear, straightforward details on how <span className="text-white font-medium">hemantthakur.in</span> respects your privacy and handles any information you choose to share.
        </p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-400 font-mono pt-1">
          <span>Effective Date: {lastUpdated}</span>
          <span aria-hidden="true">·</span>
          <span>Last Updated: {lastUpdated}</span>
        </div>
      </div>

      {/* 2. Quick Summary Cards */}
      <section aria-label="Privacy highlights" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="p-5 rounded-2xl bg-[#0b0b11] border border-slate-800/90 space-y-2">
          <div className="w-9 h-9 rounded-xl bg-violet-950/60 border border-violet-800/50 flex items-center justify-center">
            <Lock className="w-4 h-4 text-violet-400" aria-hidden="true" />
          </div>
          <h2 className="text-sm font-bold text-white">No Accounts or Forms</h2>
          <p className="text-xs text-slate-400 leading-relaxed">
            This website does not require sign-ups, store passwords, or collect form submissions in a database.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-[#0b0b11] border border-slate-800/90 space-y-2">
          <div className="w-9 h-9 rounded-xl bg-emerald-950/50 border border-emerald-800/50 flex items-center justify-center">
            <MessageCircle className="w-4 h-4 text-emerald-400" aria-hidden="true" />
          </div>
          <h2 className="text-sm font-bold text-white">Direct Contact Only</h2>
          <p className="text-xs text-slate-400 leading-relaxed">
            You only share personal details when you intentionally email or message me on WhatsApp.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-[#0b0b11] border border-slate-800/90 space-y-2">
          <div className="w-9 h-9 rounded-xl bg-indigo-950/60 border border-indigo-800/50 flex items-center justify-center">
            <Cookie className="w-4 h-4 text-indigo-400" aria-hidden="true" />
          </div>
          <h2 className="text-sm font-bold text-white">No Data Sales</h2>
          <p className="text-xs text-slate-400 leading-relaxed">
            Meta Pixel is used solely to measure site visits and ad effectiveness—never to sell your data.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-[#0b0b11] border border-slate-800/90 space-y-2">
          <div className="w-9 h-9 rounded-xl bg-violet-950/60 border border-violet-800/50 flex items-center justify-center">
            <Scale className="w-4 h-4 text-violet-400" aria-hidden="true" />
          </div>
          <h2 className="text-sm font-bold text-white">Your Control &amp; Rights</h2>
          <p className="text-xs text-slate-400 leading-relaxed">
            You can request access, correction, or deletion of your inquiry emails or messages at any time.
          </p>
        </div>
      </section>

      {/* 3. Main Content Grid: Sticky TOC + Full Policy */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Sidebar Table of Contents */}
        <aside className="lg:col-span-3 lg:sticky lg:top-28">
          <nav
            aria-label="Privacy policy sections"
            className="p-5 rounded-2xl bg-[#0b0b11] border border-slate-800/90 space-y-3"
          >
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-200 flex items-center gap-2">
              <FileText className="w-3.5 h-3.5 text-violet-400" aria-hidden="true" />
              <span>On This Page</span>
            </div>
            <ul className="space-y-1.5 text-xs">
              {policySections.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="block py-1 text-slate-400 hover:text-violet-300 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        {/* Policy Body */}
        <article className="lg:col-span-9 space-y-10 text-slate-300 text-sm sm:text-[15px] leading-relaxed">
          <section id="overview" className="scroll-mt-28 p-6 sm:p-8 rounded-2xl bg-[#0b0b11] border border-slate-800/90 space-y-3">
            <h2 className="text-xl font-bold text-white tracking-tight">
              1. Overview &amp; Website Operator
            </h2>
            <p>
              This Privacy Policy explains how <strong className="text-white">Hemant Thakur</strong> (&ldquo;I&rdquo;, &ldquo;me&rdquo;, or &ldquo;my&rdquo;) handles personal information when you visit <strong className="text-white">https://hemantthakur.in</strong> (the &ldquo;Website&rdquo;) or reach out regarding freelance digital marketing, SEO, performance marketing, social media marketing, or web development services.
            </p>
            <p>
              The Website is operated by Hemant Thakur, based in Delhi NCR, India. I am committed to handling visitor information transparently and responsibly in accordance with applicable privacy principles, including India&apos;s Digital Personal Data Protection Act, 2023 (DPDP Act).
            </p>
          </section>

          <section id="information-collected" className="scroll-mt-28 p-6 sm:p-8 rounded-2xl bg-[#0b0b11] border border-slate-800/90 space-y-4">
            <h2 className="text-xl font-bold text-white tracking-tight">
              2. Information We Collect
            </h2>
            <p>
              You can browse the entire Website without creating an account, signing in, or submitting a web form. Specifically:
            </p>
            <ul className="space-y-2.5 pl-4 list-disc marker:text-violet-400">
              <li>
                <strong className="text-white">Information You Voluntarily Provide:</strong> If you contact me directly via email or WhatsApp, I receive the details you choose to share—such as your name, email address, phone number, business or website URL, and project requirements.
              </li>
              <li>
                <strong className="text-white">No On-Site Form Databases or Payments:</strong> The Website does not process online payments, store credit card details, or collect sensitive personal data through embedded forms.
              </li>
              <li>
                <strong className="text-white">Automatic Technical Information:</strong> Like most websites, standard network and security metadata (such as IP address, browser type, device type, referring URL, and access time) may be processed automatically by hosting infrastructure to deliver pages securely and reliably.
              </li>
            </ul>
          </section>

          <section id="direct-communication" className="scroll-mt-28 p-6 sm:p-8 rounded-2xl bg-[#0b0b11] border border-slate-800/90 space-y-4">
            <h2 className="text-xl font-bold text-white tracking-tight">
              3. Direct Communication (Email &amp; WhatsApp)
            </h2>
            <p>
              This Website provides direct contact links so you can reach me without intermediaries:
            </p>
            <ul className="space-y-2.5 pl-4 list-disc marker:text-violet-400">
              <li>
                <strong className="text-white">Email Inquiries (<a href={`mailto:${email}`} className="text-violet-300 hover:text-white underline underline-offset-4">{email}</a>):</strong> Clicking an email link opens your own email client. Any message you send is processed by your email provider and my email provider.
              </li>
              <li>
                <strong className="text-white">WhatsApp Click-to-Chat ({WHATSAPP_PHONE}):</strong> Clicking a WhatsApp button opens WhatsApp (<span className="font-mono text-xs text-slate-200">wa.me</span>) with an optional pre-filled message that you review and send manually. Once you navigate to WhatsApp, your message is governed by WhatsApp&apos;s own Privacy Policy and Terms of Service.
              </li>
            </ul>
            <p className="text-xs text-slate-400">
              Clicking the Copy button next to the email address or phone number on the Contact page only writes that contact detail to your device clipboard inside your browser—nothing is transmitted back to me.
            </p>
          </section>

          <section id="how-we-use" className="scroll-mt-28 p-6 sm:p-8 rounded-2xl bg-[#0b0b11] border border-slate-800/90 space-y-3">
            <h2 className="text-xl font-bold text-white tracking-tight">
              4. How Your Information Is Used
            </h2>
            <p>Any personal information you voluntarily share with me is used solely to:</p>
            <ul className="space-y-2 pl-4 list-disc marker:text-violet-400">
              <li>Respond to your inquiries, questions, and consultation requests.</li>
              <li>Prepare project scopes, proposals, estimates, or agreements you request.</li>
              <li>Deliver, manage, and communicate regarding contracted digital marketing, SEO, or web development services.</li>
              <li>Maintain basic business records and comply with applicable legal or tax obligations.</li>
              <li>Protect the security, availability, and integrity of the Website.</li>
            </ul>
            <p>
              <strong className="text-white">No Sale of Personal Data:</strong> I do not sell, rent, trade, or distribute your personal information to third-party data brokers or advertisers.
            </p>
          </section>

          <section id="hosting-security" className="scroll-mt-28 p-6 sm:p-8 rounded-2xl bg-[#0b0b11] border border-slate-800/90 space-y-3">
            <div className="flex items-center gap-2.5">
              <Server className="w-5 h-5 text-violet-400 shrink-0" aria-hidden="true" />
              <h2 className="text-xl font-bold text-white tracking-tight">
                5. Hosting, Infrastructure &amp; Technical Logs
              </h2>
            </div>
            <p>
              The Website is delivered via global content delivery and static hosting infrastructure (Cloudflare Pages). Cloudflare may temporarily process standard connection metadata—including IP addresses, HTTP request headers, and TLS telemetry—to route traffic, mitigate DDoS attacks, and ensure fast, secure page delivery.
            </p>
            <p>
              For details on how Cloudflare processes network data, please review Cloudflare&apos;s Privacy Policy at{' '}
              <a
                href="https://www.cloudflare.com/privacypolicy/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-violet-300 hover:text-white underline underline-offset-4"
              >
                cloudflare.com/privacypolicy
              </a>
              .
            </p>
          </section>

          <section id="cookies-fonts" className="scroll-mt-28 p-6 sm:p-8 rounded-2xl bg-[#0b0b11] border border-slate-800/90 space-y-4">
            <div className="flex items-center gap-2.5">
              <Cookie className="w-5 h-5 text-indigo-400 shrink-0" aria-hidden="true" />
              <h2 className="text-xl font-bold text-white tracking-tight">
                6. Cookies, Meta Pixel &amp; External Fonts
              </h2>
            </div>
            <p>
              This Website uses the <strong className="text-white">Meta Pixel</strong> (operated by Meta Platforms, Inc.) to understand page visits (<span className="font-mono text-xs text-slate-200">PageView</span> events), measure the effectiveness of advertising campaigns, and improve marketing relevance. The Meta Pixel may use cookies (such as <span className="font-mono text-xs text-slate-200">_fbp</span>) and receive standard browser data such as the URL visited, HTTP referrer, IP address, and browser/device information.
            </p>
            <p>
              You can learn how Meta collects and processes data in Meta&apos;s Privacy Policy at{' '}
              <a
                href="https://www.facebook.com/privacy/policy/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-violet-300 hover:text-white underline underline-offset-4"
              >
                facebook.com/privacy/policy
              </a>
              , and manage or limit ad tracking through your Meta account Ad Preferences or your browser cookie settings.
            </p>
            <p>
              To render typography consistently, the Website also loads font families (<span className="font-mono text-xs text-slate-200">Outfit</span> and <span className="font-mono text-xs text-slate-200">Plus Jakarta Sans</span>) from Google Fonts (<span className="font-mono text-xs text-slate-200">fonts.googleapis.com</span> / <span className="font-mono text-xs text-slate-200">fonts.gstatic.com</span>). When your browser requests those font files, Google receives standard request information such as your IP address and browser user agent. You can review Google&apos;s Privacy Policy at{' '}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-violet-300 hover:text-white underline underline-offset-4"
              >
                policies.google.com/privacy
              </a>
              .
            </p>
          </section>

          <section id="third-party-links" className="scroll-mt-28 p-6 sm:p-8 rounded-2xl bg-[#0b0b11] border border-slate-800/90 space-y-3">
            <div className="flex items-center gap-2.5">
              <Globe className="w-5 h-5 text-violet-400 shrink-0" aria-hidden="true" />
              <h2 className="text-xl font-bold text-white tracking-tight">
                7. External Links &amp; Social Profiles
              </h2>
            </div>
            <p>
              The Website contains outbound links to external websites—including live client portfolio websites, my official LinkedIn profile, my official Instagram profile, and WhatsApp. These third-party sites operate independently and maintain their own privacy policies and data practices.
            </p>
            <p>
              I do not control and am not responsible for the content, security, or privacy practices of external websites. I encourage you to review the privacy policy of any third-party site you visit.
            </p>
          </section>

          <section id="data-retention" className="scroll-mt-28 p-6 sm:p-8 rounded-2xl bg-[#0b0b11] border border-slate-800/90 space-y-3">
            <div className="flex items-center gap-2.5">
              <Clock className="w-5 h-5 text-indigo-400 shrink-0" aria-hidden="true" />
              <h2 className="text-xl font-bold text-white tracking-tight">
                8. Data Retention &amp; Security
              </h2>
            </div>
            <p>
              Direct emails and WhatsApp messages sent to me are retained only for as long as reasonably needed to answer your inquiry, manage active or past client work, resolve disputes, or comply with legal and accounting obligations.
            </p>
            <p>
              The Website is served over encrypted HTTPS connections. While I take reasonable care to protect information shared directly with me, no method of electronic transmission or storage over the internet is completely guaranteed to be 100% secure.
            </p>
          </section>

          <section id="your-rights" className="scroll-mt-28 p-6 sm:p-8 rounded-2xl bg-[#0b0b11] border border-slate-800/90 space-y-3">
            <div className="flex items-center gap-2.5">
              <Scale className="w-5 h-5 text-violet-400 shrink-0" aria-hidden="true" />
              <h2 className="text-xl font-bold text-white tracking-tight">
                9. Your Privacy Rights
              </h2>
            </div>
            <p>
              Depending on your jurisdiction—including under India&apos;s Digital Personal Data Protection Act, 2023 (DPDP Act)—you have the right to:
            </p>
            <ul className="space-y-2 pl-4 list-disc marker:text-violet-400">
              <li>Request confirmation and a summary of any personal information you have shared directly with me.</li>
              <li>Request correction or updating of inaccurate or incomplete contact details.</li>
              <li>Request deletion of your inquiry emails or messages when they are no longer needed for an active project or legal obligation.</li>
              <li>Withdraw consent for future communication at any time by replying or emailing me directly.</li>
            </ul>
            <p>
              To exercise any of these rights, send an email to{' '}
              <a
                href={`mailto:${email}?subject=Privacy%20Data%20Request%20%E2%80%93%20hemantthakur.in`}
                className="text-violet-300 hover:text-white underline underline-offset-4"
              >
                {email}
              </a>{' '}
              with the subject line &ldquo;Privacy Data Request&rdquo;. I will review and respond promptly.
            </p>
          </section>

          <section id="childrens-privacy" className="scroll-mt-28 p-6 sm:p-8 rounded-2xl bg-[#0b0b11] border border-slate-800/90 space-y-3">
            <div className="flex items-center gap-2.5">
              <Users className="w-5 h-5 text-indigo-400 shrink-0" aria-hidden="true" />
              <h2 className="text-xl font-bold text-white tracking-tight">
                10. Children&apos;s Privacy
              </h2>
            </div>
            <p>
              This Website offers professional digital marketing and web development services and is not intended for children under the age of 18. I do not knowingly collect personal information from minors. If you believe a child has sent personal information to me directly, please contact me so I can delete it promptly.
            </p>
          </section>

          <section id="policy-updates" className="scroll-mt-28 p-6 sm:p-8 rounded-2xl bg-[#0b0b11] border border-slate-800/90 space-y-3">
            <h2 className="text-xl font-bold text-white tracking-tight">
              11. Changes to This Privacy Policy
            </h2>
            <p>
              I may update this Privacy Policy from time to time to reflect changes in Website features, services, hosting infrastructure, or applicable legal requirements. Whenever changes are made, the &ldquo;Last Updated&rdquo; date at the top of this page will be revised accordingly.
            </p>
          </section>

          <section
            id="contact-privacy"
            className="scroll-mt-28 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-violet-950/50 via-[#120f24] to-[#0a0715] border border-violet-800/50 space-y-5"
          >
            <h2 className="text-2xl font-bold text-white tracking-tight">
              12. Questions About This Privacy Policy?
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              If you have any questions, concerns, or requests regarding this Privacy Policy or how your information is handled, please contact Hemant Thakur directly:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-black/35 border border-slate-800/80 space-y-1">
                <div className="text-slate-400 uppercase tracking-wider text-[10px] font-semibold">
                  Email (Preferred for Privacy Requests)
                </div>
                <a
                  href={`mailto:${email}?subject=Privacy%20Policy%20Inquiry%20%E2%80%93%20hemantthakur.in`}
                  className="font-mono text-sm text-violet-300 hover:text-white transition-colors break-all"
                >
                  {email}
                </a>
              </div>

              <div className="p-4 rounded-xl bg-black/35 border border-slate-800/80 space-y-1">
                <div className="text-slate-400 uppercase tracking-wider text-[10px] font-semibold">
                  WhatsApp Direct · Delhi NCR, India
                </div>
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-sm text-emerald-400 hover:text-emerald-300 transition-colors"
                >
                  {WHATSAPP_PHONE}
                </a>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-wrap">
              <a
                href={`mailto:${email}?subject=Privacy%20Policy%20Inquiry%20%E2%80%93%20hemantthakur.in`}
                className="inline-flex h-11 items-center justify-center gap-2 px-5 rounded-xl bg-white text-slate-950 hover:bg-slate-100 font-bold text-xs shadow-lg transition-all"
              >
                <Mail className="w-3.5 h-3.5 text-slate-950" aria-hidden="true" />
                <span>Email About Privacy</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>

              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 px-5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs shadow-md shadow-emerald-950/40 transition-all"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 text-white" ariaHidden />
                <span>WhatsApp Me</span>
              </a>

              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex h-11 items-center justify-center gap-2 px-5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 hover:text-white font-medium text-xs transition-colors"
              >
                <span>Go to Contact Page</span>
              </a>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
};
