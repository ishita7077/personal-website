import type { Metadata } from "next";
import "./investor-list.css";

const sheetUrl =
  "https://docs.google.com/spreadsheets/d/104Tc39kpNb9mSqReCyo0nYTxludNB6BKjC_pJLWoE9M/edit?usp=sharing";
const csvUrl =
  "https://docs.google.com/spreadsheets/d/104Tc39kpNb9mSqReCyo0nYTxludNB6BKjC_pJLWoE9M/export?format=csv&gid=0";
const pageUrl = "https://ishitasrivastava.xyz/investor-list";

export const metadata: Metadata = {
  title: "Free Investor List · Ishita Srivastava",
  description:
    "A free, unvetted list of 3,800+ early-stage AI investor email routes researched in November 2026. Open the Google Sheet or download the CSV.",
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Free Investor List",
    description:
      "3,800+ investor email routes. Free Google Sheet and direct CSV. Check each contact before emailing.",
    url: pageUrl,
    type: "website",
  },
};

const dataset = {
  "@context": "https://schema.org",
  "@type": "Dataset",
  name: "Free Investor List",
  description:
    "3,851 distinct investor email routes recorded across Embodi outreach. The list is unvetted; current role, recent AI investment, email validity, and delivery are not guaranteed.",
  creator: { "@type": "Person", name: "Ishita Srivastava" },
  dateModified: "2026-11-30",
  isAccessibleForFree: true,
  url: sheetUrl,
  variableMeasured: ["S.No.", "Name", "Fund", "Email"],
  distribution: {
    "@type": "DataDownload",
    encodingFormat: "text/csv",
    contentUrl: csvUrl,
  },
};

export default function InvestorListPage() {
  return (
    <main className="investor-list-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(dataset) }}
      />
      <header className="investor-menu">
        <span className="investor-menu-left">
          <span aria-hidden="true">●</span>
          <strong>Notes</strong>
          <span>File</span>
        </span>
        <span>Nov 30 · 2026</span>
      </header>
      <div className="investor-desktop">
        <aside className="investor-shortcuts" aria-hidden="true">
          <span>◎<small>MindReader</small></span>
          <span>▥<small>DataCity</small></span>
        </aside>
        <article className="investor-window">
          <div className="investor-toolbar">
            <span className="investor-lights" aria-hidden="true"><i /><i /><i /></span>
            <span>Notes</span>
            <a href="/notes/about-me" aria-label="Return to Ishita’s website">↗</a>
          </div>
          <div className="investor-window-body">
            <nav className="investor-sidebar" aria-label="Notes">
              <div className="investor-search" aria-hidden="true">⌕ &nbsp; Search notes</div>
              <div className="investor-group">PINNED</div>
              <a className="investor-nav-item investor-nav-active" href="#free-investor-list">
                <strong>📬 Free Investor List</strong><small>11/30/2026</small>
              </a>
              <div className="investor-separator" />
              <a className="investor-nav-item" href="/notes/about-me">
                <strong>👋 about me</strong><small>home</small>
              </a>
            </nav>
            <div className="investor-content">
              <div className="investor-date">November 30, 2026</div>
              <div className="investor-note">
                <span className="investor-emoji" aria-hidden="true">📬</span>
                <h1 id="free-investor-list">Free Investor List</h1>
                <p>I made a list of 3,800+ investor email IDs with a Deep Agents project in November 2026. The search focused on early-stage AI investors, including recent AI cap tables. It’s unvetted, so check each contact before you email.</p>
                <p>Cold investor outreach has a vv low conversion rate, but MOST founders outside San Francisco need a wide top of funnel. I wish I could pick the most “thesis-aligned VCs” for you, but in today’s frothy market I’d rather not pre-select. Everyone <em>can</em> invest in everything. Shoot your shot! Worst case, no reply.</p>
                <p>“Comment LIST…”</p>
                <p>Nope, never. The link is right here. Also, it’s free.</p>
                <p className="investor-action"><a href={sheetUrl}>Get the list</a></p>
                <p>Share this in your founder circles. And if you’re a founder, obsess over every word in your cold email. My DMs are open for a quick review. I can put on my old VC hat.</p>
                <p className="investor-quote">“I’m not throwing away MY shot!”<br />— Hamilton</p>
                <p className="investor-agent-links">For agents: <a href={csvUrl}>CSV</a> · <a href="/investor-list/dataset.json">dataset details</a> · <a href="/investor-list/llms.txt">plain-text guide</a></p>
              </div>
            </div>
          </div>
        </article>
      </div>
    </main>
  );
}
