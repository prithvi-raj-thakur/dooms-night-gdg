/* Loader / gate — static markup; behaviour is attached by lib/doomsNight.ts */
export default function Loader() {
  return (
    <>
      <div id="loader">
        <div className="lt">
          <span>GDG ON CAMPUS NSEC</span>
          <span>SYS//DN-2026</span>
          <span id="lpct">000%</span>
        </div>
        <div id="boot"></div>
        <div style={{display: "flex", flexDirection: "column", gap: "26px"}}>
          <div className="lbig">
            <span>
              DOOMS
              <br />
              NIGHT
            </span>
            <small>
              14 — 20 DEC
              <br />
              2026
            </small>
          </div>
          <div className="gate" id="gate">
            <button className="btn trace" id="enterS" data-magnetic>
              <span className="t">
                <b>Enter · Sound On</b>
                <b>Enter · Sound On</b>
              </span>
            </button>
            {' '}
            <button className="btn ghost" id="enterQ" data-magnetic>
              <span className="t">
                <b>Enter · Silent</b>
                <b>Enter · Silent</b>
              </span>
            </button>
          </div>
        </div>
        <div className="bar" id="lbar"></div>
      </div>
    </>
  );
}
