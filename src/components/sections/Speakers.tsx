/* Speakers — static markup; behaviour is attached by lib/doomsNight.ts */
export default function Speakers() {
  return (
    <>
      <section className="sec" id="speakers" data-name="Voices">
        <div className="tag">
          <span>06</span>
          <em>// voices from the ruins</em>
        </div>
        <h2 className="h2" data-split>
          {"The "}
          <span className="o">Signal</span>
          <br />
          Carriers
        </h2>
        <div className="spl" id="spl" style={{marginTop: "clamp(40px,7vh,90px)"}}></div>
      </section>
      <div className="spf" id="spf">
        <div className="pic" id="spfp"></div>
      </div>
    </>
  );
}
