/* Overlays: SVG filter, FX canvas, grain/scanlines/fog, cursor, toast — static markup; behaviour is attached by lib/doomsNight.ts */
export default function Overlays() {
  return (
    <>
      <svg width="0" height="0" style={{position: "absolute"}} aria-hidden="true">
        <defs>
          <filter id="smap" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.02 0.45" numOctaves="1" seed="7" result="sn" />
            <feDisplacementMap id="smapd" in="SourceGraphic" in2="sn" scale="0" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <filter id="disp" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence id="turb" type="fractalNoise" baseFrequency="0.012 0.07" numOctaves="2" seed="4" result="n" />
            <feDisplacementMap id="dmap" in="SourceGraphic" in2="n" scale="0" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>
      <canvas id="fx"></canvas>
      <div className="ash"></div>
      <div className="scr">
        <i></i>
        <i></i>
      </div>
      <div className="gbars" id="gbars">
        <i></i>
        <i></i>
        <i></i>
        <i></i>
        <i></i>
      </div>
      <div className="grain"></div>
      <div className="scan"></div>
      <div className="vig"></div>
      <div className="fog">
        <i></i>
        <i></i>
        <i></i>
      </div>
      <div id="flash"></div>
      <div id="wipe">
        <i></i>
        <i></i>
        <i></i>
        <i></i>
        <i></i>
        <i></i>
        <i></i>
        <i></i>
      </div>
      <div id="progress"></div>
      <div id="cur">
        <svg viewBox="-24 -24 48 48" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="square">
          <g className="sg1">
            <path d="M0-21 L18.2 10.5 L-18.2 10.5 Z" />
            <path d="M0 21 L-18.2-10.5 L18.2-10.5 Z" opacity=".55" />
          </g>
          <circle r="6.5" strokeWidth="1.4" />
          <path className="eye" d="M0-5.2 L0 5.2" strokeWidth="2.6" />
          <path d="M-23 0H-14M14 0H23M0-23V-17M0 17V23" strokeWidth="1.2" />
          <circle className="dot" r="1.2" fill="#fff" cy="-13" stroke="none" />
        </svg>
      </div>
      <div id="ring">
        <span id="ringl">VIEW</span>
      </div>
      <div id="glow"></div>
      <div id="toast"></div>
    </>
  );
}
