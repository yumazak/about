import githubIcon from "@lobehub/icons-static-svg/icons/github.svg?raw";

import AskAiMenu from "../src/components/AskAiMenu" with { island: "load" };

const xIcon = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z"/></svg>`;

const links = [
  { name: "GitHub", href: "https://github.com/yumazak", icon: githubIcon },
  { name: "X", href: "https://x.com/yumazak", icon: xIcon },
];

export default function Home() {
  return (
    <main className="hero">
      <header className="intro">
        <h1>Yuma Yamazaki</h1>
        <div className="intro__meta">
          <p className="lead">Software Engineer</p>
          <ul className="links" aria-label="Links">
            {links.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="me noopener noreferrer"
                  aria-label={link.name}
                  title={link.name}
                >
                  <span aria-hidden="true" dangerouslySetInnerHTML={{ __html: link.icon }} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </header>

      <section className="ask" aria-label="Ask AI">
        <AskAiMenu />
      </section>
    </main>
  );
}
