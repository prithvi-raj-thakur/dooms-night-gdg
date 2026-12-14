/* Hero — static markup; behaviour is attached by lib/doomsNight.ts */
export default function Hero() {
  return (
    <>
      <section className="hero" id="hero" data-name="Ground Zero">
        <div className="hbg" id="hbg">
          <div className="hvw duo" id="hvw">
            <video id="hv" muted loop playsInline preload="none" poster="/videos/hero-poster-v2.jpg"></video>
          </div>
          <div className="sun" data-depth="10"></div>
          <div className="hghost" data-depth="44">REBUILD</div>
          <div className="reactor" data-depth="22">
            <svg viewBox="0 0 600 600" fill="none" stroke="#39ff14">
              <g className="r1" strokeWidth="1">
                <circle cx="300" cy="300" r="280" strokeDasharray="2 10" />
                <circle cx="300" cy="300" r="240" opacity=".5" />
                <path d="M300 20v30M300 550v30M20 300h30M550 300h30" strokeWidth="2" />
              </g>
              <g className="r2" strokeWidth="1">
                <circle cx="300" cy="300" r="200" strokeDasharray="40 14 4 14" opacity=".8" />
                <circle cx="300" cy="300" r="150" opacity=".35" />
                <polygon points="300,110 470,400 130,400" opacity=".4" />
              </g>
            </svg>
          </div>
          <div className="grid3d"></div>
        </div>
        <div className="radar"></div>
        <div className="hdark" id="hdark"></div>
        <div className="xh" id="xh">
          <i></i>
          <i></i>
          <b id="xhl"></b>
        </div>
        <div className="hshade"></div>
        <div className="hreveal" id="hreveal" aria-hidden="true"></div>
        <div className="clock">
          <span>T-MINUS</span>
          <b id="cdhero">--:--:--:--</b>
        </div>
        <div className="cue">
          <span>SCROLL</span>
          <i></i>
        </div>
        <div className="shud" id="shud">
          <div className="r">
            <span>Threat</span>
            <b id="sthreat">EXTREME</b>
          </div>
          <div className="r">
            <span>Strikes</span>
            <b id="stk">0000</b>
          </div>
          <div className="r">
            <span>Last impact</span>
            <b id="sdist">— KM</b>
          </div>
          <div className="bar">
            <i id="schg"></i>
          </div>
        </div>
        <div className="callstorm" id="callstorm">
          <i></i>
          CLICK ANYWHERE TO CALL THE STORM
          <i></i>
        </div>
        <div className="hcontent" id="hc">
          <div className="htop" id="htop">
            <span>// GDG ON CAMPUS NSEC</span>
            <span>14 — 20 DECEMBER 2026</span>
          </div>
          <h1 className="mega" id="mega" aria-label="Dooms Night">
            <span className="ln g" data-t="DOOMS">
              <span className="sp1" data-chars>DOOMS</span>
            </span>
            {' '}
            <span className="ln out g" data-t="NIGHT">
              <span className="sp1" data-chars>NIGHT</span>
            </span>
          </h1>
          <div className="hrow">
            <p className="hh" id="hh">
              {"The world isn't ending. "}
              <span className="gr">It's being rebuilt.</span>
            </p>
            <div className="hcta" id="hcta">
              <a className="btn trace" data-act="register" data-magnetic href="#">
                <span className="t">
                  <b>Register Now</b>
                  <b>Register Now</b>
                </span>
                <svg className="ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
              {' '}
              <a className="btn ghost" data-go="#about" data-magnetic href="#about">
                <span className="t">
                  <b>Explore the Event</b>
                  <b>Explore the Event</b>
                </span>
              </a>
              {' '}
              <a className="btn trace" href="/Doomsnight-2026-Booklet.pdf" download="Doomsnight-2026-Booklet.pdf" data-magnetic>
                <span className="t">
                  <b>Download Brochure</b>
                  <b>Download Brochure</b>
                </span>
                <svg className="ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                  <path d="M12 3v12m0 0l-5-5m5 5l5-5M5 20h14" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>
      <div className="mqw">
        <div className="mq">
          <div className="mqt" data-mq="1"></div>
        </div>
        <div className="mq b">
          <div className="mqt" data-mq="-1"></div>
        </div>
      </div>
    </>
  );
}
