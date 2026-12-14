/* Navigation + mobile menu — static markup; behaviour is attached by lib/doomsNight.ts */
export default function Nav() {
  return (
    <>
      <header id="nav">
        <a href="#hero" className="logo" data-go="#hero">
          <i></i>
          DOOMSNIGHT
        </a>
        <nav className="links" id="links">
          <a href="#about" data-go="#about" data-scr data-snd>About</a>
          {' '}
          <a href="#timeline" data-go="#timeline" data-scr data-snd>Timeline</a>
          {' '}
          <a href="#problems" data-go="#problems" data-scr data-snd>Problems</a>
          {' '}
          <a href="#prizes" data-go="#prizes" data-scr data-snd>Prizes</a>
          {' '}
          <a href="#sponsors" data-go="#sponsors" data-scr data-snd>Partners</a>
          {' '}
          <a href="#faq" data-go="#faq" data-scr data-snd>FAQ</a>
          {' '}
          <a href="#id-card" data-go="#id-card" data-scr data-snd>ID Card</a>
          {' '}
          <a href="/Doomsnight-2026-Booklet.pdf" download="Doomsnight-2026-Booklet.pdf" data-scr data-snd>Brochure</a>
          {' '}
          <span className="ind" id="ind"></span>
        </nav>
        <div className="nr">
          <button id="snd" aria-label="Toggle sound">
            <span className="eq">
              <i></i>
              <i></i>
              <i></i>
              <i></i>
            </span>
            <span id="sndl">Sound off</span>
          </button>
          {' '}
          <a className="btn" data-act="register" data-magnetic href="#">
            <span className="t">
              <b>Register</b>
              <b>Register</b>
            </span>
          </a>
          {' '}
          <button id="burger" aria-label="Menu">
            <i></i>
            <i></i>
          </button>
        </div>
      </header>
      <div id="menu">
        <a className="ml" href="#about" data-go="#about">
          <span>About</span>
        </a>
        {' '}
        <a className="ml" href="#timeline" data-go="#timeline">
          <span>Timeline</span>
        </a>
        {' '}
        <a className="ml" href="#problems" data-go="#problems">
          <span>Problems</span>
        </a>
        {' '}
        <a className="ml" href="#prizes" data-go="#prizes">
          <span>Prizes</span>
        </a>
        {' '}
        <a className="ml" href="#sponsors" data-go="#sponsors">
          <span>Partners</span>
        </a>
        {' '}
        <a className="ml" href="#submission" data-go="#submission">
          <span>Submit</span>
        </a>
        {' '}
        <a className="ml" href="#faq" data-go="#faq">
          <span>FAQ</span>
        </a>
        {' '}
        <a className="ml" href="#id-card" data-go="#id-card">
          <span>ID Card</span>
        </a>
        {' '}
        <a className="ml" href="/Doomsnight-2026-Booklet.pdf" download="Doomsnight-2026-Booklet.pdf">
          <span>Brochure</span>
        </a>
        <div className="mf">GDG ON CAMPUS NSEC // 14–20 DEC 2026</div>
      </div>
    </>
  );
}
