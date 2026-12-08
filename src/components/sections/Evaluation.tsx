/* Evaluation — static markup; behaviour is attached by lib/doomsNight.ts */
export default function Evaluation() {
  return (
    <>
      <section className="sec" id="evaluation" data-name="The Verdict">
        <div className="tag">
          <span>08</span>
          <em>// judging weightage</em>
        </div>
        <h2 className="h2" data-split>
          How You're
          <br />
          <span className="o">Judged</span>
        </h2>
        <div className="evg">
          <div className="donut" id="donut">
            <div className="tk"></div>
            <svg viewBox="0 0 240 240" id="dsvg">
              <circle className="trk" cx="120" cy="120" r="96" />
            </svg>
            <div className="mid">
              <b id="dmid">
                100
                <sup>%</sup>
              </b>
              <span id="dlab">Total judging weight</span>
            </div>
          </div>
          <div className="evl" id="evl"></div>
        </div>
      </section>
    </>
  );
}
