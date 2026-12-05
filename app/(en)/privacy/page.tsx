import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";

export const metadata: Metadata = {
  title: "Privacy policy and personal data · Margot",
  description:
    "How Margot collects, uses, and protects your personal information — data we hold, how styling features use it, what's never sold, and how to request deletion.",
  alternates: { canonical: "/privacy", languages: { en: "/privacy", fr: "/fr/confidentialite", "x-default": "/privacy" } },
  robots: { index: true, follow: true },
};

const LAST_UPDATED = "4 December 2026";

export default function PrivacyPage() {
  return (
    <main className="bg-bg text-ink min-h-screen px-6 py-[clamp(48px,7vw,96px)]">
      <article className="max-w-[760px] mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-sans text-[12px] font-medium text-ink3 hover:text-ink no-underline"
        >
          <Icon name="ArrowLeft" size={14} />
          Back to Margot
        </Link>

        <header className="mt-8 mb-12">
          <h1 className="font-display font-normal text-ink m-0 text-[clamp(36px,5vw,60px)] leading-[1.05] tracking-tight2">
            Privacy <em>Policy</em>
          </h1>
          <p className="mt-3 font-sans text-[13px] text-ink3 tracking-tight7">
            Last updated: {LAST_UPDATED}
          </p>
        </header>

        <Section>
          <P>
            This Privacy Policy describes how <Strong>Margot</Strong> ("we", "us", "our"),
            operated by YAVREN, collects, uses, and protects your personal information
            when you use the Margot mobile application (the "App").
          </P>
          <P>
            By using Margot, you agree to the practices described in this policy. If you do not
            agree, please do not use the App.
          </P>
        </Section>

        <Hr />

        <Section title="1. Who we are">
          <P>
            Margot is a mobile application that helps you digitise your wardrobe, get outfit
            suggestions, and decide whether new clothing items fit your existing closet.
          </P>
          <P>
            The data controller is <Strong>YAVREN</Strong>, a French simplified joint-stock
            company (SAS) with a share capital of €5,000, registered with the Paris Trade and
            Companies Register (RCS) under no. 108 367 863, whose registered office is at
            78 avenue des Champs-Élysées, Bureau 326, 75008 Paris, France. YAVREN has not
            designated a Data Protection Officer; privacy requests are handled directly at the
            address below.
          </P>
          <P>
            <Strong>Contact email:</Strong>{" "}
            <a href="mailto:margot@margotwardrobe.com" className="underline hover:text-peach">
              margot@margotwardrobe.com
            </a>
          </P>
        </Section>

        <Section title="2. Data we collect">
          <P>We collect only the data necessary to deliver the App's features.</P>

          <Sub title="2.1 Data you provide directly">
            <Ul>
              <Li>
                <Strong>Account information</Strong> (optional): email address, name, profile
                photo if you sign in with Apple or Google.
              </Li>
              <Li>
                <Strong>Wardrobe data:</Strong> photos of clothing items you upload, item metadata
                (category, color, brand, tags, notes).
              </Li>
              <Li>
                <Strong>Body profile (optional):</Strong> gender, height, body shape, proportions and
                measurements you enter, and the selfie used to create your avatar. They are used to
                create and update your avatar and to personalise your advice (fit, sizes, stylist); the
                selfie also helps recognise your clothes in your photos. Proportions and measurements
                are used only for your avatar, and measurements are never sent as numbers to the
                provider that generates the image: it only receives a description in words.
              </Li>
              <Li>
                <Strong>Shopping and scan data:</Strong> product links, screenshots, item photos,
                and related notes you submit for purchase checks or wardrobe import.
              </Li>
              <Li>
                <Strong>Wear logs:</Strong> which items you wore on which dates.
              </Li>
              <Li>
                <Strong>Outfit ratings and feedback:</Strong> love / save / dismiss signals on
                AI-generated outfit suggestions.
              </Li>
              <Li>
                <Strong>Subscription receipts:</Strong> information about premium purchases,
                validated via Apple StoreKit and RevenueCat.
              </Li>
            </Ul>
          </Sub>

          <Sub title="2.2 Data collected with your explicit permission">
            <Ul>
              <Li>
                <Strong>Camera and photo library access</Strong> (iOS): only used to capture or
                import photos of clothing items into your wardrobe.
              </Li>
              <Li>
                <Strong>Calendar access</Strong> (iOS, optional): used to read event titles and
                times so Margot can suggest outfits appropriate for your day. Calendar data may be
                synced to your account so event outfits and reminders can work across sessions.
              </Li>
              <Li>
                <Strong>Approximate location</Strong> (optional): if you allow location access or
                choose a city, we keep with your account a location rounded to about 10 km, or the
                name of the city you chose. It is used for local weather, so outfit suggestions match
                the day's temperature, and, if you have a social profile, for the nearby account
                suggestions described in 2.4.
              </Li>
            </Ul>
          </Sub>

          <Sub title="2.3 Data collected automatically">
            <Ul>
              <Li>
                <Strong>Usage analytics:</Strong> events linked to the technical identifier of
                your account, not to your name or email address (screen views, feature
                interactions, session length), to improve the App. You can opt out at any time
                in the App under <em>Settings → Privacy &amp; data</em>.
              </Li>
              <Li>
                <Strong>Crash reports:</Strong> technical diagnostic information sent
                automatically when the App crashes.
              </Li>
              <Li>
                <Strong>Device information:</Strong> model, operating system version, language,
                time zone.
              </Li>
            </Ul>
          </Sub>

          <Sub title="2.4 Social features">
            <P>
              If you create a social profile (for people aged 15 and over), we also process:
            </P>
            <Ul>
              <Li>
                <Strong>Social profile:</Strong> username, display name, optional bio, private or
                public account, and the date and time you accepted the rules. Your birth month and
                year may be asked to confirm the age you declare; they do not appear on your profile.
              </Li>
              <Li>
                <Strong>Connections:</Strong> follows, requests, friends and blocked accounts.
              </Li>
              <Li>
                <Strong>Account suggestions:</Strong> if you are an adult, your approximate location
                is used to suggest public accounts of adults near you and, if your profile is public,
                to suggest you to them. Your city and the distance are never shown. You can stop being
                suggested in the social settings ("Suggest me to people near me").
              </Li>
              <Li>
                <Strong>Social content:</Strong> posted looks and reactions, messages and groups,
                votes, "Dress me" requests and suggestions, moodboard and wishlist.
              </Li>
              <Li>
                <Strong>Reports:</Strong> the reporting account, or a hashed fingerprint of the IP
                address for a report sent from the vote page, the reason chosen, a copy of the
                reported content and the handling dates.
              </Li>
            </Ul>
            <P>
              <Strong>Who sees what.</Strong> Your account is public by default, unless you are under
              18: then it is private by default. You choose when you create your profile and can
              change it at any time in the settings. With a public account, every social member can
              see your closet and the looks posted for everyone. With a private account, only the
              people you accept see them. Even with a private account,
              your display name, username and bio stay visible to social members. Your profile photo is only shown to your friends;
              others see your initials. No one but you generates an image of your face, and a look
              shows your avatar only if you post it yourself. Your moodboard cut-outs stay visible
              only to you, except studio photos redrawn with Premium, which people who see your
              closet can see.
            </P>
            <P>
              <Strong>Public links.</Strong> A vote shared through a public link shows anyone with the link the occasion, the first name you confirm and its initial, and the photos of the clothes you approve, with their name and category. An outfit on your avatar is shown only if you select that preview, view it and confirm it before publishing the link. The link never shows your profile photo. The link expires 7 days after the vote ends and you can remove it at any time. People who vote without
              an account may leave a first name and a short reason, visible to the person who
              created the vote, and to our team if that person reports the reply. To record one vote per device and limit abuse, when you vote, the
              vote page sets a technical cookie (8 days) that identifies the device; we keep with
              your vote a hashed fingerprint of this device identifier, for as long as the vote is
              kept, and only a hashed fingerprint of the IP address, not the address itself. An invitation page shows only the display
              name, username and initial of the person who invites.
            </P>
            <P>
              <Strong>Reports and moderation.</Strong> A report stays confidential. Our team
              reviews it within 24 hours and sees only the reported content, never the rest of the
              closet, private notes or other conversations. The copy of the reported content is
              erased as soon as the decision is made; the record of the report (reporting account or IP
              address fingerprint, reason, status and dates) is deleted with the account of the person who sent it or of the person it
              concerns.
            </P>
            <P>
              <Strong>Removal and limits.</Strong> When you remove content, hide a piece, block
              someone or go back to private, new openings are refused. An image already opened may
              stay visible for a while: an image link already loaded stays valid for up to one hour
              and a phone may keep it in its cache. A public vote link stays visible until you
              remove it or it expires, even if you then hide its pieces. It is also removed when you
              delete the vote or your account, and when our team, after a report, hides the vote or
              your profile, hides or removes one of its pieces, or suspends your access to the
              social features. A preview of the link already shown in a messaging app (occasion,
              initial of the first name and photos) may stay there after the link is removed. We
              cannot erase a
              screenshot or a copy made by someone else. Pieces another member added with "I have
              it too" stay theirs.
            </P>
          </Sub>

          <P>
            We do <Strong>not</Strong> collect: precise advertising identifiers (IDFA), browsing
            history outside the App, contacts, microphone audio, health data, or financial
            account details.
          </P>
        </Section>

        <Section title="3. How we use your data">
          <P>We use your data exclusively to:</P>
          <Ul>
            <Li>
              Power the App's core features (digital wardrobe, outfit suggestions, "Check Before
              You Buy", Vinted listing generation).
            </Li>
            <Li>
              Personalise outfit recommendations based on your wear history, style preferences,
              and calendar/weather context.
            </Li>
            <Li>
              Process and validate subscription payments via Apple's IAP system and RevenueCat.
            </Li>
            <Li>Diagnose technical issues, monitor App stability, and improve features.</Li>
            <Li>
              <Strong>Train and improve our models:</Strong> the clothing photos you upload may
              be used to train and improve the models that power Margot's features (for example
              clothing recognition and outfit suggestions). You can object at any time by
              emailing{" "}
              <a href="mailto:margot@margotwardrobe.com" className="underline hover:text-peach">
                margot@margotwardrobe.com
              </a>
              .
            </Li>
            <Li>Communicate with you about account or subscription matters.</Li>
          </Ul>
          <P>
            We do <Strong>not</Strong> sell your app data, share wardrobe contents with data
            brokers, or use your wardrobe data for advertising.
          </P>

          <Sub title="Legal bases (GDPR Art. 6)">
            <Ul>
              <Li>
                <Strong>Performance of a contract:</Strong> wardrobe storage, outfit
                suggestions, purchase checks, subscription management — everything needed to
                provide the App you signed up for.
              </Li>
              <Li>
                <Strong>Consent:</Strong> calendar, location, camera and photo-library access
                (via iOS permissions, revocable at any time in iOS Settings), and any marketing
                communications. Withdrawing consent does not affect the lawfulness of prior
                processing.
              </Li>
              <Li>
                <Strong>Legitimate interest:</Strong> in-app usage analytics (opt-out available
                in <em>Settings → Privacy &amp; data</em>), crash diagnostics, abuse
                prevention, and training and improving our models on uploaded clothing photos
                (you can object at any time — see Section 7).
              </Li>
              <Li>
                <Strong>Legal obligation:</Strong> retention of subscription and billing records
                for tax and accounting purposes.
              </Li>
            </Ul>
          </Sub>
        </Section>

        <Section title="4. Automated styling and image processing">
          <P>
            Margot uses Google Gemini through a server-side proxy to generate outfit suggestions,
            analyse clothing, create shopping verdicts, and prepare wardrobe or resale content.
            Depending on the feature you use, the following information may be sent for processing:
          </P>
          <Ul>
            <Li>
              Wardrobe item descriptions such as categories, colors, materials, seasons, and style
              tags.
            </Li>
            <Li>Photos or screenshots you explicitly submit for wardrobe import, item analysis, product photo generation, or purchase checks.</Li>
            <Li>The day's context, such as weather and relevant calendar event titles or times.</Li>
            <Li>Your stated style preferences and app settings.</Li>
          </Ul>
          <P>
            We do <Strong>not</Strong> send your name, email address, payment details, or direct
            account identifier to model providers. Requests are routed through our backend so API
            keys stay private and usage can be rate-limited.
          </P>
        </Section>

        <Section title="5. Third parties we share data with">
          <P>We use a small number of trusted service providers to operate the App.</P>
          <div className="overflow-x-auto my-6">
            <table className="w-full border-collapse text-left text-[14px]">
              <thead>
                <tr className="border-b border-warm2">
                  <Th>Provider</Th>
                  <Th>Purpose</Th>
                  <Th>Data shared</Th>
                </tr>
              </thead>
              <tbody>
                <Tr provider="Supabase" purpose="Storage of wardrobe data, accounts, wear logs" data="All wardrobe data, account data" />
                <Tr provider="Google Gemini" purpose="Outfit suggestions, clothing analysis, shopping verdicts, and image processing" data="Wardrobe summaries, submitted photos/screenshots, style context" />
                <Tr provider="Anthropic" purpose="Internal development tools: preparing the test sets that measure and improve clothing recognition" data="Uploaded clothing photos, without name, email address or account identifier" />
                <Tr provider="RevenueCat" purpose="Validate and manage premium subscriptions" data="Subscription receipt + anonymous user ID" />
                <Tr provider="Apple" purpose="Payment processing, app distribution" data="Per Apple's privacy policy" />
                <Tr provider="OpenWeatherMap" purpose="Local weather for outfit context" data="Approximate location only" />
                <Tr provider="remove.bg / rembg" purpose="Background removal on photos" data="Item photos (processed in real-time, not retained)" />
              </tbody>
            </table>
          </div>
          <P>
            We do not share wardrobe or account data with advertising networks, data brokers, or
            third-party marketing services.
          </P>
        </Section>

        <Section title="6. How long we keep your data">
          <Ul>
            <Li>
              <Strong>Wardrobe data, wear logs, account data:</Strong> retained as long as your
              account exists. Active account data is deleted when you delete your account, while
              backups and operational logs may take up to 30 days to expire.
            </Li>
            <Li>
              <Strong>Crash reports and analytics:</Strong> retained for 90 days, then
              aggregated/anonymised or deleted.
            </Li>
            <Li>
              <Strong>Subscription receipts:</Strong> retained as required by Apple's IAP records
              (typically 7 years for tax/legal purposes).
            </Li>
            <Li>
              <Strong>Transient import files</Strong> (temporary photos used during wardrobe
              import or onboarding): automatically purged after 7 days.
            </Li>
            <Li>
              <Strong>Social content:</Strong> kept until you remove it or delete your account.
              Removed share files are erased by an automatic job, with a second check at least 24
              hours later.
            </Li>
            <Li>
              <Strong>Previous username:</Strong> reserved for 30 days after a change or after the
              account is deleted, so that an old link does not lead to someone else.
            </Li>
            <Li>
              <Strong>Vote through a public link:</Strong> the link stops working 7 days after the
              vote ends, or as soon as you remove it; copies of its photos are then erased by the
              automatic job. IP address fingerprints from the vote page are erased at the latest two
              days after the end of the month in which they were created, except the one attached
              to a report sent from the vote page, which is kept for as long as that report.
            </Li>
            <Li>
              <Strong>Copy of reported content:</Strong> erased as soon as the team makes its
              decision.
            </Li>
          </Ul>
          <P>
            You can delete your account at any time from the App's Settings screen. This removes
            your active account and wardrobe data immediately, subject to the backup, log, and legal
            retention periods described above. Photo files are erased right after, with a second
            check at least 24 hours later.
          </P>
        </Section>

        <Section title="7. Your rights (GDPR & equivalent)">
          <P>
            If you are located in the European Union, the United Kingdom, or another jurisdiction
            with similar privacy laws, you have the right to:
          </P>
          <Ul>
            <Li>
              <Strong>Access</Strong> the personal data we hold about you.
            </Li>
            <Li>
              <Strong>Correct</Strong> inaccurate data.
            </Li>
            <Li>
              <Strong>Delete</Strong> your data (right to erasure).
            </Li>
            <Li>
              <Strong>Export</Strong> your data in a portable format.
            </Li>
            <Li>
              <Strong>Object</Strong> to or restrict certain processing.
            </Li>
            <Li>
              <Strong>Withdraw consent</Strong> for optional permissions at any time via iOS
              Settings.
            </Li>
            <Li>
              <Strong>Lodge a complaint</Strong> with your local data protection authority
              (in France: the CNIL, cnil.fr).
            </Li>
          </Ul>
          <P>
            To exercise any of these rights, email{" "}
            <a href="mailto:margot@margotwardrobe.com" className="underline hover:text-peach">
              margot@margotwardrobe.com
            </a>
            . We will respond within 30 days.
          </P>
        </Section>

        <Section title="8. Security">
          <Ul>
            <Li>All data is encrypted in transit (TLS 1.2+).</Li>
            <Li>Data at rest in Supabase is encrypted (AES-256).</Li>
            <Li>Access to production systems is restricted to authorised personnel.</Li>
            <Li>
              Authentication uses Apple Sign In / Google Sign In OAuth; we do not store passwords.
            </Li>
          </Ul>
          <P>
            If we become aware of a data breach affecting your personal information, we will
            notify the competent supervisory authority (in France, the CNIL) within 72 hours
            where required by GDPR Article 33, and inform you without undue delay whenever the
            breach is likely to result in a high risk to your rights (GDPR Article 34).
          </P>
        </Section>

        <Section title="9. Children's privacy">
          <P>
            Margot is not directed at children under 13. We do not knowingly collect personal data
            from children under 13. If you believe we have collected data from a child under 13,
            please contact us at{" "}
            <a href="mailto:margot@margotwardrobe.com" className="underline hover:text-peach">
              margot@margotwardrobe.com
            </a>{" "}
            and we will delete it promptly.
          </P>
          <P>
            In France, users under 15 need the consent of a parent or guardian (Article 45 of
            the French Data Protection Act). Elsewhere in the European Economic Area and the
            United Kingdom, the applicable age of digital consent (13 to 16 depending on the
            country) applies.
          </P>
        </Section>

        <Section title="10. International data transfers">
          <P>
            Your wardrobe and account data is hosted by Supabase on infrastructure located in
            London, United Kingdom. The UK benefits from a European Commission adequacy
            decision, so this transfer requires no additional safeguards.
          </P>
          <P>
            Some of our service providers are located outside the European Economic Area, including
            Google, RevenueCat, and other infrastructure providers in the United States. Where data is transferred internationally,
            we rely on Standard Contractual Clauses adopted by the European Commission to ensure
            your data receives an equivalent level of protection.
          </P>
        </Section>

        <Section title="11. Website, cookies and analytics">
          <P>
            This section covers the margotwardrobe.com website (hosted by Vercel Inc., USA).
            On your first visit, a consent banner lets you accept or decline cookies — both
            choices are equally easy, and declining keeps only cookie-free, anonymous
            statistics. No advertising or analytics cookie is set before you consent.
          </P>
          <div className="overflow-x-auto my-6">
            <table className="w-full border-collapse text-left text-[14px]">
              <thead>
                <tr className="border-b border-warm2">
                  <Th>Service</Th>
                  <Th>Purpose</Th>
                  <Th>Basis · lifetime</Th>
                </tr>
              </thead>
              <tbody>
                <Tr provider="Google Analytics 4" purpose="Audience measurement (visits, pages, sources)" data="Consent · up to 13 months" />
                <Tr provider="Meta Pixel" purpose="Advertising measurement and campaign attribution" data="Consent · up to 13 months" />
                <Tr provider="PostHog (EU)" purpose="Cookie-free product analytics (aggregated)" data="Legitimate interest · no cookie without consent" />
                <Tr provider="Consent storage" purpose="Remembering your cookie choice (local storage)" data="Exempt technical storage · 6 months" />
              </tbody>
            </table>
          </div>
          <P>
            You can withdraw or change your choice at any time via the{" "}
            <Strong>“Manage cookies”</Strong> link in the site footer, which reopens the consent
            banner. Withdrawing is as easy as consenting, in line with CNIL guidelines.
          </P>
        </Section>

        <Section title="12. Changes to this policy">
          <P>
            We may update this Privacy Policy from time to time. When we make material changes, we
            will notify you in the App and update the "Last updated" date at the top.
          </P>
        </Section>

        <Section title="13. Contact">
          <P>
            If you have any questions about this Privacy Policy or how we handle your data, please
            contact:
          </P>
          <P>
            <Strong>YAVREN</Strong> (SAS) — 78 avenue des Champs-Élysées, Bureau 326, 75008
            Paris, France
            <br />
            Email:{" "}
            <a href="mailto:margot@margotwardrobe.com" className="underline hover:text-peach">
              margot@margotwardrobe.com
            </a>
          </P>
          <P className="text-ink3 text-[13px] italic">
            For data protection requests, please include "Privacy Request" in the subject line.
          </P>
        </Section>
      </article>
    </main>
  );
}

