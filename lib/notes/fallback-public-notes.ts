import { Note } from "@/lib/notes/types";
import { siteConfig } from "@/config/site";

// Fallback public notes used when Supabase is not configured.
// These mirror the markdown files in content/notes/*.md.

const substackLine = `for long-form writing, see [The Numismatica](${siteConfig.substackUrl}).`;

const ABOUT_ME_CONTENT = `# about me

## Hello!

I am an electronics engineer (BITS Pilani; two research papers in Physics). I've spent my life hopping between Mumbai, Dubai and Bangkok. I'm a researcher and early-stage operator. I was an early member of the Elixir Capital and Woodstock Fund teams, where I led investments and research for 4 years. I have helped founders raise $70M+ from investors like Founders Fund, Dr. Gavin Wood etc.

Most recently, I was the VP of Strategic Initiatives at Polkassembly - which shut down a month ago. I'm now a core contributor to Cassini Research. Recent builds include [MindReader - EQ in AI](https://mindreaderai.vercel.app/) and [GTA DataCity: San Francisco](https://datacity-pi.vercel.app/), a playable 3D atlas of SF AI coworking spaces.

## Get in touch

AI is my second rodeo at world changing technologies and I know one thing for sure: community is everything. I love connecting with founders, researchers, and tinkerers. If something here resonates - reach out to me at [ishita@polkafoundation.com](mailto:ishita@polkafoundation.com)

<details>
<summary>I love contributing to open source projects</summary>

- Share your github / bluesky / twitter link

</details>

<details>
<summary>I'm an active product hunter, I love helping companies launch</summary>

- Count me as a beta tester

</details>

<details>
<summary>I occasionally take fundraising calls</summary>

- My forte is deep tech, early stage
- For 2026 I am only doing pitch deck reviews

</details>

<details>
<summary>I love book clubs</summary>

- I used to host Ravensvest Unions - an introverted researcher's paradise
- Send me your fav whitepaper, book, blogpost and I will write back with my notes within 1 week

</details>

<details>
<summary>$100: Hire me for a week</summary>

- Founders always have a side experiment they never get to run. I'll run yours.
- The rule: describe the experiment with a clear goal at the end of one week. I go explore it, ship it, or come back with a map of what it'd take.

</details>`;

const MY_JOURNEY_CONTENT = `# my journey

## current

- **Cassini Research · Core Contributor**
  - Building MindReader, a product that simulates how multimodal content lands across an average brain - exploring EQ in AI.

- **[GTA DataCity: San Francisco](https://datacity-pi.vercel.app/)**
  - Built a playable 3D map of SF AI coworking spaces - turning a research spreadsheet into a game.
  - Started at a Stanford x DeepMind hackathon and launched as a public city exploration project.

## previously

- **Polkassembly - Remote (Bangkok)**
  - VP of strategic initiatives · $25M SaaS company · 40+ enterprise clients
  - Built and shipped GavBot, an AI fundraising co-pilot used by 1,200+ founders
  - Led polkassembly's $250K raise with Gavin Wood (Ethereum co-founder) as lead investor
  - Scaled Polkasafe (treasury tooling for blockchain protocols) from $35M to $300M AUM in 6 months - 2nd largest in the Polkadot ecosystem

- **Avail · Blockchain Infra Builder · $800M Series A backed by Founders Fund - Dubai**
  - Led and executed their $70M raise - Peter Thiel's Founders Fund co-led both Seed and Series A
  - Led vendor negotiations with market makers and exchanges for their token launch; the token delivered $350M trading volume in week 1, top 1% of 5K+ crypto launches
  - Wrote the industry's first Token Vendor Negotiations Handbook - 500+ founders, $8M+ in token launch costs saved

- **Elixir Capital · VC Fund based out of London & Abu Dhabi · hub71 - Abu Dhabi**
  - Established Research Unions - researcher community with 100+ technical members
  - As Investments Principal - sourced and led due diligence on 300+ startups
  - Built Elixir's Investment Research platform including co-authoring thought leadership reports on Blockchain investing that received 2M views on X

- **Woodstock Fund · India's Oldest Blockchain VC Fund · $300M peak AUM - Dubai**
  - Speed ran Analyst to Research Partner in 2 years; featured in YourStory (49M readers), KR Asia
  - Deployed $4.5M across 15 deals; brought Sequoia as co-lead on MetaSky

- **Deutsche Bank · Germany's largest bank · Intern - Mumbai office**
  - Built Python automations for equities market risk desk
  - Declined pre-placement offer to join Woodstock Fund

- **BITS Pilani · Electronics and Instrumentation (EIE), with a Minor in Finance**
  - Publications:
    - Paper on Antenna design presented at European Conf. on Antenna & Propagation
    - Paper in Physics published in Begell House's Telecommunications & Radio Engineering journal
    - 15 citations; Research Gate profile
  - Events Head, Culture Fest: Directed 120+ volunteers in executing 48 high-impact performing arts events, managing a $130K budget
  - Elected as Department Secretary by 100+ student members; acted as liaison between faculty and student body

## & related paraphernalia

- Mentoring: Helped 50+ entrepreneurs via programs with Polkadot Decoded, Women in Web3 and Builder's Tribe; hosted and moderated 3 panels with 300+ audience
- Paws 2 Whiskers Volunteer: Conduct online foster trainings and adopted my rescue dog
- McKinsey NGWL: Invited to McKinsey's Next Generation Women Leaders' summit (Asia, 2020)
- Economic Times Award: Won Economic Times' 4-phased national competition; in the top 0.3% (2020)
- Interests: acted in 3 college drama productions, 4 years of training in Hindustani Classical Singing, and traveled across SE Asia and Europe, visited 15 countries since 2020`;

