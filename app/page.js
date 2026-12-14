const stats = [
  { value: "1,505.24", label: "fewer daily passenger car crossings per facility" },
  { value: "-2,159.80 to -850.68", label: "95% confidence interval" },
  { value: "p < 0.001", label: "statistical significance" },
  { value: "2,193", label: "facility-days of MTA crossing data" },
];

const work = [
  {
    org: "Bain Capital, LP",
    place: "Boston, MA",
    role: "Investor Relations/Broker Dealer Compliance Co-op",
    date: "Jan – June 2026",
    points: [
      "Provided international marketing guidance to the Investor Relations team across multiple jurisdictions, ensuring adherence to regulatory requirements and strengthening compliance for fund launches and investor communications.",
      "Conducted daily screening using Moody’s for individuals and entities associated with limited partners, assessing the relevance and severity of flagged findings to determine compliance risks, and escalating cases requiring further review.",
      "Managed PE fund transfer subscription processes with outside counsel, reviewing documentation and KYC information, following up on missing, outdated, or expired materials, and ensuring individuals/entities were added to monitoring.",
      "Built a ChatGPT tool to review and assess the Investor Relations team’s key interactions against country-specific marketing guidelines and internal compliance frameworks, enabling earlier identification of compliance risks.",
    ],
  },
  {
    org: "Warburg Pincus LLC",
    place: "New York, NY",
    role: "Paralegal Co-op",
    date: "Jan – Aug 2025",
    points: [
      "Managed signature packets for fund formation and related legal documents across fund entities, reviewing for accuracy and completeness, coordinating signatures with relevant parties, and tracking execution to ensure timely completion.",
      "Prepared KYC, destruction letters, authorized signatory lists for private equity transactions, verifying entity information and ownership percentages and coordinating execution and signatures to support counterparty due diligence.",
      "Implemented AI workflows, automating tasks (shareholder agreements, consulting agreements, private placement memorandums), increasing efficiency by 3x, informing attorneys of gaps and negotiation leverage points.",
      "Collaborated with legal, operations, and deal teams to execute requests from a shared inbox, while contributing to long-term process improvement initiatives focused on scaling efficiency and reducing turnaround times.",
    ],
  },
];

const leadership = [
  {
    org: "Asian American Heritage Collective",
    role: "Treasurer",
    date: "Sep 2025 – Present",
    points: [
      "Manage a $45k budget, while securing partnerships and sponsorships with community groups and local businesses, including vendor negotiations, contract oversight, and strategic financial planning to support high-impact programming.",
      "Oversee the club’s budget, maintain accurate financial records, track expenditures, and coordinate reimbursements to ensure responsible use of club funds in accordance to Center for Student Involvement and Student Government Policies.",
    ],
  },
  {
    org: "Student Government Association",
    role: "Student Organisation Governance Board, Compliance Board",
    date: "Sep 2023 – Present",
    points: [
      "Revise and enhance the university’s Student Organisation Policy Manual while conducting comprehensive reviews of 300+ club constitutions, ensuring each student organization meets Northeastern University’s compliance standards.",
      "Organise and facilitate recurring office hours and constitution-development workshops for student club leadership, providing individualized guidance to strengthen organizational frameworks and improve policy alignment.",
    ],
  },
  {
    org: "International Relations Council",
    role: "Northeastern Model Arab League Chair, Assistant Vice President of Events",
    date: "Sep 2023 – Present",
    points: [
      "Chair committee sessions by facilitating structured debate; managing parliamentary procedure, speaker lists, amendments, and resolutions; and ensuring that discussions remain inclusive and aligned with conference objectives.",
      "Plan and execute community-building events by managing budgets, coordinating logistics, and collaborating closely with the executive board to deliver inclusive, mission-driven programming that strengthens member engagement.",
    ],
  },
];

function Entry({ org, place, role, date, points }) {
  return (
    <article className="entry">
      <div className="entry-head">
        <h3>
          {org}
          {place ? <span className="muted"> · {place}</span> : null}
        </h3>
        <span className="date">{date}</span>
      </div>
      <p className="role">{role}</p>
      <ul>
        {points.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
    </article>
  );
}

export default function Home() {
  return (
    <main>
      <header className="hero">
        <h1>Hailey Wang</h1>
        <p className="tagline">
          Political Science and Economics at Northeastern University.
        </p>
        <nav className="links" aria-label="Contact">
          <a href="mailto:23haileywang@gmail.com">23haileywang@gmail.com</a>
          <a href="https://github.com/05haileywang">GitHub</a>
        </nav>
      </header>

      <section aria-labelledby="finding">
        <h2 id="finding">Featured project</h2>
        <h3 className="project-title">
          Did Congestion Pricing Reduce Car Traffic into Manhattan?
        </h3>
        <p className="lead">
          Using a difference-in-differences regression on 2,193 facility-days of
          MTA crossing data, I found that after congestion pricing began on
          January 5, 2025, the two tunnels into the Congestion Relief Zone saw
          1,505.24 fewer daily passenger car crossings per facility relative to
          the Henry Hudson Bridge (95% CI: -2,159.80 to -850.68; p &lt; 0.001).
        </p>
        <dl className="stats">
          {stats.map((s) => (
            <div key={s.label}>
              <dt>{s.value}</dt>
              <dd>{s.label}</dd>
            </div>
          ))}
        </dl>
        <p className="caveat">
          This is an association, not a proven causal effect.
        </p>
        <a
          className="button"
          href="https://github.com/05haileywang/midterm-project-econometric-foundation-second-submission"
        >
          View the project on GitHub →
        </a>
      </section>

      <section aria-labelledby="education">
        <h2 id="education">Education</h2>
        <article className="entry">
          <div className="entry-head">
            <h3>
              Northeastern University<span className="muted"> · Boston, MA</span>
            </h3>
            <span className="date">May 2027</span>
          </div>
          <p className="role">
            Candidate for B.S. in Political Science and Economics Combined with a
            Minor in Environmental Studies
          </p>
          <ul>
            <li>
              Awards: Dean’s List (2023-25), 6x Outstanding Delegation,
              Huntington 100, 3rd at Fiscal Challenge
            </li>
            <li>
              Activities: NU Political Review (Staff Writer), Phi Alpha Delta,
              Global Research Consulting (Insights Researcher), UNAGB
            </li>
          </ul>
        </article>
      </section>

      <section aria-labelledby="work">
        <h2 id="work">Work experience</h2>
        {work.map((w) => (
          <Entry key={w.org} {...w} />
        ))}
      </section>

      <section aria-labelledby="leadership">
        <h2 id="leadership">Leadership</h2>
        {leadership.map((l) => (
          <Entry key={l.org} {...l} org={l.org} />
        ))}
      </section>

      <section aria-labelledby="skills">
        <h2 id="skills">Skills &amp; interests</h2>
        <dl className="facts">
          <dt>Skills</dt>
          <dd>
            Power Suite (Power Apps, Power BI, Power Automate), Artificial
            Intelligence Prompt Engineering, VBA, Python, Excel
          </dd>
          <dt>Languages</dt>
          <dd>
            English (fluent), Mandarin Chinese (fluent), Shanghainese (fluent),
            Spanish (intermediate)
          </dd>
          <dt>Interests</dt>
          <dd>Cooking, Karate, Scrabble, Crossword Puzzles, and Candy Crush</dd>
        </dl>
      </section>

      <footer>
        <a href="mailto:23haileywang@gmail.com">23haileywang@gmail.com</a>
        <span aria-hidden="true"> · </span>
        <a href="https://github.com/05haileywang">GitHub</a>
      </footer>
    </main>
  );
}
