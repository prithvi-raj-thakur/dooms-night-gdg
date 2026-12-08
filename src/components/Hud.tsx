/* Section HUD — static markup; behaviour is attached by lib/doomsNight.ts */
export default function Hud() {
  return (
    <>
      <div id="hud">
        <span>
          {"SEC "}
          <b id="hudn">01</b>
          /
          <span id="hudt">14</span>
        </span>
        <div className="vl">
          <i id="hudv"></i>
        </div>
        <span id="hudl">GROUND ZERO</span>
      </div>
    </>
  );
}
