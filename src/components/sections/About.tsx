/* About — static markup; behaviour is attached by lib/doomsNight.ts */
export default function About() {
  return (
    <>
      <section className="sec about" id="about" data-name="The Briefing">
        <div className="abg">
          <svg viewBox="0 0 600 600" fill="none" stroke="#39ff14" strokeWidth="1">
            <g id="abring" style={{transformOrigin: "300px 300px"}}>
              <circle cx="300" cy="300" r="290" strokeDasharray="1 9" />
              <circle cx="300" cy="300" r="240" />
              <circle cx="300" cy="300" r="180" strokeDasharray="30 8" />
              <path d="M300 10V590M10 300H590" opacity=".4" />
              <circle cx="300" cy="300" r="90" opacity=".6" />
            </g>
          </svg>
        </div>
        <div className="fa duo" id="afa">
          <img loading="lazy" src="/story/panel-3.jpg" alt="" />
        </div>
        <div className="frame" id="aframe">
          <div className="in duo">
            <video id="aboutv" data-src="/videos/char-doom.mp4" poster="/videos/char-doom-poster.jpg" muted loop playsInline preload="metadata"></video>
            <span>FEED_01 // LIVE</span>
          </div>
        </div>
        <div className="tag">
          <span>01</span>
          <em>// the briefing</em>
        </div>
        <div className="abig" id="abig">
          <span className="l">System</span>
          <span className="l">Failure.</span>
          <span className="l">Rebuild.</span>
        </div>
        <div className="agrid">
          <div className="abrief" id="abrief">
            <p className="lead">
              DOOMSNIGHT is a seven-day build event by GDG on Campus NSEC. The old systems are gone. You get a blank grid, a classified brief and a deadline.
            </p>
            <p className="lead">
              Pick a problem. Assemble your crew. Ship something that works when everything else doesn't. Beginner's Track also included.
            </p>
          </div>
          <div className="astats" id="astats">
            <div className="stat">
              <div className="n" data-count="7">0</div>
              <div className="d">
                Days of building
                <br />
                14 — 20 Dec
              </div>
            </div>
            <div className="stat">
              <div className="n" data-count="12">0</div>
              <div className="d">
                Problem statements
                <br />
                unveiled 13 Dec
              </div>
            </div>
            <div className="stat">
              <div className="n">∞</div>
              <div className="d">
                World to rebuild
                <br />
                one team at a time
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
