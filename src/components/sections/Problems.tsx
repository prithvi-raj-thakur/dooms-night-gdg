/* Problems — static markup; behaviour is attached by lib/doomsNight.ts */
export default function Problems() {
  return (
    <>
      <section className="ps" id="problems" data-name="Classified">
        <div className="psrig">
          <div className="psghost" aria-hidden="true">CLASSIFIED</div>
          <div className="pshead">
            <div>
              <div className="tag">
                <span>05</span>
                <em>// the vault</em>
              </div>
              <h2 className="h2" data-split>
                Problem
                <br />
                <span className="o">State</span>
                <span className="gr">ments</span>
              </h2>
              <div className="dsleg" id="dsleg"></div>
            </div>
            <div className="cdbox">
              <small>Declassification in</small>
              <div className="cd" id="cdps"></div>
            </div>
          </div>
          <div className="stage3d" id="stage3d">
            <div className="ring3d" id="ring3d"></div>
          </div>
          <div className="psinfo">
            <b>
              <em id="psidx">01</em>
              {" / "}
              <span id="pstot">12</span>
            </b>
            <div className="psnav" aria-label="Browse problem statements">
              <button type="button" id="psPrev" aria-label="Previous problem statement">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>
              <button type="button" id="psNext" aria-label="Next problem statement">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
            </div>
            <div className="dsc">
              <div id="psds"></div>
              <span id="psen"></span>
            </div>
            <span>Scroll to rotate the vault</span>
          </div>
        </div>
      </section>
    </>
  );
}