const FAV_PAPERS_CONTENT = `# fav papers

Current top 3 research papers + hot takes:

## [Reinforcement Learning via Self-Distillation](https://arxiv.org/pdf/2601.20802)

_read with 90/30 paper club_

The paper talks about how to get a "wiser" version of the model to teach its own student self.

Who needs external beings? An entity is its own best eval - (proposed)

In practice - we let the model look at its own attempt again with the error attached, then distill that hindsight back into the original policy token by token. same model, but one version knows what went wrong.

The discussion group eventually decided its kinda useless and even with the outcome gains - better credit assignment is ahead of its time and has limited real world impact right now.

**fav equation**

> L_SDPO(θ) = Σ_t KL(π_θ(· | x, y_<t) || stopgrad(π_θ(· | x, f, y_<t)))
>
> the student is on the left; the same model after seeing feedback is on the right. the stop-gradient is the hinge: only the student moves.

## [Toward Generalist Autonomous Research via Hypothesis-Tree Refinement](https://arxiv.org/pdf/2606.11926)

_read with Learning Layer lab_

I was deeply excited to read this, given my background in research. The paper treats research memory as a data structure, not a longer transcript. one coordinator holds the map; short-lived executors test one branch each in isolated worktrees. every failed experiment stays attached to the hypothesis that produced it.

It is truly every researcher's dream to have an intern so smart.

I do believe the held-out merge gate can leak back to the HTR after, say 20+ merges. Another major drawback was that the HTR, given how trees work, was unable to propose drastically different solutions when things aren't working.

Brute force intern. Needs fast feedback.

**fav equation**

> n = ⟨h_n, ι_n, μ_n⟩
>
> one node = a hypothesis, what the experiment taught us, and the artifact/evidence record. that is the whole research memory in one line.

## [Verbalizable Representations Form a Global Workspace in Language Models](https://transformer-circuits.pub/2026/workspace/index.html)

_read with 90/30 paper club_

The discussion on this went deep into philosophy and what does consciousness mean. J-lens only works with "verbalizable directions". Unsure of how useful it truly is for safety - the Meta engineer in the room agreed. Nevertheless, great read into interpretability.

**fav equation**

> lens(h_ℓ) = softmax(W_U norm(J_ℓ h_ℓ))
>
> take an internal state, pass it through its average downstream effect, then map it back to vocabulary. rough translation: what could this activation make the model say across contexts?`;

