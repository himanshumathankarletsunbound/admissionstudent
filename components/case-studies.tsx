'use client'

import { useState } from 'react'
import {
  Briefcase,
  ChevronDown,
  Eye,
  Heart,
  HelpCircle,
  Landmark,
  Layers,
  MessageCircle,
  Search,
  Trophy,
  User,
  Users,
} from 'lucide-react'

const navSections = [
  { id: 'cs-page-1', label: '01 Overview' },
  { id: 'cs-page-2', label: '02 Our Strategy' },
  { id: 'cs-page-3', label: '03 The Solution' },
  { id: 'cs-page-4', label: '04 Summers' },
  { id: 'cs-page-5', label: '05 Beyond Classroom' },
  { id: 'cs-page-6', label: '06 Transformation' },
  { id: 'cs-page-7', label: '07 The Result' },
  { id: 'cs-page-8', label: '08 In Conversation' },
]

const strategySteps = [
  {
    num: '01',
    title: 'Find the funding',
    body: 'Identify universities where he had a strong possibility of securing substantial scholarships and financial aid.',
  },
  {
    num: '02',
    title: 'Balance the list',
    body: 'Combine ambitious and target universities.',
  },
  {
    num: '03',
    title: 'Protect the aspiration',
    body: 'Make sure financial considerations did not compromise his wish to attend a prestigious institution.',
  },
]

const ibSubjects = [
  { level: 'HL', name: 'Business Management' },
  { level: 'HL', name: 'Economics' },
  { level: 'HL', name: 'Maths: Applications' },
  { level: 'SL', name: 'Environmental Systems' },
  { level: 'SL', name: 'English Lang. and Lit.' },
  { level: 'AB', name: 'Spanish' },
]

const summerTimeline = [
  {
    year: '2024',
    period: 'Jun–Jul',
    icon: Briefcase,
    title: 'Business internship, Success Gyan',
    body: 'Marketing plans and ad campaigns, 10+ customer requests a day, crew work on two large live programmes.',
    featured: false,
  },
  {
    year: '2025',
    period: 'July',
    icon: Landmark,
    title: 'Real Estate and Property Management, UT Austin',
    body: 'Commercial real estate, multifamily development and emerging markets.',
    featured: false,
  },
  {
    year: '2025',
    period: 'July',
    icon: Heart,
    title: 'Psychology and Mental Well-being, UT Austin',
    body: 'Adolescent psychology, mental-health conditions and behavioural science.',
    featured: false,
  },
  {
    year: '2025',
    period: 'Summer',
    icon: MessageCircle,
    title: 'Spanish Language Immersion, Salamanca',
    body: 'B-level conversation classes and a host family; led his school’s cohort.',
    featured: false,
  },
  {
    year: '2026',
    period: 'Jun–Jul',
    icon: Search,
    title: 'Research intern, Dalai Lama Center at MIT',
    body: 'Interviewed 100+ students on digital attention; produced a report, toolkit, deck and website.',
    featured: true,
  },
  {
    year: '2026–27',
    period: '4 days',
    icon: Users,
    title: 'Being Centred Leaders, residential',
    body: 'Listening, communication, integrity, humility and authenticity.',
    featured: false,
  },
]

const extracurriculars = [
  {
    category: 'Research',
    title: 'Research intern, Dalai Lama Center at MIT',
    body: 'Studied digital attention, interviewed 100+ students and built a public toolkit.',
  },
  {
    category: 'Publishing',
    title: 'Co-author with Prof. Daniel W. Hooker, Cornell',
    body: 'Food-labelling article published on Republic World.',
  },
  {
    category: 'Enterprise',
    title: 'Founder, Noodle to Science food stall',
    body: 'Served 276 orders and ran pricing, delivery and inventory.',
  },
  {
    category: 'Media',
    title: 'Founder, Lesportify',
    body: 'Grew an Instagram sports community to 11,000 followers in four months.',
  },
  {
    category: 'Leadership',
    title: 'House Captain, Cavaliers',
    body: 'Led 200+ students across events, sport and discipline.',
  },
  {
    category: 'Service',
    title: 'Volunteer, Maths Through Origami',
    body: 'Ran 12 workshops for 60+ underserved children.',
  },
]