// --- helpers ---------------------------------------------------------------

function Section({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <section className="mb-10">
      {title && (
        <h2 className="font-display font-normal text-ink text-[clamp(20px,2.2vw,26px)] leading-[1.2] tracking-tight4 mt-10 mb-4">
          {title}
        </h2>
      )}
      {children}
    </section>
  );
}

function Sub({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-5 mb-3">
      <h3 className="font-display italic text-ink2 text-[16px] leading-[1.3] tracking-tight5 mb-2">
        {title}
      </h3>
      {children}
    </div>
  );
}

function P({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      className={`font-sans text-[15px] leading-[1.65] text-ink2 tracking-tight7 [text-wrap:pretty] my-3 ${className ?? ""}`}
    >
      {children}
    </p>
  );
}

function Ul({ children }: { children: React.ReactNode }) {
  return <ul className="font-sans text-[15px] leading-[1.65] text-ink2 tracking-tight7 list-disc ml-5 my-3 space-y-1.5">{children}</ul>;
}

function Li({ children }: { children: React.ReactNode }) {
  return <li className="[text-wrap:pretty]">{children}</li>;
}

function Strong({ children }: { children: React.ReactNode }) {
  return <strong className="font-semibold text-ink">{children}</strong>;
}

function Hr() {
  return <hr className="my-10 border-0 h-px bg-warm2" />;
}

function Th({ children }: { children: React.ReactNode }) {
  return (
    <th className="py-3 pr-4 font-sans text-[12px] font-medium text-ink3">
      {children}
    </th>
  );
}

function Tr({ provider, purpose, data }: { provider: string; purpose: string; data: string }) {
  return (
    <tr className="border-b border-warm2/60 last:border-b-0">
      <td className="py-3 pr-4 font-sans text-[14px] font-medium text-ink tracking-tight7">{provider}</td>
      <td className="py-3 pr-4 font-sans text-[14px] text-ink2 tracking-tight7">{purpose}</td>
      <td className="py-3 font-sans text-[14px] text-ink2 tracking-tight7">{data}</td>
    </tr>
  );
}
