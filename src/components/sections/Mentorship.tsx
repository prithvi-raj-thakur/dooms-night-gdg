/* Mentorship — static markup; behaviour is attached by lib/doomsNight.ts */
export default function Mentorship() {
  return (
    <>
      <section className="sec mt" id="mentorship" data-name="The Network">
        <div className="tag">
          <span>07</span>
          <em>// mentor network</em>
        </div>
        <h2 className="h2" data-split>
          Plug Into
          <br />
          <span className="gr">The Grid</span>
        </h2>
        <div className="mtgrid">
          <div className="net" id="net" data-cursor="DRAG">
            <canvas id="netc"></canvas>
            <div className="hint">DRAG THE NODES // HOVER TO ARC</div>
          </div>
          <div className="term">
            <div className="bar">
              <i></i>
              <i></i>
              <i></i>
              <span>MENTOR_LINK.SH</span>
            </div>
            <pre id="termout"></pre>
          </div>
        </div>
      </section>
    </>
  );
}
