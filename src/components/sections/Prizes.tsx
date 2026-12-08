/* Prizes — static markup; behaviour is attached by lib/doomsNight.ts */
export default function Prizes() {
  return (
    <>
      <section className="sec" id="prizes" data-name="The Spoils">
        <div className="tag">
          <span>10</span>
          <em>// the spoils</em>
        </div>
        <h2 className="h2" data-split>
          What You
          <br />
          <span className="o">Fight For</span>
        </h2>
        <div className="pzmain">
          <span className="pool" id="pzpool">TBA</span>
        </div>
        <div className="pzlab">Total prize pool</div>
        <div className="pzg" id="pzg"></div>
        <div className="pzx" id="pzx"></div>
      </section>
    </>
  );
}