const transformationRows = [
  {
    element: 'Profile and story',
    before: 'Separate interests sitting side by side.',
    after: (
      <>
        One thread, <strong>observe, question, build,</strong> running through research and ventures.
      </>
    ),
  },
  {
    element: 'Activities',
    before: 'Described mainly by titles and roles.',
    after: (
      <>
        Described by <strong>actions and results:</strong> orders, followers, interviews.
      </>
    ),
  },
  {
    element: 'Essays',
    before: 'Many experiences, any of which could lead.',
    after: (
      <>
        One personal habit, shown through <strong>real moments.</strong>
      </>
    ),
  },
  {
    element: 'Academics',
    before: 'Subjects and initiative shown separately.',
    after: (
      <>
        <strong>Subject choices and initiative</strong> seen together.
      </>
    ),
  },
  {
    element: 'University list',
    before: 'An open question about how high to aim.',
    after: (
      <>
        A <strong>balanced list</strong> of ambitious and target universities.
      </>
    ),
  },
]

const tier1Offers = [
  'Case Western Reserve University',
  'University of Miami',
  'University of Minnesota Twin Cities',
]

const tier2Offers = [
  'University of Cincinnati',
  'University of Mississippi',
  'University of Oklahoma',
  'Auburn University',
  'University of Dayton',
  'Saint Louis University',
  'DePauw University',
  'Michigan State University',
  'University of Houston',
]

const interviewQuestions = [
  'Could you tell us a little about yourself and how your interest in business, entrepreneurship and innovation developed?',
  'How would you describe your experience with the IB Diploma? Were there any subjects or academic experiences that particularly influenced your interests?',
  'You have explored several areas, from entrepreneurship and sports media to research. How did you identify the common thread connecting these experiences?',
  'How did your journey with Lets Unbound begin, and what were the key aspects of your university application strategy?',
  'What role did Lets Unbound play in helping you strengthen your extracurricular profile and present your achievements effectively?',
  'How did you approach your university applications, particularly the essays, admission tests and overall application requirements?',
  'What was the most challenging part of your university application journey, and how did you navigate it?',
  'Looking back at your application journey, which achievement or experience are you most proud of, and why?',
  'How do you see your interests in business and entrepreneurship evolving over the next five years? What would you like to accomplish?',
  'What would you tell students who feel uncertain about their academic scores or are struggling to identify what makes their profile stand out?',
]

function PageHeader({ label }: { label: string }) {
  return (
    <div className="cs-page-head">
      <div className="cs-brand-pill">
        <img src="/lets-unbound-logo.webp" alt="Lets Unbound" />
      </div>
      <span className="cs-page-tag">{label}</span>
    </div>
  )
}

function PageFooter({ page }: { page: number }) {
  return (
    <div className="cs-page-foot">
      <span>Lets Unbound • Sample case study • Some details are illustrative and to be confirmed</span>
      <span>{page} / 8</span>
    </div>
  )
}

