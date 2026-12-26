import { useEffect, useState, type KeyboardEvent } from "react";
import { FishPond } from "./components/FishPond";
import { about, profile, projects, roles, skills, type CardItem } from "./data";

const plants = [
  { className: "lily lily-a", src: "/big-pad.svg?v=2" },
  { className: "lily lily-b", src: "/lily.svg?v=2" },
  { className: "lily lily-c", src: "/notch-pad.svg?v=2" },
  { className: "lily lily-d", src: "/pad.svg?v=2" },
  { className: "lily lily-e", src: "/big-pad.svg?v=2" },
  { className: "lily lily-f", src: "/pad.svg?v=2" },
  { className: "lily lily-g", src: "/lily.svg?v=2" },
  { className: "lily lily-h", src: "/notch-pad.svg?v=2" },
  { className: "lily lily-i", src: "/lily.svg?v=2" },
  { className: "lily lily-j", src: "/pad.svg?v=2" },
  { className: "lily lily-k", src: "/big-pad.svg?v=2" },
  { className: "lily lily-l", src: "/pad.svg?v=2" },
  { className: "lily lily-m", src: "/notch-pad.svg?v=2" },
  { className: "lily lily-n", src: "/lily.svg?v=2" },
  { className: "lily lily-o", src: "/big-pad.svg?v=2" },
  { className: "lily lily-p", src: "/notch-pad.svg?v=2" },
  { className: "lily lily-q", src: "/big-pad.svg?v=2" },
  { className: "lily lily-r", src: "/pad.svg?v=2" },
  { className: "lily lily-s", src: "/lily.svg?v=2" },
  { className: "lily lily-t", src: "/pad.svg?v=2" },
  { className: "lily lily-u", src: "/notch-pad.svg?v=2" },
  { className: "bloom bloom-a", src: "/lily-bloom.svg?v=3" },
  { className: "bloom bloom-b", src: "/lily-bloom.svg?v=3" },
  { className: "bloom bloom-c", src: "/lily-bloom.svg?v=3" },
  { className: "bloom bloom-d", src: "/lily-bloom.svg?v=3" },
  { className: "leaf leaf-a", src: "/leaf.svg?v=2" },
  { className: "leaf leaf-b", src: "/leaf.svg?v=2" },
  { className: "leaf leaf-c", src: "/leaf.svg?v=2" },
  { className: "leaf leaf-d", src: "/leaf.svg?v=2" },
  { className: "leaf leaf-e", src: "/leaf.svg?v=2" },
  { className: "leaf leaf-f", src: "/leaf.svg?v=2" },
  { className: "leaf leaf-g", src: "/leaf.svg?v=2" },
  { className: "leaf leaf-h", src: "/leaf.svg?v=2" },
  { className: "leaf leaf-i", src: "/leaf.svg?v=2" },
  { className: "leaf leaf-j", src: "/leaf.svg?v=2" },
  { className: "leaf leaf-k", src: "/leaf.svg?v=2" },
  { className: "leaf leaf-l", src: "/leaf.svg?v=2" },
  { className: "weed weed-a", src: "/duckweed.svg?v=2" },
  { className: "weed weed-b", src: "/duckweed.svg?v=2" },
  { className: "weed weed-c", src: "/duckweed.svg?v=2" },
  { className: "weed weed-d", src: "/duckweed.svg?v=2" },
  { className: "weed weed-e", src: "/duckweed.svg?v=2" },
  { className: "weed weed-f", src: "/duckweed.svg?v=2" },
  { className: "weed weed-g", src: "/duckweed.svg?v=2" },
  { className: "weed weed-h", src: "/duckweed.svg?v=2" },
  { className: "weed weed-i", src: "/duckweed.svg?v=2" },
  { className: "weed weed-j", src: "/duckweed.svg?v=2" },
  { className: "moss moss-a", src: "/moss.svg?v=2" },
  { className: "moss moss-b", src: "/moss.svg?v=2" },
  { className: "moss moss-c", src: "/moss.svg?v=2" },
  { className: "moss moss-d", src: "/moss.svg?v=2" },
  { className: "moss moss-e", src: "/moss.svg?v=2" },
  { className: "lotus lotus-a", src: "/lotus.svg?v=3" },
  { className: "lotus lotus-b", src: "/lotus.svg?v=3" },
  { className: "lotus lotus-c", src: "/lotus.svg?v=3" },
  { className: "lotus lotus-d", src: "/lotus.svg?v=3" },
  { className: "lotus lotus-e", src: "/lotus.svg?v=3" },
  { className: "lotus lotus-f", src: "/lotus.svg?v=3" },
  { className: "lotus lotus-g", src: "/lotus.svg?v=3" },
  { className: "lotus lotus-h", src: "/lotus.svg?v=3" },
  { className: "lotus lotus-i", src: "/lotus.svg?v=3" },
];

