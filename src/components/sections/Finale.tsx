/* Finale — static markup; behaviour is attached by lib/doomsNight.ts */
export default function Finale() {
  return (
    <>
      <section className="fin" id="finale" data-name="Reset">
        <div className="fv duo">
          <video id="fv" muted loop playsInline preload="none" poster="/videos/finale-poster.jpg"></video>
        </div>
        <div className="core"></div>
        <div className="rings">
          <svg viewBox="0 0 800 800" fill="none" stroke="#39ff14">
            <g id="frings" style={{transformOrigin: "400px 400px"}}>
              <circle cx="400" cy="400" r="390" opacity=".25" strokeDasharray="2 12" />
              <circle cx="400" cy="400" r="320" opacity=".2" />
              <circle cx="400" cy="400" r="250" opacity=".3" strokeDasharray="60 20" />
              <circle cx="400" cy="400" r="180" opacity=".35" />
              <circle cx="400" cy="400" r="110" opacity=".5" strokeDasharray="4 8" />
            </g>
          </svg>
        </div>
        <h2 id="fh">
          <span className="ln">When the world</span>
          <span className="ln o">resets,</span>
          <span className="ln">what will you</span>
          <span className="ln gr">build?</span>
        </h2>
        <a className="btn trace" data-act="register" data-magnetic href="#">
          <span className="t">
            <b>Register Now</b>
            <b>Register Now</b>
          </span>
          <svg className="ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </a>
        <div className="sm">14 — 20 December 2026 // GDG on Campus NSEC</div>
      </section>
    </>
  );
}
