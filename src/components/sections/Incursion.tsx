/* Incursion — static markup; behaviour is attached by lib/doomsNight.ts */
export default function Incursion() {
  return (
    <>
      <section className="inc" id="incursion" data-name="Incursion">
        <canvas id="incv"></canvas>
        <div className="incsky" id="lSky">
          <img src="/story/sky.jpg" alt="" decoding="async" />
        </div>
        <div className="incl" id="lPeaks">
          <img src="/story/peaks.webp" alt="" decoding="async" />
        </div>
        <canvas id="cdv"></canvas>
        <div className="incl" id="lCastle">
          <img src="/story/castle.webp" alt="Castle Doom, Latveria" decoding="async" />
        </div>
        <div className="incl" id="lMist">
          <img src="/story/mist.webp" alt="" decoding="async" />
        </div>
        <div className="inchead" id="inchead">
          <div id="incds"></div>
          <div className="tag">
            <span>03</span>
            <em>// the chronicle · incursion</em>
          </div>
          <h2>
            {"The Sky "}
            <span className="o">Breaks</span>
          </h2>
          <div className="bi">
            {"Reality integrity "}
            <b id="incb">100</b>
            %
          </div>
        </div>
        <div className="cdx" id="cdx">
          <div className="cdxt">
            <span id="cdxds"></span>
            <span id="cdxt">The incursion begins in</span>
          </div>
          <div className="cdxrow" id="cdxg"></div>
          <div className="cdxs" id="cdxs"></div>
        </div>
        <div className="inccap" id="inccap"></div>
        <div className="incw" id="incw"></div>
      </section>
    </>
  );
}
