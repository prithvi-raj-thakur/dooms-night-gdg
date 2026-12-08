/* Submission — static markup; behaviour is attached by lib/doomsNight.ts */
export default function Submission() {
  return (
    <>
      <section className="sec sb" id="submission" data-name="Mission Upload">
        <div className="tag">
          <span>12</span>
          <em>// mission submission</em>
        </div>
        <h2 className="h2" data-split>
          Upload
          <br />
          <span className="gr">Your Mission</span>
        </h2>
        <div className="sbgrid">
          <div className="steps" id="steps"></div>
          <div className="term">
            <div className="bar">
              <i></i>
              <i></i>
              <i></i>
              <span>MISSION_SUBMIT.EXE</span>
            </div>
            <pre id="subterm"></pre>
            <div style={{padding: "0 20px 20px"}}>
              <ul className="ck" id="ck"></ul>
              <div className="sbcta">
                <a className="btn trace" data-act="github" data-magnetic href="#">
                  <span className="t">
                    <b>Open GitHub</b>
                    <b>Open GitHub</b>
                  </span>
                </a>
                <a className="btn ghost" data-act="form" data-magnetic href="#">
                  <span className="t">
                    <b>Submit via Google Form</b>
                    <b>Submit via Google Form</b>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
