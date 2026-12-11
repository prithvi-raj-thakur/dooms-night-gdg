/* Faq — static markup; behaviour is attached by lib/doomsNight.ts */
export default function Faq() {
  return (
    <>
      <section className="sec fq" id="faq" data-name="Intel">
        <div className="tag">
          <span>13</span>
          <em>// mission intel</em>
        </div>
        <h2 className="h2" data-split>
          Frequently
          <br />
          <span className="o">Asked</span>
        </h2>
        <div className="fql" id="fql"></div>
      </section>
    </>
  );
}
