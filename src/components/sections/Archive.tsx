/* Archive — static markup; behaviour is attached by lib/doomsNight.ts */
export default function Archive() {
  return (
    <>
      <section className="sec arc" id="archive" data-name="Recovered Footage">
        <div className="tag">
          <span>02</span>
          <em>// recovered footage</em>
        </div>
        <h2 className="h2" data-split>
          {"The "}
          <span className="o">Archive</span>
        </h2>
        <p className="lead" style={{marginTop: "22px"}}>Fragments pulled from the ruins. Hover to bring them back online.</p>
        <div className="arcg" id="arcg"></div>
      </section>
    </>
  );
}
