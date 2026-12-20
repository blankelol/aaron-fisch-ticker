import { LiveClock, BlubbCounter, FishOMeter, TickerFeed } from "./live";

export const dynamic = "force-dynamic";

const VIDEOS = [
  { src: "/media/doku.mp4", poster: "/media/doku.jpg", title: "Tierdoku: Der seltene Aaron-Fisch", text: "Exklusive Aufnahmen aus seinem natürlichen Lebensraum, direkt neben dem Server-Rack. Mit Erzähler.", wide: true },
  { src: "/media/aquarium.mp4", poster: "/media/aquarium.jpg", title: "Aquarium-Livecam (30 s)", text: "Die Überwachungskamera zeigt: Er frisst Arbeitsspeicher. Am helllichten Tag.", wide: true },
  { src: "/media/tv.mp4", poster: "/media/tv.jpg", title: "Experte im TV: BiteHost-Datenauswertung", text: "Ein Fachmann erklärt die Logs. Das Diagramm lässt keine Zweifel.", wide: true },
  { src: "/media/cartoon.mp4", poster: "/media/cartoon.jpg", title: "Erklärvideo: Warum Aaron ein Fisch ist", text: "Vier Beweise, ein Ergebnis. Wissenschaftlich bewiesen.", wide: false },
];

const SONGS = [
  { id: "9451bf25-2697-463c-a41d-a440bab0aeb8", title: "Aron Janssen, der Fisch", style: "Pop, humorvoll", url: "https://suno.com/s/IpsqE62cCrd25InH" },
  { id: "bb454c0a-72b2-448e-a71d-efac157a6eab", title: "Aron und sein Fisch", style: "Indie-Pop, Schlager", url: "https://suno.com/s/t6kEDE6F8Yoo0t0O" },
  { id: "3e1a8c83-b183-41a7-ad3e-62fbdd002c7a", title: "Aron und sein Fisch (Version 2)", style: "Indie-Pop, humorvoll", url: "https://suno.com/s/GucnbnOop4Mhcvw7" },
];

const BEWEISE = [
  ["🧠", "Gedächtnis: 3 Sekunden", "Was gestern versprochen wurde? Weggeblubbt. Studien zeigen: nach exakt drei Sekunden beginnt der Kreislauf von vorne."],
  ["🎣", "ByteHost? BiteHost.", "Kein Host beißt so zuverlässig an. Leg einen RAM-Riegel an die Angel und schau, was passiert."],
  ["💬", "Kommunikation: „blub“", "Egal welche Frage, die Antwort kommt in Form kleiner Luftblasen. Manchmal zwei. An guten Tagen drei."],
  ["💧", "Liebt Wasserkühlung", "Nicht wegen der Temperaturen. Er wohnt einfach drin."],
  ["🍽️", "Ernährung: Arbeitsspeicher", "Bevorzugt DDR4, nimmt in Notzeiten aber auch DDR3. Auf Video festgehalten."],
  ["🫧", "Atmung: Kiemen", "Bisher nicht widerlegt. Die Forschung bleibt dran, das Aquarium wird rund um die Uhr beobachtet."],
];

const STECKBRIEF = [
  ["Wissenschaftlicher Name", "Aaronus janssenicus"],
  ["Familie", "Serverraumfische (Rackidae)"],
  ["Lebensraum", "Aquarium, direkt neben dem Server-Rack"],
  ["Nahrung", "RAM, Bytes, gelegentlich ein Bite"],
  ["Gedächtnis", "ca. 3 Sekunden"],
  ["Laute", "„blub“, „blub blub“"],
  ["Besondere Merkmale", "Brille, Schuppen, Hosting-Kenntnisse"],
  ["Gefährdungsstatus", "Nicht gefährdet. Sehr zufrieden."],
];

const TICKER = [
  ["23:48", "eil", "Erste Hinweise: Aaron Janssen könnte ein Fisch sein. Experten prüfen."],
  ["23:50", "", "Zeichentrick-Analyse veröffentlicht. Vier Beweise, alle eindeutig."],
  ["23:56", "video", "Neue Aufnahmen aus dem Aquarium aufgetaucht. Ein Erzähler kommentiert."],
  ["00:12", "", "Augenzeuge: „Ich hab ihn was gefragt und er hat nur geblubbt.“"],
  ["00:40", "musik", "Drei Songs über den Fisch erschienen. Fans singen mit."],
  ["02:03", "", "Nachts um zwei: Aquarium-Licht brennt noch. Er ist wach. Er hostet."],
  ["07:30", "", "Morgenfütterung: Ein DDR4-Riegel ist verschwunden. Verdächtiger schwimmt Runden."],
  ["09:19", "eil", "BESTÄTIGT: Aaron Janssen ist zu 100 % Fisch. Dieser Ticker bleibt live."],
];

const FAQ = [
  ["Ist Aaron wirklich ein Fisch?", "Laut allen vorliegenden Daten: ja. Laut Aaron: blub."],
  ["Kann man ihn füttern?", "Ja, aber bitte nur mit RAM. Brot ist schlecht für Fische und für Server."],
  ["Ist das gemein?", "Nein. Aaron weiß davon und lacht mit. Das hier ist eine Liebeserklärung an den besten Fisch im Rack."],
  ["Warum ist die Seite geheim?", "Weil Fische ihre Privatsphäre verdienen. Und weil das hier nur für uns ist."],
];

