import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowUpRight,
  Compass,
  HelpCircle,
  ExternalLink,
} from "lucide-react";
import PageHeader from "../components/layout/PageHeader";
import Container from "../components/common/Container";
import SectionTitle from "../components/common/SectionTitle";
import ContactForm from "../components/contact/ContactForm";
import { siteConfig, socialLinks, contactFaqs } from "../data/siteData";

export const metadata = {
  title: "Contact",
  description:
    "Connect with Dev On at Anathalaya Road, Katihar, Bihar - 854105, India or reach our support desk at support@ajitdev.com.",
};

export default function ContactPage() {
  return (
    <>
      {/* 1. PageHeader & Breadcrumbs */}
      <PageHeader
        badge="Admissions & Concierge"
        title="Connect With Us"
        description="Reach out for program admissions, studio visits in Katihar, or personalized guidance from our support team."
      />

      {/* 2. Contact Information & 3. Contact Form */}
      <section className="border-b border-[#29292E] bg-[#0B0B0D] py-16 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Column: Contact Info, Address, Socials */}
            <div className="space-y-6 lg:col-span-5">
              <div className="luxury-card p-6 sm:p-8">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#D4AF37]">
                  Direct Contact
                </p>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-[#F5F5F0]">
                  Campus &amp; Support Desk
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                  Visit our campus on Anathalaya Road or write directly to our
                  support desk for prompt assistance.
                </p>

                <ul className="mt-7 space-y-5 text-sm">
                  <li className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#D4AF37]/30 bg-[#0B0B0D] text-[#D4AF37]">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs uppercase tracking-[0.14em] text-[#A1A1AA]">
                        Campus Address
                      </p>
                      <p className="mt-0.5 font-medium leading-relaxed text-[#F5F5F0]">
                        {siteConfig.address}
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#D4AF37]/30 bg-[#0B0B0D] text-[#D4AF37]">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs uppercase tracking-[0.14em] text-[#A1A1AA]">
                        Support Email
                      </p>
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="mt-0.5 inline-block font-medium text-[#F5F5F0] transition-colors hover:text-[#D4AF37]"
                      >
                        {siteConfig.email}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#D4AF37]/30 bg-[#0B0B0D] text-[#D4AF37]">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs uppercase tracking-[0.14em] text-[#A1A1AA]">
                        Telephone
                      </p>
                      <a
                        href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                        className="mt-0.5 inline-block font-medium text-[#F5F5F0] transition-colors hover:text-[#D4AF37]"
                      >
                        {siteConfig.phone}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#D4AF37]/30 bg-[#0B0B0D] text-[#D4AF37]">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs uppercase tracking-[0.14em] text-[#A1A1AA]">
                        Visiting Hours
                      </p>
                      <p className="mt-0.5 font-medium text-[#F5F5F0]">
                        {siteConfig.hours}
                      </p>
                    </div>
                  </li>
                </ul>

                {/* Social Links */}
                <div className="mt-8 border-t border-[#29292E] pt-6">
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#D4AF37]">
                    Social Channels
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-2.5">
                    {socialLinks.map((social) => (
                      <a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between rounded-lg border border-[#29292E] bg-[#0B0B0D] px-3.5 py-2.5 text-xs text-[#F5F5F0] transition-colors hover:border-[#D4AF37]/60 hover:text-[#D4AF37]"
                      >
                        <span>{social.name}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>

      {/* 4. Interactive Campus Location Map */}
      <section className="border-b border-[#29292E] bg-[#141417] py-16 lg:py-24">
        <Container>
          <div className="overflow-hidden rounded-2xl border border-[#29292E] bg-[#0B0B0D] shadow-2xl">
            <div className="grid items-stretch lg:grid-cols-12">
              <div className="flex flex-col justify-between p-8 lg:col-span-5 lg:p-10">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#D4AF37]">
                    <Compass className="h-4 w-4" aria-hidden="true" />
                    <span>Campus Location</span>
                  </div>
                  <h2 className="mt-3 font-serif text-2xl font-semibold text-[#F5F5F0] sm:text-3xl">
                    Katihar Studio &amp; Institute
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                    Conveniently situated along Anathalaya Road in central
                    Katihar, Bihar. Visitors and prospective students are welcome
                    during salon hours.
                  </p>

                  <div className="mt-6 rounded-xl border border-[#29292E] bg-[#141417] p-4">
                    <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#D4AF37]">
                      Address
                    </p>
                    <p className="mt-1.5 text-sm font-medium text-[#F5F5F0]">
                      {siteConfig.address}
                    </p>
                  </div>
                </div>

                <div className="mt-8 space-y-4 border-t border-[#29292E] pt-6">
                  <div className="space-y-1.5 text-xs text-[#A1A1AA]">
                    <p>
                      <strong className="text-[#F5F5F0]">Coordinates:</strong>{" "}
                      25.5455&deg; N, 87.5748&deg; E
                    </p>
                    <p>
                      <strong className="text-[#F5F5F0]">Support Desk:</strong>{" "}
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="text-[#D4AF37] hover:underline"
                      >
                        {siteConfig.email}
                      </a>
                    </p>
                  </div>

                  <a
                    href={siteConfig.mapDirectionsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border border-[#D4AF37]/60 bg-transparent px-4 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#D4AF37] transition-colors hover:bg-[#D4AF37] hover:text-[#0B0B0D]"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Embedded Google Map */}
              <div className="relative min-h-[340px] border-t border-[#29292E] bg-[#111115] lg:col-span-7 lg:min-h-[450px] lg:border-l lg:border-t-0">
                <iframe
                  title="Campus Location — Anathalaya Road, Katihar, Bihar - 854105, India"
                  src={siteConfig.mapEmbedUrl}
                  width="600"
                  height="450"
                  className="h-full min-h-[340px] w-full border-0 lg:min-h-[450px]"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 5. FAQ Section */}
      <section id="faq" className="bg-[#0B0B0D] py-16 lg:py-24">
        <Container>
          <SectionTitle
            badge="Admissions FAQ"
            title="Frequently Asked Questions"
            description="Key guidance on cohort admissions, studio residency formats, and support inquiries."
            align="center"
          />

          <div className="mx-auto mt-12 grid max-w-4xl gap-5 md:grid-cols-2">
            {contactFaqs.map((faq) => (
              <article key={faq.question} className="luxury-card p-6 sm:p-7">
                <div className="flex items-start gap-3">
                  <HelpCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-[#F5F5F0]">
                      {faq.question}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
