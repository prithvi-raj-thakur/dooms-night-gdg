'use client';
import { useEffect, useState } from 'react';

export default function IdCardPopup() {
  const [unlocked, setUnlocked] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [inIdSection, setInIdSection] = useState(false);

  // Wait until the boot loader finishes (body.locked is removed)
  useEffect(() => {
    const checkLocked = () => {
      if (!document.body.classList.contains('locked')) {
        setUnlocked(true);
        return true;
      }
      return false;
    };

    if (checkLocked()) return;

    const obs = new MutationObserver(() => {
      if (checkLocked()) obs.disconnect();
    });
    obs.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    return () => obs.disconnect();
  }, []);

  // Hide popup while user is already in the #id-card section
  useEffect(() => {
    const sec = document.getElementById('id-card');
    if (!sec) return;
    const io = new IntersectionObserver(
      (entries) => {
        setInIdSection(entries[0]?.isIntersecting ?? false);
      },
      { threshold: 0.15 }
    );
    io.observe(sec);
    return () => io.disconnect();
  }, []);

  const handleDismiss = () => {
    setDismissed(true);
  };

  const handleGo = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const sec = document.getElementById('id-card');
    if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    handleDismiss();
  };

  if (!unlocked || dismissed || inIdSection) return null;

  return (
    <aside className="idc-pop" aria-label="Create your DOOMSNIGHT ID card">
      <button type="button" className="idc-pop-x" aria-label="Close ID card prompt" onClick={handleDismiss}>
        ×
      </button>
      <div className="idc-pop-tag">
        <i />
        <span>OPERATIVE PASS</span>
      </div>
      <div className="idc-pop-title">Forge Your Doom ID Card</div>
      <p className="idc-pop-desc">
        Pick your Marvel character, upload your photo &amp; share it tagging GDG on Campus NSEC.
      </p>
      <a className="btn trace" href="#id-card" onClick={handleGo}>
        <span className="t">
          <b>Make Your ID Card</b>
          <b>Make Your ID Card</b>
        </span>
        <svg className="ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </a>
    </aside>
  );
}
