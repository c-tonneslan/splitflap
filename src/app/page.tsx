import { Board } from "@/components/Board";

export default function Home() {
  return (
    <main className="page">
      <header className="hero">
        <p className="kicker">DEPARTURES &middot; LIVE BOARD</p>
        <h1 className="title">Split-flap, for the web.</h1>
        <p className="lede">
          A satisfying recreation of the Solari-style departure boards that
          used to clatter through every airport and major train station. No
          backend, no audio plugins, just CSS transforms and a small drum
          of characters that step one letter at a time until they land.
        </p>
      </header>

      <section className="stage">
        <Board rowCount={7} />
        <p className="caption">
          Rows roll forward every few seconds, statuses bump at random.
          Watch the long destinations. The longer the string, the more the
          cells offset, which is the part that reads as mechanical to your
          eyes.
        </p>
      </section>

      <footer className="meta">
        <span>
          built by{" "}
          <a href="https://github.com/c-tonneslan" target="_blank" rel="noreferrer">
            charlie tonneslan
          </a>
        </span>
        <span>
          <a
            href="https://github.com/c-tonneslan/splitflap"
            target="_blank"
            rel="noreferrer"
          >
            source
          </a>
        </span>
      </footer>
    </main>
  );
}