export const FALLBACK_PUBLIC_NOTES: Note[] = [
  {
    id: "free-investor-list-fallback",
    slug: "free-investor-list",
    title: "Free Investor List",
    content: [
      "# Free Investor List",
      "",
      "I made a list of 3,800+ investor email IDs with a Deep Agents project in November 2026. The search focused on early-stage AI investors, including recent AI cap tables.",
      "",
      "I've added [500 new addresses on December 15th](https://docs.google.com/spreadsheets/d/104Tc39kpNb9mSqReCyo0nYTxludNB6BKjC_pJLWoE9M/edit#gid=2049825263).",
      "",
      "I've added [555 new addresses on December 16th](https://docs.google.com/spreadsheets/d/104Tc39kpNb9mSqReCyo0nYTxludNB6BKjC_pJLWoE9M/edit#gid=1351839653).",
      "",
      "Cold investor outreach has a vv low conversion rate, but MOST founders outside San Francisco need a wide top of funnel. I wish I could pick the most “thesis-aligned VCs” for you, but in today’s frothy market I’d rather not pre-select. Everyone *can* invest in everything. Shoot your shot! Worst case, no reply.",
      "",
      "“Comment LIST…”",
      "",
      "Nope, never. [The list is right here](https://docs.google.com/spreadsheets/d/104Tc39kpNb9mSqReCyo0nYTxludNB6BKjC_pJLWoE9M/edit?usp=sharing). Also, it’s free.",
      "",
      "Share this in your founder circles. And if you’re a founder, obsess over every word in your cold email. My DMs are open for a quick review. I can put on my old VC hat.",
      "",
      "For agents: [CSV](https://docs.google.com/spreadsheets/d/104Tc39kpNb9mSqReCyo0nYTxludNB6BKjC_pJLWoE9M/export?format=csv&gid=0) · [dataset details](/investor-list/dataset.json) · [plain-text guide](/investor-list/llms.txt)",
    ].join("\n"),
    emoji: "📬",
    public: true,
    created_at: new Date().toISOString(),
    session_id: null,
    category: "navigation",
  },
  {
    id: "interview-room-fallback",
    slug: "interview-room",
    title: "interview room",
    content: [
      "# interview room",
      "",
      "practice interviews with timed questions, webcam recording, and live transcription.",
      "",
      "- custom questions + flexible prep/answer timing",
      "- optional AI transcript feedback",
      "- all recordings stay on your device",
      "",
      "[Open Interview Room](https://www.ishitasrivastava.xyz/InterviewRoom)",
      "",
    ].join("\n"),
    emoji: "🎤",
    public: true,
    created_at: new Date().toISOString(),
    session_id: null,
    category: "navigation",
  },
  {
    id: "about-me-fallback",
    slug: "about-me",
    title: "about me",
    content: ABOUT_ME_CONTENT,
    emoji: "👋",
    public: true,
    created_at: new Date().toISOString(),
    session_id: null,
    category: "about",
  },
  {
    id: "my-journey-fallback",
    slug: "my-journey",
    title: "my journey",
    content: MY_JOURNEY_CONTENT,
    emoji: "🗺️",
    public: true,
    created_at: new Date().toISOString(),
    session_id: null,
    category: "about",
  },
  {
    id: "quick-links-fallback",
    slug: "quick-links",
    title: "quick links",
    content: [
      "# quick links",
      "",
      "selected work and references that are a good starting point if you're trying to understand what i’ve been building and thinking about lately.",
      "",
      "- **MindReader - EQ in AI** · [Open MindReader](https://mindreaderai.vercel.app/)",
      "- **GTA DataCity: San Francisco - playable SF coworking atlas** · [Open DataCity](https://datacity-pi.vercel.app/) · [Build note](https://ishita7077.substack.com/p/gta-datacity-san-francisco)",
      "- **Interview Room - timed video practice** · [Open Interview Room](https://www.ishitasrivastava.xyz/InterviewRoom)",
      "- **Free Investor List** · [3,800+ early-stage AI investor email routes](/notes/free-investor-list)",
      "- **Avail – $27M seed (Founders Fund)** · [Reuters](https://www.reuters.com/technology/peter-thiels-founders-fund-backs-27-mln-funding-avail-2024-02-26/)",
      "- **Avail – $43M Series A** · [The Block](https://www.theblock.co/post/298374/peter-thiel-founders-fund-series-a-avail)",
      "- **Hub71 crypto accelerator** · [Program overview](https://www.hub71.com/program/hub71-plus-digital-assets)",
      "- **Filecoin virtual machine report** · [X thread](https://x.com/FilecoinTLDR/status/1689270961218973696)",
      "- **MetaSky fundraise** · [Sequoia India & Woodstock announcement](https://timesofindia.indiatimes.com/web3-community-platform-metasky-brings-in-usd-1-8-million-led-by-sequoia-capital-india-woodstock-fund/articleshow/90398554.cms)",
      "",
      substackLine,
      "",
    ].join("\n"),
    emoji: "📎",
    public: true,
    created_at: new Date().toISOString(),
    session_id: null,
    category: "navigation",
  },
  {
    id: "principles-fallback",
    slug: "principles",
    title: "principles",
    content: [
      "# principles",
      "",
      "this is the system i use to make decisions and ship work.",
      "",
      "1) find the real constraint",
      "   - not the hand-wavy blocker",
      "   - the thing that most limits progress",
      "",
      "2) make uncertainty explicit",
      "   - list assumptions",
      "   - list disconfirming evidence",
      "   - update as data arrives",
      "",
      "3) break ambiguity into decision trees",
      "   - clear paths, clear thresholds",
      "   - not opinions, but structured forks",
      "",
      "4) optimize for clarity, then for velocity",
      "   - clarity first reduces waste",
      "   - velocity next drives impact",
      "",
      "5) ship systems not one-offs",
      "   - reusable patterns > one-time wins",
      "",
      "6) hold leverage, not ego",
      "   - ask: “what is the smallest action that changes the outcome?”",
      "",
    ].join("\n"),
    emoji: "📖",
    public: true,
    created_at: new Date().toISOString(),
    session_id: null,
    category: "principles",
  },
  {
    id: "bookmarks-fallback",
    slug: "bookmarks",
    title: "bookmarks",
    content: [
      "# bookmarks",
      "",
      "these are tools, frameworks, and foundational references i return to.",
      "",
      "- negotiation framework",
      "- launch execution checklist",
      "- investor relations playbook",
      "- token design incentive map",
      "- AI research-to-decision loop templates",
      "",
    ].join("\n"),
    emoji: "📚",
    public: true,
    created_at: new Date().toISOString(),
    session_id: null,
    category: "references",
  },
  {
    id: "on-repeat-fallback",
    slug: "on-repeat",
    title: "on repeat",
    content: [
      "# on repeat",
      "",
      "songs that i listen to when i’m thinking deeply or grinding work cycles.",
      "",
      "- (add tracks you like)",
      "- (add tracks you like)",
      "- (add tracks you like)",
      "",
      "keep it personal. this note stays blank until you decide what belongs here.",
      "",
    ].join("\n"),
    emoji: "🔁",
    public: true,
    created_at: new Date().toISOString(),
    session_id: null,
    category: "music",
  },
  {
    id: "reading-list-fallback",
    slug: "reading-list",
    title: "reading list",
    content: [
      "# reading list",
      "",
      "a running log of books that change how i think about building, leadership, and systems.",
      "",
      "## currently reading",
      "",
      "- ⏳ (add what i’m reading right now)",
      "",
      "## core reads",
      "",
      "- ✅ [The Hard Thing About Hard Things](https://www.goodreads.com/book/show/18176747-the-hard-thing-about-hard-things) — Ben Horowitz",
      "  - she’s the ceo. i’ve fan-mailed ben horowitz about this book and gifted copies to founders i work with.",
      "",
      "- ✅ [Range](https://www.goodreads.com/book/show/41795733-range) — David Epstein",
      "  - 15/10 well‑researched book on how generalists rule the world.",
      "",
      "- ✅ [Hooked](https://www.goodreads.com/book/show/22668729-hooked) — Nir Eyal",
      "  - this book got me out of a reading slump. it’s a very hooky book about why certain products pull people back again and again.",
      "",
      "- ✅ [Shoe Dog](https://www.goodreads.com/book/show/27220736-shoe-dog) — Phil Knight",
      "  - i read this while traveling in japan. also the reason i now have a mild irrational hatred for onitsuka tigers (shakes fist at kitami).",
      "",
      "- ✅ [The Long Way to a Small, Angry Planet](https://www.goodreads.com/book/show/22733729-the-long-way-to-a-small-angry-planet) — Becky Chambers",
      "  - cozy sci‑fi about life on a small spaceship drifting through the galaxy. not epic space battles—just people, relationships, and quiet moments in a very big universe.",
      "",
    ].join("\n"),
    emoji: "📘",
    public: true,
    created_at: new Date().toISOString(),
    session_id: null,
    category: "reading",
  },
  {
    id: "fav-papers-fallback",
    slug: "fav-papers",
    title: "fav papers",
    content: FAV_PAPERS_CONTENT,
    emoji: "📄",
    public: true,
    created_at: new Date().toISOString(),
    session_id: null,
    category: "reading",
  },
  {
    id: "favorite-blogs-fallback",
    slug: "favorite-blogs",
    title: "favorite blogs",
    content: [
      "# favorite blogs",
      "",
      "blogs that influence how i think about systems, markets, and strategy.",
      "",
      "- (add blogs you check regularly)",
      "- (add newsletters you follow)",
      "- (add authors you read often)",
      "",
    ].join("\n"),
    emoji: "📰",
    public: true,
    created_at: new Date().toISOString(),
    session_id: null,
    category: "reading",
  },
];