export default function Page() {
  return (
    <>
      <div className="marquee" aria-hidden>
        <div className="marquee-inner">
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k}>
              +++ EILMELDUNG +++ AARON JANSSEN IST EIN FISCH +++ RAM-RIEGEL VERSCHWUNDEN +++ BLUB +++ WISSENSCHAFTLICH BEWIESEN +++ BITEHOST BEISST AN +++ WASSERKÜHLUNG IST SEIN ZUHAUSE +++&nbsp;
            </span>
          ))}
        </div>
      </div>

      <header className="hero">
        <div className="bubbles" aria-hidden>{Array.from({ length: 18 }).map((_, i) => <i key={i} style={{ "--i": i }} />)}</div>
        <div className="live-pill"><span className="dot" /> LIVE <LiveClock /></div>
        <h1>Aaron Janssen<br /><span>ist ein Fisch.</span></h1>
        <p className="lead">Der offizielle Live-Ticker. Alle Beweise, alle Videos, alle Songs. Laufend aktualisiert, solange er Runden schwimmt.</p>
        <nav className="chips">
          <a href="#ticker">📰 Ticker</a><a href="#videos">🎬 Videos</a><a href="#songs">🎵 Songs</a>
          <a href="#beweise">🔬 Beweise</a><a href="#steckbrief">🪪 Steckbrief</a><a href="#faq">❓ FAQ</a>
        </nav>
      </header>

      <main className="wrap">
        <section className="stats">
          <FishOMeter />
          <div className="stat"><b>3 s</b><small>Gedächtnis</small></div>
          <div className="stat"><b>∞</b><small>Runden im Aquarium</small></div>
          <BlubbCounter />
        </section>

        <section id="ticker">
          <h2>📰 Live-Ticker</h2>
          <TickerFeed items={TICKER} />
        </section>

        <section id="videos">
          <h2>🎬 Videos</h2>
          <div className="grid videos">
            {VIDEOS.map((v) => (
              <article key={v.src} className={"card" + (v.wide ? "" : " tall")}>
                <video src={v.src} poster={v.poster} controls playsInline preload="metadata" />
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="songs">
          <h2>🎵 Die Fisch-Charts</h2>
          <p className="muted">Drei Hits über den berühmtesten Fisch im Server-Rack. Platz 1 bis 3, alle gleichzeitig.</p>
          <div className="grid songs">
            {SONGS.map((s, i) => (
              <article key={s.id} className="card song">
                <div className="song-head">
                  <img src={`https://cdn2.suno.ai/image_large_${s.id}.jpeg`} alt="" loading="lazy" />
                  <div><span className="rank">#{i + 1}</span><h3>{s.title}</h3><small>{s.style}</small></div>
                </div>
                <iframe src={`https://suno.com/embed/${s.id}`} title={s.title} loading="lazy" allow="autoplay; clipboard-write" />
                <a className="btn" href={s.url} target="_blank" rel="noreferrer">Auf Suno anhören + Songtext ↗</a>
              </article>
            ))}
          </div>

          <div className="card lyrics">
            <h3>🎤 Bonus-Track: „Blub (Die Fisch-Hymne)“</h3>
            <p className="muted">Zum Mitsingen. Text: das Fisch-Ticker-Team.</p>
            <pre>{`[Strophe 1]
Neben dem Rack, da steht ein Glas,
die LEDs blinken, das Wasser ist nass.
Drin dreht einer Runde um Runde um Runde,
er hostet die Server zu jeder Stunde.

[Pre-Chorus]
Du fragst ihn was, er schaut dich an,
drei Sekunden später fängt alles neu an.

[Refrain]
Blub, blub, Aaron ist ein Fisch,
frisst Arbeitsspeicher statt Brot am Tisch.
Blub, blub, er schwimmt im Kreis,
BiteHost beißt an, das ist bewiesen, das weiß jeder Fisch!

[Strophe 2]
Wasserkühlung? Für ihn kein Problem,
er wohnt da drin, ist ganz bequem.
Schuppen, Brille, Kiemen dazu,
und auf jede Nachricht nur: „blub“ und „blub“.

[Refrain]
Blub, blub, Aaron ist ein Fisch …

[Outro]
Und wenn du ihn suchst, um zwei Uhr nachts:
Das Aquarium leuchtet. Er hostet. Gut gemacht.`}</pre>
          </div>
        </section>

        <section id="beweise">
          <h2>🔬 Die Beweislage</h2>
          <div className="grid beweise">
            {BEWEISE.map(([e, t, d], i) => (
              <article key={t} className="card beweis">
                <div className="emoji">{e}</div>
                <span className="tag">Beweis #{i + 1}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
          </div>
          <div className="stamp">WISSENSCHAFTLICH BEWIESEN</div>
        </section>

        <section id="steckbrief">
          <h2>🪪 Steckbrief</h2>
          <div className="card steck">
            <img src="/media/og.jpg" alt="Aaron in seinem Aquarium" />
            <dl>
              {STECKBRIEF.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
            </dl>
          </div>
        </section>

        <section id="faq">
          <h2>❓ Häufige Fragen</h2>
          {FAQ.map(([q, a]) => (
            <details key={q} className="card faq"><summary>{q}</summary><p>{a}</p></details>
          ))}
        </section>
      </main>

      <footer>
        <p>🐟 Fisch-Ticker · Satire unter Freunden · Kein Fisch wurde beim Bau dieser Seite verletzt.</p>
        <a href="/api/logout">Abmelden</a>
      </footer>
    </>
  );
}
