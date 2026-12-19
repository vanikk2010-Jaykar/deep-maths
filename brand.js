'use strict';
/* =====================================================================
   Deep Maths brand: the DM logo and the small circle motif.
   LOGO_MARK(): the D with the M cut into it and the marigold dot
     (a child with arms raised, a sprout, an open book).
   MOTIF(): the first Deep Maths logo — a circle, its centre and a radius —
     used as a small repeating detail (bullets, footer, page markers).
   Colours are the brand colours; on dark backgrounds pass dark=true.
   ===================================================================== */
const LOGO_MARK=(dark,label)=>`<svg viewBox="0 0 100 100" ${label?'role="img" aria-label="Deep Maths"':'aria-hidden="true"'} class="dm-mark">
 <path fill="${dark?'#FFFFFF':'#2A2433'}" d="M17 10H46A40 40 0 0 1 46 90H17A3 3 0 0 1 14 87V13A3 3 0 0 1 17 10Z"/>
 <path fill="${dark?'#2A2433':'#FFFFFF'}" d="M24 72V33C36.5 35 46.5 47 48.2 70H45.8C44.6 58 40 52 33 48.5V72Z M70 72V33C57.5 35 47.5 47 45.8 70H48.2C49.4 58 54 52 61 48.5V72Z"/>
 <circle cx="47" cy="37" r="5.6" fill="#D4A02A"/></svg>`;
const MOTIF=(ink)=>`<svg viewBox="0 0 40 40" aria-hidden="true" class="dm-motif"><circle cx="20" cy="20" r="14" fill="none" stroke="${ink||'currentColor'}" stroke-width="2.6"/><path d="M20 20L31.5 12" stroke="#B5414F" stroke-width="3" stroke-linecap="round"/><circle cx="20" cy="20" r="3" fill="#D4A02A"/></svg>`;
/* the brand line used in page headers */
const BRAND=(dark)=>`${LOGO_MARK(dark)}<span class="dm-name"><b>Deep Maths</b><small>Strong basics · Deep thinking</small></span>`;
window.LOGO_MARK=LOGO_MARK;window.MOTIF=MOTIF;window.BRAND=BRAND;
