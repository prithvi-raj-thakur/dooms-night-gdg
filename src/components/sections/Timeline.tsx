/* Timeline — static markup; behaviour is attached by lib/doomsNight.ts */
export default function Timeline() {
  return (
    <>
      <section className="tlw" id="timeline" data-name="Countdown">
        <div className="tlhead">
          <div className="tag">
            <span>04</span>
            <em>// event timeline</em>
          </div>
          <h2 className="h2" data-split>
            {"The "}
            <span className="gr">Descent</span>
          </h2>
        </div>
        <div className="tltrack" id="tltrack"></div>
        <div className="rail" id="rail">
          <div className="rl"></div>
          <div className="rf" id="rf"></div>
        </div>
      </section>
    </>
  );
}