function WaterCard({
  item,
  onOpen,
}: {
  item: CardItem;
  onOpen: (item: CardItem) => void;
}) {
  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onOpen(item);
    }
  };

  return (
    <article
      className={`card pattern-${item.pattern}`}
      tabIndex={0}
      aria-label={item.title}
      aria-haspopup="dialog"
      onClick={() => onOpen(item)}
      onKeyDown={onKeyDown}
    >
      <p className="card-label">{item.title}</p>
    </article>
  );
}

function CardGrid({
  items,
  onOpen,
  columns = 6,
}: {
  items: CardItem[];
  onOpen: (item: CardItem) => void;
  columns?: 4 | 6;
}) {
  return (
    <div className={`grid${columns === 4 ? " grid-4" : ""}`}>
      {items.map((item) => (
        <WaterCard key={item.id} item={item} onOpen={onOpen} />
      ))}
    </div>
  );
}

function Popup({ item, onClose }: { item: CardItem; onClose: () => void }) {
  useEffect(() => {
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [onClose]);

  return (
    <div className="popup-backdrop" onClick={onClose}>
      <div
        className="popup"
        role="dialog"
        aria-modal="true"
        aria-labelledby="popup-title"
        data-pond-avoid
        onClick={(event) => event.stopPropagation()}
      >
        <div className="popup-head">
          <p className="popup-kicker">{item.kicker}</p>
          <button className="popup-close" type="button" onClick={onClose}>
            close
          </button>
        </div>
        <h3 id="popup-title">{item.title}</h3>
        <p className="popup-period">{item.period}</p>
        <p className="popup-summary">{item.summary}</p>
        <ul>
          {item.details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>
        <p className="stack">{item.tags.join(" · ")}</p>
      </div>
    </div>
  );
}

export default function App() {
  const [openItem, setOpenItem] = useState<CardItem | null>(null);

  return (
    <div className="page">
      <FishPond />
      <main>
        <header className="hero">
          <div className="pond-stage">
            <div className="sky" />
            <div className="pond-surface">
              {plants.map((plant) => (
                <img key={plant.className} className={plant.className} src={plant.src} alt="" />
              ))}
              <div className="pond-title">
                <h1>{profile.name}</h1>
                <p>software engineer</p>
              </div>
            </div>
          </div>

          <section className="about" aria-labelledby="about-label" data-pond-avoid>
            <div>
              <p className="about-intro">{about.intro}</p>
              <ul>
                {about.points.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
            <h2 id="about-label">{about.heading}</h2>
          </section>
        </header>

        <section className="band" aria-labelledby="projects-label">
          <h2 id="projects-label" data-pond-avoid>
            selected work
          </h2>
          <CardGrid items={projects} onOpen={setOpenItem} />
        </section>

        <section className="band" aria-labelledby="experience-label">
          <h2 id="experience-label" data-pond-avoid>
            experience
          </h2>
          <CardGrid items={roles} onOpen={setOpenItem} columns={4} />
        </section>

        <section className="band" aria-labelledby="skills-label">
          <h2 id="skills-label" data-pond-avoid>
            skills
          </h2>
          <CardGrid items={skills} onOpen={setOpenItem} columns={4} />
        </section>

        <footer data-pond-avoid>
          <p>
            {profile.program}, {profile.focus}. {profile.school}, expected{" "}
            {profile.graduation}.
          </p>
          <p className="links">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={`tel:${profile.phone.replace(/[^\d+]/g, "")}`}>{profile.phone}</a>
            <a href={profile.linkedin}>LinkedIn</a>
            <a href={profile.website}>patriciayuan.com</a>
          </p>
          <p className="credit">
            Koi adapted from{" "}
            <a href="https://github.com/msk1039/nagomi">Nagomi</a> by Mayank
            Kadam, PolyForm Noncommercial.
          </p>
        </footer>
      </main>
      {openItem ? <Popup item={openItem} onClose={() => setOpenItem(null)} /> : null}
    </div>
  );
}
