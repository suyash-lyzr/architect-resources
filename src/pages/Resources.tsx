import { useMemo, useState } from "react";
import {
  programmaticPages,
  tutorials,
  tutorialCategories,
  useCaseCategoryList,
  landingPages,
  landingCategoryList,
  type Tutorial,
} from "../data";

type Tab = "use-cases" | "tutorials" | "landing-pages";

// ───────── Icons (inline so we don't pull in a lib) ─────────
function Icon({
  d,
  size = 16,
  fill,
  strokeWidth = 2,
}: {
  d: React.ReactNode;
  size?: number;
  fill?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill ?? "none"}
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {d}
    </svg>
  );
}
const HomeIcon = () => (
  <Icon d={<><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></>} />
);
const StudioIcon = () => (
  <Icon d={<><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></>} />
);
const UsersIcon = () => (
  <Icon d={<><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></>} />
);
const SparkleIcon = () => (
  <Icon d={<><path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z" /></>} />
);
const StoreIcon = () => (
  <Icon d={<><path d="M3 9l1-5h16l1 5" /><path d="M5 9v11h14V9" /><path d="M9 22V12h6v10" /></>} />
);
const BarChartIcon = () => (
  <Icon d={<><line x1="12" y1="20" x2="12" y2="10" /><line x1="18" y1="20" x2="18" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></>} />
);
const CompassIcon = () => (
  <Icon d={<><circle cx="12" cy="12" r="10" /><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" /></>} />
);
const BookOpenIcon = () => (
  <Icon d={<><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></>} />
);
const DiscordIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.947 2.418-2.157 2.418z" />
  </svg>
);
const HelpIcon = () => (
  <Icon d={<><circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><line x1="12" y1="17" x2="12.01" y2="17" /></>} />
);
const SearchIcon = () => (
  <Icon size={15} d={<><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></>} />
);
const ArrowUpRightIcon = () => (
  <Icon d={<><line x1="7" y1="17" x2="17" y2="7" /><polyline points="7 7 17 7 17 17" /></>} />
);
const PlayIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <polygon points="6 4 20 12 6 20 6 4" />
  </svg>
);
const LightbulbIcon = ({ size = 16 }: { size?: number }) => (
  <Icon size={size} d={<><path d="M9 21h6" /><path d="M12 17v4" /><path d="M7 8a5 5 0 1 1 10 0c0 2.5-2 4-2.5 5.5h-5C9 12 7 10.5 7 8z" /></>} />
);
const PlayCircleIcon = ({ size = 16 }: { size?: number }) => (
  <Icon size={size} d={<><circle cx="12" cy="12" r="10" /><polygon points="10 8 16 12 10 16 10 8" /></>} />
);
const LayersIcon = ({ size = 14 }: { size?: number }) => (
  <Icon size={size} d={<><polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" /></>} />
);
const TrendingUpIcon = ({ size = 14 }: { size?: number }) => (
  <Icon size={size} d={<><polyline points="22 7 13.5 15.5 8.5 10.5 2 17" /><polyline points="16 7 22 7 22 13" /></>} />
);
const SendIcon = ({ size = 14 }: { size?: number }) => (
  <Icon size={size} d={<><line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></>} />
);
const DatabaseIcon = ({ size = 14 }: { size?: number }) => (
  <Icon size={size} d={<><ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M3 5v14a9 3 0 0 0 18 0V5" /><path d="M3 12a9 3 0 0 0 18 0" /></>} />
);
const RocketIcon = ({ size = 14 }: { size?: number }) => (
  <Icon size={size} d={<><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" /><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" /><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" /><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" /></>} />
);
const WrenchIcon = ({ size = 14 }: { size?: number }) => (
  <Icon size={size} d={<><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" /></>} />
);
const PlugIcon = ({ size = 14 }: { size?: number }) => (
  <Icon size={size} d={<><path d="M9 2v6" /><path d="M15 2v6" /><path d="M10 14h4" /><path d="M6 8h12v3a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5z" /><path d="M12 16v6" /></>} />
);
const ShareIcon = ({ size = 14 }: { size?: number }) => (
  <Icon size={size} d={<><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><line x1="8.59" y1="13.51" x2="15.42" y2="17.49" /><line x1="15.41" y1="6.51" x2="8.59" y2="10.49" /></>} />
);
const ZapIcon = ({ size = 14 }: { size?: number }) => (
  <Icon size={size} d={<><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></>} />
);

const GlobeIcon = ({ size = 16 }: { size?: number }) => (
  <Icon size={size} d={<><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></>} />
);
const ScaleIcon = ({ size = 14 }: { size?: number }) => (
  <Icon size={size} d={<><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" /><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" /><path d="M7 21h10" /><path d="M12 3v18" /><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" /></>} />
);
const TemplateIcon = ({ size = 14 }: { size?: number }) => (
  <Icon size={size} d={<><rect x="3" y="3" width="18" height="18" rx="2" ry="2" /><line x1="3" y1="9" x2="21" y2="9" /><line x1="9" y1="21" x2="9" y2="9" /></>} />
);
const TargetIcon = ({ size = 14 }: { size?: number }) => (
  <Icon size={size} d={<><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></>} />
);
const HashIcon = ({ size = 14 }: { size?: number }) => (
  <Icon size={size} d={<><line x1="4" y1="9" x2="20" y2="9" /><line x1="4" y1="15" x2="20" y2="15" /><line x1="10" y1="3" x2="8" y2="21" /><line x1="16" y1="3" x2="14" y2="21" /></>} />
);

const landingIcons: Record<string, React.FC<{ size?: number }>> = {
  All: LayersIcon,
  Comparison: ScaleIcon,
  Template: TemplateIcon,
  Audience: TargetIcon,
  Topic: HashIcon,
};

const useCaseIcons: Record<string, React.FC<{ size?: number }>> = {
  All: LayersIcon,
  Sales: TrendingUpIcon,
  Outreach: SendIcon,
  CRM: DatabaseIcon,
};
const tutorialIcons: Record<string, React.FC<{ size?: number }>> = {
  All: LayersIcon,
  "Getting Started": RocketIcon,
  Building: WrenchIcon,
  Integrations: PlugIcon,
  "Deploy & Share": ShareIcon,
  Optimization: ZapIcon,
};

const ucFilters = ["All", ...useCaseCategoryList];
const tutFilters = ["All", ...tutorialCategories];
const landingFilters = ["All", ...landingCategoryList];

const STUDIO_URL = "https://studio.lyzr.ai/";
const ARCHITECT_URL = "https://architect.new/";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <img src="/lyzr-full.webp" alt="Lyzr" />
      </div>

      <nav className="sidebar-nav">
        <a href={ARCHITECT_URL} className="sb-item">
          <img src="/lyzr.png" alt="" className="sb-mark" />
          Architect
        </a>
        <a href={STUDIO_URL} target="_blank" rel="noopener noreferrer" className="sb-item">
          <StudioIcon />
          Agent Studio
        </a>
        <a href={ARCHITECT_URL} className="sb-item">
          <HomeIcon />
          My Agents
        </a>
        <a href={ARCHITECT_URL} className="sb-item">
          <UsersIcon />
          Shared with Me
        </a>
        <a href={ARCHITECT_URL} className="sb-item">
          <SparkleIcon />
          Prompt Library
        </a>
        <a href={`${ARCHITECT_URL}agentlets`} className="sb-item">
          <StoreIcon />
          Agentlets
        </a>
        <a href={`${ARCHITECT_URL}usage`} className="sb-item">
          <BarChartIcon />
          Usage
        </a>
        <a href={ARCHITECT_URL} className="sb-item">
          <SparkleIcon />
          What should I build?
        </a>
        <a href="/" className="sb-item active">
          <CompassIcon />
          Resources
        </a>
        <a href="https://docs.architect.new/" target="_blank" rel="noopener noreferrer" className="sb-item">
          <BookOpenIcon />
          Docs
        </a>
        <a href="https://discord.gg/Y2hjUEyGBP" target="_blank" rel="noopener noreferrer" className="sb-item">
          <DiscordIcon />
          Join our Discord
        </a>
      </nav>

      <div className="sidebar-bottom">
        <a href="https://docs.architect.new/" target="_blank" rel="noopener noreferrer" className="sb-item">
          <HelpIcon />
          Help & Support
        </a>
      </div>
    </aside>
  );
}

function TutorialThumb({ slug, title }: { slug: string; title: string }) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);
  const showImage = loaded && !errored;
  return (
    <div className="tut-thumb">
      {!errored && (
        <img
          src={`/api/tella-thumb?slug=${encodeURIComponent(slug)}`}
          alt={title}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          onError={() => setErrored(true)}
          className={"tut-thumb-img" + (showImage ? " loaded" : "")}
        />
      )}
      <div className={"tut-thumb-shade" + (showImage ? " loaded" : "")} />
      <div className="tut-play">
        <PlayIcon />
      </div>
    </div>
  );
}

