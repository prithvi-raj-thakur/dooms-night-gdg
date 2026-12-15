'use client';
import { useCallback, useEffect, useRef, useState } from 'react';

interface CharacterTemplate {
  id: string;
  name: string;
  alias: string;
  src: string;
  accent: string;
  nameCy?: number;
  patchY?: number;
  patchH?: number;
}

const CHARACTERS: CharacterTemplate[] = [
  { id: 'dr-doom', name: 'Doctor Doom', alias: 'Victor Von Doom', src: '/id-templates/dr doom.jpeg', accent: '#39ff14' },
  { id: 'iron-man', name: 'Iron Man', alias: 'Tony Stark', src: '/id-templates/iron man.jpeg', accent: '#ff3b30' },
  { id: 'captain-america', name: 'Captain America', alias: 'Steve Rogers', src: '/id-templates/captain america.jpeg', accent: '#3b82f6' },
  { id: 'spider-man', name: 'Spider-Man', alias: 'Peter Parker', src: '/id-templates/spider man.jpeg', accent: '#ef4444' },
  { id: 'thor', name: 'Thor', alias: 'God of Thunder', src: '/id-templates/thor.jpeg', accent: '#38bdf8' },
  { id: 'wanda', name: 'Scarlet Witch', alias: 'Wanda Maximoff', src: '/id-templates/wanda.jpeg', accent: '#f43f5e' },
  { id: 'captain-marvel', name: 'Captain Marvel', alias: 'Carol Danvers', src: '/id-templates/captain marvel.jpeg', accent: '#facc15', nameCy: 585, patchY: 558, patchH: 56 },
];

const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/jpg', 'image/png', 'image/webp']);
const MAX_FILE_BYTES = 10 * 1024 * 1024;
const CARD_W = 1064;
const CARD_H = 669;

// Exact template coordinates verified across all 7 templates (1064x669)
const PHOTO_BOX = { x: 676, y: 197, w: 340, h: 341, r: 15 };
const BADGE_RECT = { x: 935, y: 455, w: 110, h: 110 };
const NAME_PATCH = { sx: 615, sy: 571, sw: 55, sh: 58, dx: 680, dy: 571, dw: 322, dh: 58 };
const NAME_TEXT = { cx: 845, cy: 600, maxW: 300 };

function drawRoundedRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export default function IdCard() {
  const [name, setName] = useState('');
  const [selected, setSelected] = useState<CharacterTemplate>(CHARACTERS[0]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [userImgUrl, setUserImgUrl] = useState<string | null>(null);
  const [userImgName, setUserImgName] = useState('');
  const [rawImgEl, setRawImgEl] = useState<HTMLImageElement | null>(null);
  const [userImgEl, setUserImgEl] = useState<HTMLCanvasElement | HTMLImageElement | null>(null);
  const [cropOpen, setCropOpen] = useState(false);
  const [cropZoom, setCropZoom] = useState(1);
  const [cropPan, setCropPan] = useState({ x: 0, y: 0 });
  const [tplImgEl, setTplImgEl] = useState<HTMLImageElement | null>(null);
  const [badgeImgEl, setBadgeImgEl] = useState<HTMLImageElement | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [copied, setCopied] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cropCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const dragStateRef = useRef<{ active: boolean; startX: number; startY: number; origX: number; origY: number }>({
    active: false,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
  });
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  // Close dropdown on outside click or Escape
  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDropdownOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  // Load selected template image & transparent corner badge
  useEffect(() => {
    let active = true;
    const img = new Image();
    img.onload = () => {
      if (active) setTplImgEl(img);
    };
    img.src = selected.src;

    const badge = new Image();
    badge.onload = () => {
      if (active) setBadgeImgEl(badge);
    };
    badge.onerror = () => {
      if (active) setBadgeImgEl(null);
    };
    badge.src = `/id-badges/${selected.id}.png`;

    return () => {
      active = false;
    };
  }, [selected.id, selected.src]);

  // Clean up object URL on unmount or change
  useEffect(() => {
    return () => {
      if (userImgUrl) URL.revokeObjectURL(userImgUrl);
    };
  }, [userImgUrl]);

  // Render live canvas preview
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !tplImgEl) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, CARD_W, CARD_H);
    ctx.drawImage(tplImgEl, 0, 0, CARD_W, CARD_H);

    // Draw user's portrait edge-to-edge inside the rounded frame
    if (userImgEl) {
      ctx.save();
      drawRoundedRect(ctx, PHOTO_BOX.x, PHOTO_BOX.y, PHOTO_BOX.w, PHOTO_BOX.h, PHOTO_BOX.r);
      ctx.clip();

      const imgW = userImgEl instanceof HTMLCanvasElement ? userImgEl.width : userImgEl.naturalWidth;
      const imgH = userImgEl instanceof HTMLCanvasElement ? userImgEl.height : userImgEl.naturalHeight;
      const scale = Math.max(PHOTO_BOX.w / imgW, PHOTO_BOX.h / imgH);
      const dw = imgW * scale;
      const dh = imgH * scale;
      const dx = PHOTO_BOX.x + (PHOTO_BOX.w - dw) / 2;
      const dy = PHOTO_BOX.y + (PHOTO_BOX.h - dh) / 2;
      ctx.drawImage(userImgEl, dx, dy, dw, dh);
      ctx.restore();

      if (badgeImgEl) {
        ctx.drawImage(badgeImgEl, BADGE_RECT.x, BADGE_RECT.y, BADGE_RECT.w, BADGE_RECT.h);
      }
    }

    // Replace sample name whenever user enters a name
    const trimmed = name.trim();
    if (trimmed) {
      const py = selected.patchY ?? NAME_PATCH.sy;
      const ph = selected.patchH ?? NAME_PATCH.sh;
      const cy = selected.nameCy ?? NAME_TEXT.cy;

      ctx.drawImage(
        tplImgEl,
        NAME_PATCH.sx,
        py,
        NAME_PATCH.sw,
        ph,
        NAME_PATCH.dx,
        py,
        NAME_PATCH.dw,
        ph
      );

      let fontSize = 33;
      ctx.font = `600 ${fontSize}px "Chakra Petch", "Inter", system-ui, sans-serif`;
      while (fontSize > 20 && ctx.measureText(trimmed).width > NAME_TEXT.maxW) {
        fontSize -= 1;
        ctx.font = `600 ${fontSize}px "Chakra Petch", "Inter", system-ui, sans-serif`;
      }
      ctx.fillStyle = '#f3f7f2';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(trimmed, NAME_TEXT.cx, cy);
    }
  }, [tplImgEl, badgeImgEl, userImgEl, name, selected]);

  const handleFile = useCallback((file: File | null | undefined) => {
    setError(null);
    setStatus(null);
    if (!file) return;

    const ext = file.name.split('.').pop()?.toLowerCase() || '';
    const validExt = ['png', 'jpg', 'jpeg', 'webp'].includes(ext);
    if (!ALLOWED_MIME_TYPES.has(file.type) && !validExt) {
      setError('Invalid file type. Please upload an image file (PNG, JPG, or WEBP only).');
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }
    if (file.type && !file.type.startsWith('image/')) {
      setError('Only image files are allowed — documents, PDFs, videos, or archives cannot be used.');
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setError('Image is too large (max 10 MB). Please choose a smaller photo.');
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      setUserImgUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return url;
      });
      setUserImgName(file.name);
      setRawImgEl(img);
      setCropZoom(1);
      setCropPan({ x: 0, y: 0 });
      setCropOpen(true);
      setStatus('Adjust your crop and click Apply Crop.');
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      setError('Could not read this image. Please try a different JPG, PNG, or WEBP photo.');
      if (fileInputRef.current) fileInputRef.current.value = '';
    };
    img.src = url;
  }, []);

  const clampPan = useCallback(
    (img: HTMLImageElement, zoom: number, panX: number, panY: number) => {
      const baseScale = Math.max(PHOTO_BOX.w / img.naturalWidth, PHOTO_BOX.h / img.naturalHeight);
      const scale = baseScale * zoom;
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      const maxX = Math.max(0, (dw - PHOTO_BOX.w) / 2);
      const maxY = Math.max(0, (dh - PHOTO_BOX.h) / 2);
      return {
        x: Math.max(-maxX, Math.min(maxX, panX)),
        y: Math.max(-maxY, Math.min(maxY, panY)),
      };
    },
    []
  );

  // Render live cropper canvas inside the crop modal
  useEffect(() => {
    if (!cropOpen || !rawImgEl) return;
    const c = cropCanvasRef.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;

    const baseScale = Math.max(PHOTO_BOX.w / rawImgEl.naturalWidth, PHOTO_BOX.h / rawImgEl.naturalHeight);
    const scale = baseScale * cropZoom;
    const dw = rawImgEl.naturalWidth * scale;
    const dh = rawImgEl.naturalHeight * scale;
    const clamped = clampPan(rawImgEl, cropZoom, cropPan.x, cropPan.y);
    const dx = (PHOTO_BOX.w - dw) / 2 + clamped.x;
    const dy = (PHOTO_BOX.h - dh) / 2 + clamped.y;

    ctx.clearRect(0, 0, PHOTO_BOX.w, PHOTO_BOX.h);
    ctx.drawImage(rawImgEl, dx, dy, dw, dh);
  }, [cropOpen, rawImgEl, cropZoom, cropPan, clampPan]);

  const applyCrop = () => {
    if (!rawImgEl) return;
    const out = document.createElement('canvas');
    out.width = PHOTO_BOX.w * 2;
    out.height = PHOTO_BOX.h * 2;
    const ctx = out.getContext('2d');
    if (!ctx) return;

    const baseScale = Math.max(PHOTO_BOX.w / rawImgEl.naturalWidth, PHOTO_BOX.h / rawImgEl.naturalHeight);
    const scale = baseScale * cropZoom;
    const dw = rawImgEl.naturalWidth * scale;
    const dh = rawImgEl.naturalHeight * scale;
    const clamped = clampPan(rawImgEl, cropZoom, cropPan.x, cropPan.y);
    const dx = (PHOTO_BOX.w - dw) / 2 + clamped.x;
    const dy = (PHOTO_BOX.h - dh) / 2 + clamped.y;

    ctx.drawImage(rawImgEl, dx * 2, dy * 2, dw * 2, dh * 2);
    setUserImgEl(out);
    setCropOpen(false);
    setStatus('Cropped photo applied — preview updated.');
  };

  const clearPhoto = () => {
    if (userImgUrl) URL.revokeObjectURL(userImgUrl);
    setUserImgUrl(null);
    setUserImgName('');
    setRawImgEl(null);
    setUserImgEl(null);
    setCropOpen(false);
    setStatus(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const validateReady = (): boolean => {
    if (!name.trim()) {
      setError('Please enter your name before downloading or sharing your ID card.');
      return false;
    }
    if (!userImgEl) {
      setError('Please upload your portrait image (PNG, JPG, or WEBP) to personalize your ID card.');
      return false;
    }
    setError(null);
    return true;
  };

  const getFileName = () => {
    const cleanName = name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'operative';
    return `doomsnight-${selected.id}-${cleanName}.png`;
  };

  const handleDownload = () => {
    if (!validateReady() || !canvasRef.current) return;
    const link = document.createElement('a');
    link.download = getFileName();
    link.href = canvasRef.current.toDataURL('image/png');
    link.click();
    setStatus('ID Card downloaded! Share it on your socials and tag GDG on Campus NSEC.');
  };

  const SOCIALS = {
    x: 'https://x.com/gdgnsec',
    linkedin: 'https://www.linkedin.com/company/gdgnsec/home/',
    linkedinIndia: 'https://www.linkedin.com/company/gdgindia/',
    instagram: 'https://www.instagram.com/gdg.nsec?knvt=bGJ1emZ6d2pva2Z6',
  };

  const xShareMessage = `The grid is going dark — and I just suited up as ${selected.name} for DOOMSNIGHT 2026! ⚡\n\n7 days. 12 AI & ML challenges. Dec 14–20 with @gdgnsec.\nThe world isn't ending. It's being rebuilt.\n\nForge your Operative ID Card: https://doomsnight.gdgnsec.xyz/#id-card\n#DOOMSNIGHT #AIML #Hackathon`;
  const linkedinShareMessage = `The grid is going dark — and I just suited up as ${selected.name} for DOOMSNIGHT 2026! ⚡\n\n7 days. 12 real-world AI & ML challenges. Dec 14–20, hosted by GDG on Campus NSEC (@gdgnsec) & @gdgindia.\nThe world isn't ending. It's being rebuilt.\n\nForge your own Operative ID Card: https://doomsnight.gdgnsec.xyz/#id-card\n#DOOMSNIGHT #AIML #Hackathon`;
  const instaShareMessage = `The grid is going dark — and I just suited up as ${selected.name} for DOOMSNIGHT 2026! ⚡\n\n7 days. 12 real-world AI & ML challenges. Dec 14–20 with @gdg.nsec.\nThe world isn't ending. It's being rebuilt.\n\nForge your own Operative ID Card: https://doomsnight.gdgnsec.xyz/#id-card\n#DOOMSNIGHT #AIML #Hackathon`;
  const shareMessage = instaShareMessage;

  const handleCopyCaption = async () => {
    try {
      await navigator.clipboard.writeText(shareMessage);
      setCopied(true);
      setStatus('Caption copied with @gdg.nsec — ready to paste & tag!');
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setError('Could not copy automatically. Please copy the caption text directly.');
    }
  };

  const handleNativeOrInstagramShare = async () => {
    if (!validateReady() || !canvasRef.current) return;
    const canvas = canvasRef.current;

    canvas.toBlob(async (blob) => {
      if (!blob) return;
      const file = new File([blob], getFileName(), { type: 'image/png' });

      if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({
            title: `DOOMSNIGHT 2026 — ${selected.name}`,
            text: instaShareMessage,
            files: [file],
          });
          setStatus('Shared! Thanks for tagging @gdg.nsec.');
          return;
        } catch (err) {
          if ((err as Error)?.name === 'AbortError') return;
        }
      }

      // Fallback for desktop browsers / Instagram web: download image, copy caption, and open @gdg.nsec
      const link = document.createElement('a');
      link.download = getFileName();
      link.href = URL.createObjectURL(blob);
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 2000);
      try {
        await navigator.clipboard.writeText(instaShareMessage);
        setCopied(true);
        setTimeout(() => setCopied(false), 2400);
      } catch {
        // ignore clipboard failure
      }
      window.open(SOCIALS.instagram, '_blank', 'noopener,noreferrer');
      setStatus('ID Card downloaded, caption copied & @gdg.nsec opened — post and tag @gdg.nsec!');
    }, 'image/png');
  };

  const prepareImageForPost = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    await new Promise<void>((resolve) => {
      canvas.toBlob(async (blob) => {
        if (!blob) {
          resolve();
          return;
        }
        // Copy PNG image to clipboard so user can press Ctrl+V directly inside LinkedIn / X
        let copiedImg = false;
        try {
          if (typeof ClipboardItem !== 'undefined' && navigator.clipboard?.write) {
            await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
            copiedImg = true;
          }
        } catch {
          // ignore if browser blocks image clipboard write
        }
        // Also download PNG so it's ready in Downloads if they prefer attaching the file
        const link = document.createElement('a');
        link.download = getFileName();
        link.href = URL.createObjectURL(blob);
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 2000);
        if (!copiedImg) {
          // fallback: at least copy caption if image clipboard failed
        }
        resolve();
      }, 'image/png');
    });
  };

  const handleTwitterShare = () => {
    if (!validateReady()) return;
    void prepareImageForPost();
    const url = `https://x.com/intent/tweet?text=${encodeURIComponent(xShareMessage)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setStatus('Opened X with @gdgnsec tagged — press Ctrl+V to paste your ID Card (also saved to Downloads)!');
  };

  const handleLinkedInShare = () => {
    if (!validateReady()) return;
    void prepareImageForPost();
    const url = `https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(linkedinShareMessage)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setStatus('Opened LinkedIn — press Ctrl+V to paste your ID Card (also saved to Downloads) and tag @gdgnsec & @gdgindia!');
  };

  const isPersonalized = Boolean(name.trim() && userImgEl);

  return (
    <section className="sec idc-sec" id="id-card" data-name="Identity">
      <div className="tag">
        <span>14</span>
        <em>// operative identity</em>
      </div>
      <h2 className="h2" data-split>
        {"Forge Your "}
        <span className="o">Doom</span>
        <br />
        Pass
      </h2>
      <p className="sub" style={{ maxWidth: '58ch' }}>
        Choose your Marvel operative, upload your portrait, and generate your official DOOMSNIGHT 2026 ID card. Preview it live, download it, and share it on your socials tagging GDG on Campus NSEC.
      </p>

      <div className="idc-grid">
        <div className="idc-form">
          <div className="idc-field">
            <label className="idc-label" htmlFor="idc-name">
              <span>01 // Operative Name</span>
              <span>{name.length}/28</span>
            </label>
            <input
              id="idc-name"
              type="text"
              className="idc-input"
              placeholder="ENTER YOUR FULL NAME"
              maxLength={28}
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError(null);
              }}
              autoComplete="off"
            />
          </div>

          <div className="idc-field" ref={dropdownRef}>
            <span className="idc-label">
              <span>02 // Select Character</span>
              <span>{CHARACTERS.length} TEMPLATES</span>
            </span>
            <div className="idc-dd">
              <button
                type="button"
                className={`idc-dd-btn${dropdownOpen ? ' open' : ''}`}
                aria-haspopup="listbox"
                aria-expanded={dropdownOpen}
                onClick={() => setDropdownOpen((v) => !v)}
              >
                <span className="idc-dd-val">
                  <i className="idc-dot" style={{ background: selected.accent }} />
                  <span>{selected.name}</span>
                  <small>{selected.alias}</small>
                </span>
                <svg className="idc-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>

              {dropdownOpen && (
                <ul className="idc-dd-menu" role="listbox" aria-label="Choose your character">
                  {CHARACTERS.map((char) => {
                    const active = char.id === selected.id;
                    return (
                      <li key={char.id} role="option" aria-selected={active}>
                        <button
                          type="button"
                          className={`idc-dd-opt${active ? ' active' : ''}`}
                          onClick={() => {
                            setSelected(char);
                            setDropdownOpen(false);
                          }}
                        >
                          <span className="idc-dd-val">
                            <i className="idc-dot" style={{ background: char.accent }} />
                            <span>{char.name}</span>
                            <small>{char.alias}</small>
                          </span>
                          {active && <span className="idc-dd-tag">ACTIVE</span>}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>

          <div className="idc-field">
            <span className="idc-label">
              <span>03 // Portrait Image</span>
              <span>PNG · JPG · WEBP</span>
            </span>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp,image/jpg"
              className="idc-file-hidden"
              onChange={(e) => handleFile(e.target.files?.[0])}
            />
            <div
              className={`idc-drop${dragOver ? ' over' : ''}${userImgUrl ? ' has' : ''}`}
              role="button"
              tabIndex={0}
              onClick={() => fileInputRef.current?.click()}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  fileInputRef.current?.click();
                }
              }}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragOver(false);
                handleFile(e.dataTransfer.files?.[0]);
              }}
            >
              {userImgUrl ? (
                <div className="idc-thumb-row">
                  <img src={userImgUrl} alt="Uploaded portrait preview" className="idc-thumb" />
                  <div className="idc-thumb-meta">
                    <b>{userImgName}</b>
                    <span>Click to replace photo</span>
                  </div>
                  {rawImgEl && (
                    <button
                      type="button"
                      className="idc-re-crop"
                      onClick={(e) => {
                        e.stopPropagation();
                        setCropOpen(true);
                      }}
                    >
                      Crop
                    </button>
                  )}
                  <button
                    type="button"
                    className="idc-clear"
                    onClick={(e) => {
                      e.stopPropagation();
                      clearPhoto();
                    }}
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <div className="idc-drop-empty">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M12 16V4m0 0l-4 4m4-4l4 4M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2" />
                  </svg>
                  <b>Drop your photo here or click to browse</b>
                  <span>Images only (PNG, JPG, WEBP · max 10 MB)</span>
                </div>
              )}
            </div>
          </div>

          {error && (
            <div className="idc-alert err" role="alert">
              <span>! ERROR //</span> {error}
            </div>
          )}
          {!error && status && (
            <div className="idc-alert ok" role="status">
              <span>OK //</span> {status}
            </div>
          )}

          <div className="idc-actions">
            <button type="button" className="btn trace" data-magnetic onClick={handleDownload}>
              <span className="t">
                <b>Download ID Card</b>
                <b>Download ID Card</b>
              </span>
              <svg className="ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                <path d="M12 3v12m0 0l-5-5m5 5l5-5M5 20h14" />
              </svg>
            </button>
          </div>
        </div>

        <div className="idc-stage">
          <div className="idc-preview-head">
            <span>LIVE PREVIEW // {selected.name.toUpperCase()}</span>
            <span className={isPersonalized ? 'ready' : ''}>
              {isPersonalized ? 'PASS READY' : 'AWAITING NAME & PHOTO'}
            </span>
          </div>
          <div className="idc-preview-wrap">
            <canvas ref={canvasRef} width={CARD_W} height={CARD_H} className="idc-canvas" />
          </div>

          <div className="idc-share">
            <div className="idc-share-head">
              <span>FLEX YOUR OPERATIVE PASS // TAG GDG ON CAMPUS NSEC</span>
            </div>
            <p className="idc-msg">{shareMessage}</p>
            <div className="idc-share-btns">
              <button type="button" className="idc-sbtn primary" onClick={handleNativeOrInstagramShare}>
                Share / Instagram
              </button>
              <button type="button" className="idc-sbtn" onClick={handleLinkedInShare}>
                LinkedIn ↗
              </button>
              <button type="button" className="idc-sbtn" onClick={handleTwitterShare}>
                X / Twitter ↗
              </button>
              <button type="button" className="idc-sbtn" onClick={handleCopyCaption}>
                {copied ? 'Copied ✓' : 'Copy Caption'}
              </button>
            </div>
            <div className="idc-socials">
              <span>TAG US:</span>
              <a href={SOCIALS.instagram} target="_blank" rel="noopener noreferrer">IG @gdg.nsec ↗</a>
              <a href={SOCIALS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn @gdgnsec ↗</a>
              <a href={SOCIALS.linkedinIndia} target="_blank" rel="noopener noreferrer">LinkedIn @gdgindia ↗</a>
              <a href={SOCIALS.x} target="_blank" rel="noopener noreferrer">X @gdgnsec ↗</a>
            </div>
          </div>
        </div>
      </div>

      {cropOpen && rawImgEl && (
        <div
          className="idc-crop-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Crop portrait image"
          onClick={() => setCropOpen(false)}
        >
          <div className="idc-crop-box" onClick={(e) => e.stopPropagation()}>
            <div className="idc-crop-head">
              <span>CROP PORTRAIT // DRAG &amp; ZOOM</span>
              <button type="button" className="idc-crop-x" aria-label="Close cropper" onClick={() => setCropOpen(false)}>
                ×
              </button>
            </div>
            <div
              className="idc-crop-stage"
              onPointerDown={(e) => {
                (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
                dragStateRef.current = {
                  active: true,
                  startX: e.clientX,
                  startY: e.clientY,
                  origX: cropPan.x,
                  origY: cropPan.y,
                };
              }}
              onPointerMove={(e) => {
                if (!dragStateRef.current.active || !rawImgEl) return;
                const rect = e.currentTarget.getBoundingClientRect();
                const ratio = PHOTO_BOX.w / rect.width;
                const nx = dragStateRef.current.origX + (e.clientX - dragStateRef.current.startX) * ratio;
                const ny = dragStateRef.current.origY + (e.clientY - dragStateRef.current.startY) * ratio;
                setCropPan(clampPan(rawImgEl, cropZoom, nx, ny));
              }}
              onPointerUp={() => {
                dragStateRef.current.active = false;
              }}
              onPointerCancel={() => {
                dragStateRef.current.active = false;
              }}
              onWheel={(e) => {
                e.preventDefault();
                if (!rawImgEl) return;
                const nextZoom = Math.max(1, Math.min(3, +(cropZoom + (e.deltaY < 0 ? 0.12 : -0.12)).toFixed(2)));
                setCropZoom(nextZoom);
                setCropPan((p) => clampPan(rawImgEl, nextZoom, p.x, p.y));
              }}
            >
              <canvas ref={cropCanvasRef} width={PHOTO_BOX.w} height={PHOTO_BOX.h} className="idc-crop-canvas" />
              <div className="idc-crop-guides" aria-hidden="true" />
            </div>

            <label className="idc-crop-zoom">
              <span>ZOOM ({cropZoom.toFixed(1)}×)</span>
              <input
                type="range"
                min={1}
                max={3}
                step={0.05}
                value={cropZoom}
                onChange={(e) => {
                  const nextZoom = parseFloat(e.target.value);
                  setCropZoom(nextZoom);
                  if (rawImgEl) setCropPan((p) => clampPan(rawImgEl, nextZoom, p.x, p.y));
                }}
              />
            </label>

            <div className="idc-crop-actions">
              <button type="button" className="idc-sbtn" onClick={() => setCropOpen(false)}>
                Cancel
              </button>
              <button type="button" className="btn trace" onClick={applyCrop}>
                <span className="t">
                  <b>Apply Crop</b>
                  <b>Apply Crop</b>
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
