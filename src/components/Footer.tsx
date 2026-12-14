/* Footer — static markup; behaviour is attached by lib/doomsNight.ts */
export default function Footer() {
  return (
    <>
      <footer id="footer">
        <div className="fmq">
          <div className="mqt" data-mq="1"></div>
        </div>
        <div className="fg">
          <div>
            <h5>DOOMSNIGHT</h5>
            <p>
              A week-long build event by GDG on Campus NSEC.
              <br />
              The world isn't ending. It's being rebuilt.
            </p>
            <a className="btn trace" data-act="register" data-magnetic href="#" style={{marginTop: "18px"}}>
              <span className="t">
                <b>Register Now</b>
                <b>Register Now</b>
              </span>
              <svg className="ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>
          <div>
            <h5>Explore</h5>
            <a href="#about" data-go="#about">About</a>
            <a href="#timeline" data-go="#timeline">Timeline</a>
            <a href="#problems" data-go="#problems">Problem Statements</a>
            <a href="#speakers" data-go="#speakers">Speakers</a>
          </div>
          <div>
            <h5>Compete</h5>
            <a href="#mentorship" data-go="#mentorship">Mentorship</a>
            <a href="#evaluation" data-go="#evaluation">Judging</a>
            <a href="#judges" data-go="#judges">Judges</a>
            <a href="#prizes" data-go="#prizes">Prizes</a>
            <a href="#sponsors" data-go="#sponsors">Partners</a>
            <a href="#submission" data-go="#submission">Submission</a>
            <a href="#faq" data-go="#faq">FAQ</a>
            <a href="#id-card" data-go="#id-card">ID Card</a>
            <a data-act="register" href="#">Register</a>
          </div>
          <div>
            <h5>Link</h5>
            <a data-act="github" href="#">GitHub</a>
            <a data-act="form" href="#">Google Form</a>
            <a href="/Doomsnight-2026-Booklet.pdf" download="Doomsnight-2026-Booklet.pdf">Download Brochure</a>
            <a href="#hero" data-go="#hero">Back to top ↑</a>
          </div>
        </div>
        <div className="fmega" id="fmega" data-cursor="DOOMS">
          <div className="fln">
            <span className="o" data-t="DOOMS"></span>
            <span className="f" data-t="DOOMS"></span>
          </div>
          <div className="fln">
            <span className="o" data-t="NIGHT"></span>
            <span className="f" data-t="NIGHT"></span>
          </div>
        </div>
        <div className="fl">
          <span>© 2026 GDG on Campus NSEC</span>
          <span>Netaji Subhash Engineering College</span>
          <span>14—20 Dec 2026</span>
        </div>
      </footer>
    </>
  );
}