export function CaseStudiesSection() {
  const [activeJump, setActiveJump] = useState('cs-page-1')

  function jumpTo(id: string) {
    setActiveJump(id)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="cs-wrapper">
      <div className="cs-toolbar">
        <div className="cs-toolbar-meta">
          <span className="cs-toolbar-badge">CASE STUDY · FALL 2027</span>
          <strong>Shivane K. — From Curious Student to Young Entrepreneur</strong>
        </div>
        <nav className="cs-jump-nav" aria-label="Case study sections">
          {navSections.map((item) => (
            <button
              key={item.id}
              type="button"
              className={activeJump === item.id ? 'active' : ''}
              onClick={() => jumpTo(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="cs-pages">
        {/* PAGE 1 / 8 */}
        <article className="cs-page" id="cs-page-1">
          <PageHeader label="STUDENT SUCCESS STORY | FALL 2027" />

          <div className="cs-hero-banner">
            <span className="cs-ring-decor" aria-hidden="true" />
            <p className="cs-hero-eyebrow">STUDENT SUCCESS STORY</p>
            <h2>From Curious Student to Young Entrepreneur</h2>
            <p className="cs-hero-sub">
              How an IB student in Chennai connected research, ventures and leadership into one application.
            </p>
          </div>

          <div className="cs-p1-grid">
            <div className="cs-p1-left">
              <p className="cs-eyebrow">The starting point</p>
              <h3>Many interests in search of one story</h3>
              <p className="cs-body">
                Shivane had run a food stall, built a sports page, pitched a business idea and taken on research.
                Behind them was a student eager to learn by doing.
              </p>

              <div className="cs-ask-card cs-ask-navy">
                <h4>The parents’ ask</h4>
                <p>A debt-free degree for their son, without a significant financial burden on the family.</p>
              </div>

              <div className="cs-ask-card cs-ask-cream">
                <h4>Shivane’s ask</h4>
                <p>A prestigious, well-recognised university that matched his academic profile and ambitions.</p>
              </div>
            </div>

            <aside className="cs-profile-card">
              <div className="cs-profile-head">
                <div className="cs-profile-avatar">
                  <User size={34} />
                </div>
                <div>
                  <strong>Shivane K.</strong>
                  <span>Class of 2027</span>
                </div>
              </div>

              <dl className="cs-profile-meta">
                <div>
                  <dt>Accepted to</dt>
                  <dd>12 US universities, including Case Western Reserve, Miami and Minnesota</dd>
                </div>
                <div>
                  <dt>Target field</dt>
                  <dd>Business, entrepreneurship and economics</dd>
                </div>
                <div>
                  <dt>Academics</dt>
                  <dd>
                    <ul>
                      <li>IB Diploma</li>
                      <li>Higher Level Business Management, Economics, Mathematics</li>
                    </ul>
                  </dd>
                </div>
                <div>
                  <dt>Activities</dt>
                  <dd>
                    <ul>
                      <li>Research</li>
                      <li>Entrepreneurship</li>
                      <li>Sports media</li>
                      <li>Student leadership</li>
                    </ul>
                  </dd>
                </div>
                <div>
                  <dt>Location</dt>
                  <dd>India</dd>
                </div>
                <div>
                  <dt>Future plans</dt>
                  <dd>Business owner</dd>
                </div>
              </dl>
            </aside>
          </div>

          <PageFooter page={1} />
        </article>

        {/* PAGE 2 / 8 */}
        <article className="cs-page" id="cs-page-2">
          <PageHeader label="OUR STRATEGY" />

          <p className="cs-eyebrow">Lets Unbound’s strategy</p>
          <h3>Two asks, one balanced plan</h3>
          <p className="cs-body cs-body-wide">
            Our counselling team built the application list so that money and ambition were planned together.
          </p>

          <div className="cs-strategy-list">
            {strategySteps.map((step) => (
              <div className="cs-strategy-row" key={step.num}>
                <div className="cs-strategy-num">{step.num}</div>
                <div className="cs-strategy-copy">
                  <h4>{step.title}</h4>
                  <p>{step.body}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="cs-eyebrow cs-outcome-eyebrow">Outcome</p>
          <div className="cs-outcome-gold">
            <span>An ambitious university on his list</span>
            <strong>Admitted to Case Western Reserve University</strong>
            <p>His aspiration and the family’s financial priorities were pursued through one strategy.</p>
          </div>

          <div className="cs-callout-navy">
            <span className="cs-ring-decor" aria-hidden="true" />
            <p>
              Lets Unbound helped Shivane pursue a prestigious university education while keeping his family’s goal of
              graduating debt-free at the centre of the admissions strategy.
            </p>
          </div>

          <PageFooter page={2} />
        </article>

        {/* PAGE 3 / 8 */}
        <article className="cs-page" id="cs-page-3">
          <PageHeader label="THE SOLUTION" />

          <div className="cs-p3-top">
            <div>
              <p className="cs-eyebrow">The solution</p>
              <h3>Building the “Observe, Question, Build” story</h3>
              <p className="cs-body">
                The answer was not another activity. It was a habit that already ran through his work.
              </p>
            </div>
            <div className="cs-p3-quote">
              He looks closely, asks why, then <span>makes something.</span>
            </div>
          </div>

          <div className="cs-divider" />

          <div className="cs-weaving">
            <p className="cs-eyebrow">How Lets Unbound helped</p>
            <h3 className="cs-center-h3">Weaving the story together</h3>

            <div className="cs-flow-grid">
              <div className="cs-flow-step">
                <div className="cs-flow-icon">
                  <Eye size={22} />
                </div>
                <h4>Observe</h4>
                <p>Watched what customers asked for during his internship.</p>
              </div>
              <div className="cs-flow-step">
                <div className="cs-flow-icon">
                  <HelpCircle size={22} />
                </div>
                <h4>Question</h4>
                <p>Asked whether food labels can be trusted.</p>
              </div>
              <div className="cs-flow-step">
                <div className="cs-flow-icon">
                  <Layers size={22} />
                </div>
                <h4>Build</h4>
                <p>Made a wellbeing website, a sports community and a food stall.</p>
              </div>
            </div>
          </div>

          <div className="cs-divider" />

          <div className="cs-p3-bottom">
            <div>
              <p className="cs-eyebrow">Academics at a glance</p>
              <h3>An IB course built around business</h3>
              <p className="cs-body">
                His subjects and his work beyond class showed how ready he is to study business.
              </p>
            </div>

            <div>
              <p className="cs-ib-heading">IB subjects</p>
              <div className="cs-ib-grid">
                {ibSubjects.map((sub) => (
                  <div className="cs-ib-card" key={`${sub.level}-${sub.name}`}>
                    <strong>{sub.level}</strong>
                    <span>{sub.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <PageFooter page={3} />
        </article>

        {/* PAGE 4 / 8 */}
        <article className="cs-page" id="cs-page-4">
          <PageHeader label="LEARNING BEYOND SCHOOL" />

          <p className="cs-eyebrow">Learning beyond school</p>
          <h3>Summers that tested his interests</h3>

          <div className="cs-timeline">
            {summerTimeline.map((item) => {
              const Icon = item.icon
              return (
                <div className={`cs-tl-row ${item.featured ? 'featured' : ''}`} key={`${item.year}-${item.title}`}>
                  <div className="cs-tl-date">
                    <strong>{item.year}</strong>
                    <span>{item.period}</span>
                  </div>
                  <div className="cs-tl-node">
                    <Icon size={20} />
                  </div>
                  <div className="cs-tl-card">
                    <h4>{item.title}</h4>
                    <p>{item.body}</p>
                  </div>
                </div>
              )
            })}
          </div>

          <PageFooter page={4} />
        </article>

        {/* PAGE 5 / 8 */}
        <article className="cs-page" id="cs-page-5">
          <PageHeader label="BEYOND THE CLASSROOM" />

          <div className="cs-p5-split">
            <div>
              <p className="cs-eyebrow">Extracurriculars amplified</p>
              <h3>Ideas he tried in the real world</h3>
            </div>

            <div className="cs-ec-list">
              {extracurriculars.map((item) => (
                <div className="cs-ec-row" key={item.category}>
                  <span className="cs-ec-cat">{item.category}</span>
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="cs-p5-split cs-p5-highlights">
            <div>
              <p className="cs-eyebrow">Top highlights</p>
              <h3>Moments that stand out</h3>
            </div>

            <div className="cs-highlight-stack">
              <div className="cs-highlight-card navy">
                <Trophy size={22} />
                <div>
                  <span>IIT Madras, Young CEO Program</span>
                  <strong>Winner, Best Business Idea</strong>
                </div>
              </div>
              <div className="cs-highlight-card gold">
                <Trophy size={22} />
                <div>
                  <span>With a Cornell professor</span>
                  <strong>Published research article</strong>
                </div>
              </div>
              <div className="cs-highlight-card royal">
                <Trophy size={22} />
                <div>
                  <span>Lesportify sports community</span>
                  <strong>11,000 followers in four months</strong>
                </div>
              </div>
            </div>
          </div>

          <PageFooter page={5} />
        </article>

        {/* PAGE 6 / 8 */}
        <article className="cs-page" id="cs-page-6">
          <PageHeader label="PROFILE TRANSFORMATION" />

          <p className="cs-eyebrow">Profile transformation</p>
          <h3>How the application came together</h3>
          <p className="cs-body cs-body-wide">
            The experiences stayed the same. What changed was how clearly they spoke to one another.
          </p>

          <div className="cs-transform-wrap">
            <table className="cs-transform-table">
              <thead>
                <tr>
                  <th>Element</th>
                  <th>Before</th>
                  <th className="after-head">After</th>
                </tr>
              </thead>
              <tbody>
                {transformationRows.map((row) => (
                  <tr key={row.element}>
                    <td className="elem-col">{row.element}</td>
                    <td>{row.before}</td>
                    <td className="after-col">{row.after}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <PageFooter page={6} />
        </article>

        {/* PAGE 7 / 8 */}
        <article className="cs-page" id="cs-page-7">
          <PageHeader label="THE RESULT" />

          <div className="cs-result-banner">
            <span className="cs-ring-decor" aria-hidden="true" />
            <div className="cs-result-num">12</div>
            <div>
              <h3>Twelve university offers</h3>
              <p>
                Including Case Western Reserve University, an ambitious choice. Several came with scholarships, an
                encouraging step towards avoiding debt. The family is now weighing its options.
              </p>
            </div>
          </div>

          <div className="cs-tiers-head">
            <h3>Twelve offers across two tiers</h3>
            <p>Tiers are a Lets Unbound working view, not an official ranking.</p>
          </div>

          <div className="cs-tier-box tier1">
            <span>TIER 1</span>
            <div className="cs-tier-grid">
              {tier1Offers.map((uni) => (
                <div className="cs-tier-pill" key={uni}>
                  {uni}
                </div>
              ))}
            </div>
          </div>

          <div className="cs-tier-box tier2">
            <span>TIER 2</span>
            <div className="cs-tier-grid">
              {tier2Offers.map((uni) => (
                <div className="cs-tier-pill" key={uni}>
                  {uni}
                </div>
              ))}
            </div>
          </div>

          <h3 className="cs-showed-title">What the application showed</h3>
          <div className="cs-showed-grid">
            <div className="cs-showed-card">
              <span>01</span>
              <h4>Curiosity</h4>
              <p>He starts with a question and follows it into research.</p>
            </div>
            <div className="cs-showed-card">
              <span>02</span>
              <h4>Initiative</h4>
              <p>He turns ideas into a stall, a community and a website.</p>
            </div>
            <div className="cs-showed-card">
              <span>03</span>
              <h4>Direction</h4>
              <p>Business and consumer behaviour link his work to his future plans.</p>
            </div>
          </div>

          <PageFooter page={7} />
        </article>

        {/* PAGE 8 / 8 */}
        <article className="cs-page" id="cs-page-8">
          <PageHeader label="IN CONVERSATION" />

          <p className="cs-eyebrow">Behind the scenes</p>
          <h3>In conversation with Shivane</h3>

          <section className="cs-qa-list" aria-label="In conversation with Shivane">
            {interviewQuestions.map((question, idx) => (
              <details className="cs-qa-item" key={idx}>
                <summary>
                  <span className="cs-qa-num">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="cs-qa-q">{question}</span>
                  <ChevronDown size={18} className="cs-qa-chevron" aria-hidden="true" />
                </summary>
                <div className="cs-qa-a">
                  Interview response recorded in the full student feature. Reach out to Lets Unbound to read the
                  complete Q&amp;A transcript.
                </div>
              </details>
            ))}
          </section>

          <div className="cs-cta-banner">
            <span className="cs-ring-decor" aria-hidden="true" />
            <h3>Is your child next?</h3>
            <p>Talk to Lets Unbound about building your child’s story.</p>
          </div>

          <PageFooter page={8} />
        </article>
      </div>
    </div>
  )
}