function CategoryTag({
  label,
  Icon,
}: {
  label: string;
  Icon: React.FC<{ size?: number }>;
}) {
  return (
    <span className="tag">
      <Icon size={12} />
      {label}
    </span>
  );
}

function Toolbar({
  query,
  onQuery,
  placeholder,
  filters,
  active,
  onFilter,
  icons,
}: {
  query: string;
  onQuery: (v: string) => void;
  placeholder: string;
  filters: string[];
  active: string;
  onFilter: (v: string) => void;
  icons: Record<string, React.FC<{ size?: number }>>;
}) {
  return (
    <div className="toolbar">
      <div className="search">
        <SearchIcon />
        <input
          type="text"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          placeholder={placeholder}
        />
      </div>
      <div className="pills">
        {filters.map((f) => {
          const I = icons[f] ?? LayersIcon;
          const isActive = active === f;
          return (
            <button
              key={f}
              onClick={() => onFilter(f)}
              className={"pill" + (isActive ? " active" : "")}
            >
              <I size={14} />
              {f}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function Resources() {
  const [tab, setTab] = useState<Tab>("use-cases");
  const [ucCategory, setUcCategory] = useState<string>("All");
  const [ucQuery, setUcQuery] = useState("");
  const [tutCategory, setTutCategory] = useState<string>("All");
  const [tutQuery, setTutQuery] = useState("");
  const [lpCategory, setLpCategory] = useState<string>("All");
  const [lpQuery, setLpQuery] = useState("");

  const filteredUseCases = useMemo(() => {
    const q = ucQuery.trim().toLowerCase();
    return programmaticPages.filter((p) => {
      const matchesQ =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      const matchesC = ucCategory === "All" || p.category === ucCategory;
      return matchesQ && matchesC;
    });
  }, [ucQuery, ucCategory]);

  const filteredLandingPages = useMemo(() => {
    const q = lpQuery.trim().toLowerCase();
    return landingPages.filter((p) => {
      const matchesQ =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      const matchesC = lpCategory === "All" || p.category === lpCategory;
      return matchesQ && matchesC;
    });
  }, [lpQuery, lpCategory]);

  const filteredTutorials: Tutorial[] = useMemo(() => {
    const q = tutQuery.trim().toLowerCase();
    return tutorials.filter((t) => {
      const matchesQ = !q || t.title.toLowerCase().includes(q);
      const matchesC = tutCategory === "All" || t.category === tutCategory;
      return matchesQ && matchesC;
    });
  }, [tutQuery, tutCategory]);

  return (
    <div className="app">
      <Sidebar />

      <main className="main">
        <div className="content">
          <header className="tabs-row">
            <div className="tabs">
              <button
                role="tab"
                aria-selected={tab === "use-cases"}
                className={"tab" + (tab === "use-cases" ? " active" : "")}
                onClick={() => setTab("use-cases")}
              >
                <LightbulbIcon size={16} />
                Use Cases
                <span className="tab-count">{programmaticPages.length}</span>
              </button>
              <button
                role="tab"
                aria-selected={tab === "tutorials"}
                className={"tab" + (tab === "tutorials" ? " active" : "")}
                onClick={() => setTab("tutorials")}
              >
                <PlayCircleIcon size={16} />
                Tutorials
                <span className="tab-count">{tutorials.length}</span>
              </button>
              {/* Landing Pages tab hidden for now
              <button
                role="tab"
                aria-selected={tab === "landing-pages"}
                className={"tab" + (tab === "landing-pages" ? " active" : "")}
                onClick={() => setTab("landing-pages")}
              >
                <GlobeIcon size={16} />
                Landing Pages
                <span className="tab-count">{landingPages.length}</span>
              </button>
              */}
            </div>
          </header>

          {tab === "use-cases" && (
            <section>
              <Toolbar
                query={ucQuery}
                onQuery={setUcQuery}
                placeholder="Search use cases..."
                filters={ucFilters}
                active={ucCategory}
                onFilter={setUcCategory}
                icons={useCaseIcons}
              />
              {filteredUseCases.length === 0 ? (
                <div className="empty">No use cases match your filters.</div>
              ) : (
                <div className="grid">
                  {filteredUseCases.map((p) => {
                    const I = useCaseIcons[p.category] ?? LayersIcon;
                    return (
                      <a
                        key={p.slug}
                        href={`/programmatic-pages/${p.file}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pp-card"
                      >
                        <div className="pp-card-header">
                          <CategoryTag label={p.category} Icon={I} />
                          <span className="pp-arrow"><ArrowUpRightIcon /></span>
                        </div>
                        <h3>{p.title}</h3>
                        <p>{p.description}</p>
                      </a>
                    );
                  })}
                </div>
              )}
            </section>
          )}

          {tab === "landing-pages" && (
            <section>
              <Toolbar
                query={lpQuery}
                onQuery={setLpQuery}
                placeholder="Search landing pages..."
                filters={landingFilters}
                active={lpCategory}
                onFilter={setLpCategory}
                icons={landingIcons}
              />
              {filteredLandingPages.length === 0 ? (
                <div className="empty">No landing pages match your filters.</div>
              ) : (
                <div className="lp-list">
                  {filteredLandingPages.map((p) => {
                    const I = landingIcons[p.category] ?? LayersIcon;
                    return (
                      <a
                        key={p.slug}
                        href={`/landing-pages/${p.file}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="lp-row"
                      >
                        <div className="lp-icon">
                          <I size={16} />
                        </div>
                        <div className="lp-body">
                          <div className="lp-row-head">
                            <h3>{p.title}</h3>
                            <span className="lp-tag">{p.category}</span>
                          </div>
                          <p>{p.description}</p>
                        </div>
                        <span className="lp-arrow">
                          <ArrowUpRightIcon />
                        </span>
                      </a>
                    );
                  })}
                </div>
              )}
            </section>
          )}

          {tab === "tutorials" && (
            <section>
              <Toolbar
                query={tutQuery}
                onQuery={setTutQuery}
                placeholder="Search tutorials..."
                filters={tutFilters}
                active={tutCategory}
                onFilter={setTutCategory}
                icons={tutorialIcons}
              />
              {filteredTutorials.length === 0 ? (
                <div className="empty">No tutorials match your filters.</div>
              ) : (
                <div className="tut-grid">
                  {filteredTutorials.map((t) => (
                    <a
                      key={t.id}
                      href={t.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tut-card"
                    >
                      <TutorialThumb slug={t.embedSlug} title={t.title} />
                      <div className="tut-meta">
                        <div className="tut-avatar">
                          <img src="/architect-mascot.svg" alt="Architect" />
                        </div>
                        <div className="tut-text">
                          <h3>{t.title}</h3>
                          <div className="tut-sub">Lyzr · Architect</div>
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
