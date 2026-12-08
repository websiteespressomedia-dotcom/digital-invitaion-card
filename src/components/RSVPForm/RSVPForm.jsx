import { useEffect, useRef, useState } from 'react'
import { RoyalFiligreeDivider } from '../Ornaments/RoyalOrnaments.jsx'
import './RSVPForm.css'
import { calendarConfig } from '../../data/addToCalendarConfig'

const INITIAL_FORM = {
  guestName: '',
  email: '',
  attendance: 'yes',
  plusOne: 'no',
  childrenCount: '0',
  message: '',
}

/** Kalash finial + cusped Mughal arch crown (shared with the other sections). */
function JharokhaCrown() {
  return (
    <svg
      className="rsvp-section__crown"
      viewBox="0 0 220 58"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="110" cy="3" r="1.6" fill="currentColor" />
      <path
        d="M110 5C114 9 115 12 110 16C105 12 106 9 110 5Z"
        fill="currentColor"
        fillOpacity="0.35"
        stroke="currentColor"
        strokeWidth="0.9"
      />
      <path
        d="M104 18H116C117 22 114.5 25 110 25C105.5 25 103 22 104 18Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="0.9"
      />
      <circle cx="110" cy="21" r="1.4" fill="currentColor" />
      <path
        d="M14 55C30 42 48 38 64 43C74 33 92 28 110 28C128 28 146 33 156 43C172 38 190 42 206 55"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeOpacity="0.78"
        strokeLinecap="round"
      />
      <path
        d="M32 55C48 46 62 45 74 47C88 40 100 38 110 38C120 38 132 40 146 47C158 45 172 46 188 55"
        stroke="currentColor"
        strokeWidth="0.7"
        strokeDasharray="2.5 3"
        strokeOpacity="0.55"
        strokeLinecap="round"
      />
      <circle cx="64" cy="51" r="1.6" fill="currentColor" fillOpacity="0.7" />
      <circle cx="156" cy="51" r="1.6" fill="currentColor" fillOpacity="0.7" />
      <path
        d="M110 41L113 46L110 51L107 46Z"
        fill="currentColor"
        fillOpacity="0.3"
        stroke="currentColor"
        strokeWidth="0.7"
      />
    </svg>
  )
}

/** Baroque scalloped ivory cameo border + real couple portrait inside. */
function CameoPhotoCard({ src, alt }) {
  return (
    <div className="rsvp-insert rsvp-insert--photo">
      <svg className="rsvp-insert__cameo-frame" viewBox="0 0 130 162" aria-hidden="true">
        <defs>
          <linearGradient id="cameoIvoryGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fffdf9" />
            <stop offset="55%" stopColor="#efe5d6" />
            <stop offset="100%" stopColor="#e2d3bf" />
          </linearGradient>
        </defs>
        {/* Scalloped baroque cameo silhouette */}
        <path
          d="M65 3
             C74 3, 79 8, 86 10
             C94 11, 101 16, 106 23
             C113 27, 118 35, 119 44
             C124 52, 126 62, 124 72
             C127 81, 127 91, 124 100
             C126 110, 123 120, 117 127
             C116 136, 110 144, 102 147
             C96 154, 87 158, 78 157
             C72 160, 58 160, 52 157
             C43 158, 34 154, 28 147
             C20 144, 14 136, 13 127
             C7 120, 4 110, 6 100
             C3 91, 3 81, 6 72
             C4 62, 6 52, 11 44
             C12 35, 17 27, 24 23
             C29 16, 36 11, 44 10
             C51 8, 56 3, 65 3 Z"
          fill="url(#cameoIvoryGrad)"
          stroke="#d4c2aa"
          strokeWidth="1.2"
        />
        <ellipse
          cx="65"
          cy="81"
          rx="47"
          ry="61"
          fill="none"
          stroke="#ccb79a"
          strokeWidth="0.9"
        />
        <ellipse
          cx="65"
          cy="81"
          rx="43.5"
          ry="57.5"
          fill="none"
          stroke="#f8f2e8"
          strokeWidth="1.6"
        />
      </svg>
      <div className="rsvp-insert__photo-window">
        <img src={src} alt={alt} draggable="false" />
      </div>
    </div>
  )
}

/** Embossed ivory scalloped lace heart card bearing the wedding date. */
function LaceHeartCard({ dateText }) {
  return (
    <div className="rsvp-insert rsvp-insert--heart">
      <svg className="rsvp-insert__lace-svg" viewBox="0 0 180 156" aria-hidden="true">
        <defs>
          <linearGradient id="laceCreamGrad" x1="0" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor="#fffdf9" />
            <stop offset="65%" stopColor="#f6ede0" />
            <stop offset="100%" stopColor="#eadcc9" />
          </linearGradient>
        </defs>
        {/* Outer crocheted scalloped heart contour */}
        <path
          d="M90 34
             C82 18, 65 8, 46 9
             C23 11, 8 29, 9 52
             C10 85, 42 117, 90 148
             C138 117, 170 85, 171 52
             C172 29, 157 11, 134 9
             C115 8, 98 18, 90 34 Z"
          fill="url(#laceCreamGrad)"
          stroke="#dfd0bc"
          strokeWidth="4.5"
          strokeDasharray="1 5"
          strokeLinecap="round"
        />
        <path
          d="M90 35
             C82 19, 65 10, 46 11
             C24 13, 10 30, 11 52
             C12 84, 43 115, 90 145
             C137 115, 168 84, 169 52
             C170 30, 156 13, 134 11
             C115 10, 98 19, 90 35 Z"
          fill="url(#laceCreamGrad)"
          stroke="#d5c2a8"
          strokeWidth="1"
        />
        {/* Inner embroidered lace trim ring */}
        <path
          d="M90 44
             C82 29, 67 21, 50 22
             C32 23, 21 37, 22 55
             C23 82, 50 108, 90 134
             C130 108, 157 82, 158 55
             C159 37, 148 23, 130 22
             C113 21, 98 29, 90 44 Z"
          fill="none"
          stroke="#cfbda3"
          strokeWidth="1.2"
          strokeDasharray="2.2 3.2"
        />
        <path
          d="M90 49
             C83 35, 69 27, 53 28
             C37 29, 27 41, 28 57
             C29 81, 53 105, 90 128
             C127 105, 151 81, 152 57
             C153 41, 143 29, 127 28
             C111 27, 97 35, 90 49 Z"
          fill="#fffcf7"
          stroke="#e2d3be"
          strokeWidth="0.9"
        />
      </svg>
      <span className="rsvp-insert__heart-date">{dateText}</span>
    </div>
  )
}

/** Tactile embossed ivory rose/peony stem emerging on left pocket edge. */
function LeftPeonyCutout() {
  return (
    <svg className="rsvp-insert rsvp-insert--peony" viewBox="0 0 88 122" aria-hidden="true">
      <defs>
        <linearGradient id="peonyCream" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fffef9" />
          <stop offset="60%" stopColor="#efe4d4" />
          <stop offset="100%" stopColor="#dac8b0" />
        </linearGradient>
      </defs>
      {/* White paper die-cut backing */}
      <g fill="#fdf8ef" stroke="#d5c2a8" strokeWidth="1.2">
        <path d="M40 62 C25 60 15 44 19 29 C22 15 36 8 49 11 C64 11 76 23 76 38 C76 53 63 63 48 63 L55 112 L47 114 L42 78 L27 72 L30 64 Z" />
      </g>
      {/* Embossed sculpted petals */}
      <g fill="url(#peonyCream)" stroke="#ccb69b" strokeWidth="0.95" strokeLinejoin="round">
        <path d="M46 37 C36 22 44 10 53 15 C61 19 57 32 46 37 Z" />
        <path d="M46 37 C28 28 24 14 36 13 C46 13 49 27 46 37 Z" />
        <path d="M46 37 C23 41 18 26 28 21 C38 17 44 28 46 37 Z" />
        <path d="M46 37 C24 55 16 44 23 36 C30 28 41 32 46 37 Z" />
        <path d="M46 37 C39 59 26 57 29 45 C32 36 42 36 46 37 Z" />
        <path d="M46 37 C58 58 43 63 39 50 C36 41 42 38 46 37 Z" />
        <path d="M46 37 C72 52 67 60 55 56 C46 53 45 43 46 37 Z" />
        <path d="M46 37 C74 39 74 25 62 24 C51 24 47 32 46 37 Z" />
        <circle cx="46" cy="36" r="7.5" fill="#f7ecdc" stroke="#c7b092" />
        <path d="M43 34 C45 31 48 31 50 34 C49 38 44 38 43 34 Z" fill="#ead8be" />
        {/* Stem & leaf */}
        <path d="M46 58 L51 111" strokeWidth="2.2" stroke="#d5c1a6" fill="none" />
        <path d="M46 74 C36 67 27 68 25 76 C33 80 41 79 46 74 Z" />
      </g>
    </svg>
  )
}

/** Cascading white calla lilies, orchids & hanging sage foliage on right side. */
function RightBridalBouquet() {
  return (
    <svg className="rsvp-envelope__bouquet" viewBox="0 0 130 230" aria-hidden="true">
      <defs>
        <linearGradient id="lilyWhite" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="70%" stopColor="#f2eee6" />
          <stop offset="100%" stopColor="#d7d2c6" />
        </linearGradient>
        <linearGradient id="sageLeaf" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#94a36d" />
          <stop offset="100%" stopColor="#657343" />
        </linearGradient>
      </defs>

      {/* Trailing sage green amaranthus stems */}
      <g fill="#7d8c57" opacity="0.92">
        <path d="M62 118 C64 152 60 184 63 220" stroke="#768452" strokeWidth="1.6" fill="none" />
        <path d="M76 122 C82 158 79 192 84 226" stroke="#707f4c" strokeWidth="1.5" fill="none" />
        <path d="M90 116 C97 148 94 178 99 208" stroke="#859460" strokeWidth="1.3" fill="none" />
        {[128, 140, 152, 164, 176, 188, 200, 212].map((y, idx) => (
          <g key={y}>
            <circle cx={62 + (idx % 2) * 3} cy={y} r="3.4" />
            <circle cx={59 + (idx % 2) * 2} cy={y + 4} r="2.7" fill="#95a36f" />
            <circle cx={78 + (idx % 3) * 2} cy={y + 3} r="3.5" fill="#6f7e4b" />
            {idx < 6 && <circle cx={93 + (idx % 2) * 3} cy={y - 2} r="2.9" fill="#8d9b67" />}
          </g>
        ))}
      </g>

      {/* Stems behind flowers */}
      <path d="M52 54 L63 116 M74 42 L74 114 M96 46 L81 114" stroke="#7c8b55" strokeWidth="2.4" fill="none" />

      {/* Green anthurium leaves */}
      <path
        d="M34 62 C18 65 14 87 29 98 C44 106 59 95 54 78 C51 67 43 60 34 62 Z"
        fill="url(#sageLeaf)"
        stroke="#59663a"
        strokeWidth="0.9"
      />
      <path d="M36 66 C39 78 40 88 37 97" stroke="#b6c28f" strokeWidth="0.8" fill="none" />
      <path
        d="M98 70 C85 71 78 86 86 98 C96 111 116 106 118 90 C119 77 109 69 98 70 Z"
        fill="url(#sageLeaf)"
        stroke="#59663a"
        strokeWidth="0.9"
      />

      {/* Tall Calla Lilies */}
      <g fill="url(#lilyWhite)" stroke="#d1c9bc" strokeWidth="0.8">
        <path d="M40 24 C34 15 47 14 60 22 C66 27 59 49 52 56 C46 47 44 33 40 24 Z" />
        <path d="M64 10 C67 2 85 4 86 15 C87 28 79 44 73 48 C68 38 62 20 64 10 Z" />
        <path d="M88 18 C96 9 111 14 108 26 C105 37 96 48 90 52 C88 41 83 26 88 18 Z" />
      </g>
      <path d="M51 24 L52 38 M74 14 L73 30 M96 21 L92 36" stroke="#dfc77c" strokeWidth="2" strokeLinecap="round" />

      {/* White Phalaenopsis Orchid cluster */}
      <g>
        {[
          { cx: 58, cy: 96, s: 1 },
          { cx: 78, cy: 92, s: 0.92 },
          { cx: 68, cy: 114, s: 0.96 },
          { cx: 46, cy: 112, s: 0.84 },
        ].map((f, i) => (
          <g key={i} transform={`translate(${f.cx}, ${f.cy}) scale(${f.s})`}>
            <ellipse cx="0" cy="-10" rx="7" ry="9" fill="url(#lilyWhite)" stroke="#ded6c9" strokeWidth="0.7" />
            <ellipse cx="-10" cy="-1" rx="9" ry="7" fill="url(#lilyWhite)" stroke="#ded6c9" strokeWidth="0.7" />
            <ellipse cx="10" cy="-1" rx="9" ry="7" fill="url(#lilyWhite)" stroke="#ded6c9" strokeWidth="0.7" />
            <ellipse cx="-6" cy="9" rx="7" ry="8" fill="#faf6ef" stroke="#ded6c9" strokeWidth="0.7" />
            <ellipse cx="6" cy="9" rx="7" ry="8" fill="#faf6ef" stroke="#ded6c9" strokeWidth="0.7" />
            <circle cx="0" cy="1" r="3.4" fill="#ecd59a" />
            <circle cx="0" cy="1" r="1.4" fill="#c79e54" />
          </g>
        ))}
      </g>
    </svg>
  )
}

/** Sculpted organic ivory wax cameo seal with uneven poured rim & embossed botanical motif. */
function WaxCameoSeal() {
  return (
    <svg className="rsvp-envelope__seal-svg" viewBox="0 0 46 56" aria-hidden="true">
      <defs>
        <radialGradient id="waxPoolOuter" cx="38%" cy="30%" r="68%">
          <stop offset="0%" stopColor="#fffef8" />
          <stop offset="52%" stopColor="#ede0cb" />
          <stop offset="86%" stopColor="#d7c2a5" />
          <stop offset="100%" stopColor="#bda484" />
        </radialGradient>
        <radialGradient id="waxDishInner" cx="55%" cy="62%" r="62%">
          <stop offset="0%" stopColor="#f8efe0" />
          <stop offset="72%" stopColor="#e5d5bc" />
          <stop offset="100%" stopColor="#cfb99b" />
        </radialGradient>
      </defs>
      {/* Natural organic poured wax perimeter */}
      <path
        d="M23 2.5
           C31 2.2, 37.5 6.5, 41 13.5
           C44 20, 44.5 29, 41.8 36.5
           C39.2 44, 33 52, 23.5 53
           C14 53.5, 6.5 47.5, 3.8 39
           C1.4 31, 1.8 20.5, 5.2 13.2
           C8.8 6, 15.2 2.8, 23 2.5 Z"
        fill="url(#waxPoolOuter)"
        stroke="#b89f7e"
        strokeWidth="0.9"
      />
      {/* Specular wax rim highlight */}
      <path
        d="M8.5 14 C12 7.5, 19.5 5.2, 27 6.2"
        fill="none"
        stroke="rgba(255, 255, 255, 0.72)"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Recessed stamped oval dish */}
      <ellipse
        cx="23"
        cy="28"
        rx="14"
        ry="18.5"
        fill="url(#waxDishInner)"
        stroke="#bba181"
        strokeWidth="0.9"
      />
      <ellipse
        cx="23"
        cy="28"
        rx="11.8"
        ry="16"
        fill="none"
        stroke="rgba(255, 252, 245, 0.52)"
        strokeWidth="0.7"
      />
      {/* Delicate embossed rose stem */}
      <path d="M23 39 C23 31 23 24 24 17" stroke="#9e8260" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      <path d="M24 17 C20 13 21 10 24 11 C27 10 28 13 24 17 Z" fill="#efe2cd" stroke="#9b7f5d" strokeWidth="0.85" />
      <path d="M23 29 C18 26 16 28 17 32 C20 32 22 31 23 29 Z" fill="#efe2cd" stroke="#9b7f5d" strokeWidth="0.75" />
      <path d="M23 26 C28 23 30 25 29 29 C26 29 24 28 23 26 Z" fill="#efe2cd" stroke="#9b7f5d" strokeWidth="0.75" />
    </svg>
  )
}

/** Ornate sculpted #785237 Mughal flap with champagne-gold foil filigree & cotton grain. */
function OrnateClosedFlapFace() {
  return (
    <svg
      className="rsvp-envelope__flap-svg"
      viewBox="0 0 268 96"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="bronzeFlapSurface" x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor="#865d3f" />
          <stop offset="48%" stopColor="#785237" />
          <stop offset="100%" stopColor="#68452c" />
        </linearGradient>
        <linearGradient id="flapGoldFoil" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f3dfb6" />
          <stop offset="42%" stopColor="#c79a55" />
          <stop offset="68%" stopColor="#faebc9" />
          <stop offset="100%" stopColor="#b48341" />
        </linearGradient>
        <filter id="flapCottonGrain" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" result="noise" />
          <feColorMatrix type="saturate" values="0" in="noise" result="gray" />
          <feComponentTransfer in="gray" result="soft">
            <feFuncA type="linear" slope="0.06" />
          </feComponentTransfer>
        </filter>
      </defs>

      {/* Scalloped Mughal V-flap contour */}
      <path
        d="M0 0 H268 V12
           C252 17, 250 28, 236 33
           C222 38, 218 48, 204 53
           C190 58, 184 67, 170 72
           C156 76, 146 82, 134 94
           C122 82, 112 76, 98 72
           C84 67, 78 58, 64 53
           C50 48, 46 38, 32 33
           C18 28, 16 17, 0 12 Z"
        fill="url(#bronzeFlapSurface)"
      />

      {/* Organic handmade paper grain overlay */}
      <path
        d="M0 0 H268 V12 C252 17, 250 28, 236 33 C222 38, 218 48, 204 53 C190 58, 184 67, 170 72 C156 76, 146 82, 134 94 C122 82, 112 76, 98 72 C84 67, 78 58, 64 53 C50 48, 46 38, 32 33 C18 28, 16 17, 0 12 Z"
        filter="url(#flapCottonGrain)"
        opacity="0.7"
      />

      {/* Top edge subtle specular highlight */}
      <line x1="1" y1="0.8" x2="267" y2="0.8" stroke="rgba(255, 240, 218, 0.28)" strokeWidth="1" />

      {/* Outer metallic gold foil edge piping along the scalloped contour */}
      <path
        d="M0.8 11.8
           C16 16.8, 18 27.6, 32 32.5
           C46 37.5, 50 47.4, 64 52.4
           C78 57.4, 84 66.4, 98 71.4
           C112 75.5, 122 81.5, 134 93
           C146 81.5, 156 75.5, 170 71.4
           C184 66.4, 190 57.4, 204 52.4
           C218 47.4, 222 37.5, 236 32.5
           C250 27.6, 252 16.8, 267.2 11.8"
        fill="none"
        stroke="url(#flapGoldFoil)"
        strokeWidth="1.25"
        strokeOpacity="0.85"
      />

      {/* Inset fine foil border */}
      <path
        d="M9 5 H259 V11
           C245 16, 243 25, 230 29
           C217 34, 213 43, 200 47
           C187 52, 181 60, 167 64
           C154 68, 144 74, 134 83
           C124 74, 114 68, 101 64
           C87 60, 81 52, 68 47
           C55 43, 51 34, 38 29
           C25 25, 23 16, 9 11 Z"
        fill="none"
        stroke="url(#flapGoldFoil)"
        strokeWidth="0.7"
        strokeOpacity="0.62"
      />

      {/* Symmetrical gold embossed botanical scrollwork along top of the flap */}
      <g fill="none" stroke="url(#flapGoldFoil)" strokeWidth="0.95" strokeLinecap="round" strokeOpacity="0.78">
        {/* Center regal crest */}
        <path d="M134 11 C138 17, 138 23, 134 29 C130 23, 130 17, 134 11 Z" fill="rgba(243, 223, 182, 0.14)" />
        <path d="M124 19 C129 14, 131 15, 134 21 C137 15, 139 14, 144 19" />
        {/* Left flourishes */}
        <path d="M122 25 C110 18, 98 20, 92 29 C101 31, 112 29, 122 25 Z" />
        <path d="M84 27 C72 18, 59 19, 51 28 C61 32, 73 31, 84 27 Z" />
        <path d="M44 23 C35 16, 25 16, 19 22 C27 26, 36 26, 44 23 Z" />
        {/* Right flourishes */}
        <path d="M146 25 C158 18, 170 20, 176 29 C167 31, 156 29, 146 25 Z" />
        <path d="M184 27 C196 18, 209 19, 217 28 C207 32, 195 31, 184 27 Z" />
        <path d="M224 23 C233 16, 243 16, 249 22 C241 26, 232 26, 224 23 Z" />
      </g>

      {/* Subtle gold accents */}
      <g fill="#efd9ab" opacity="0.75">
        <circle cx="134" cy="34" r="1.4" />
        <circle cx="88" cy="37" r="1.2" />
        <circle cx="180" cy="37" r="1.2" />
        <circle cx="51" cy="36" r="1.1" />
        <circle cx="217" cy="36" r="1.1" />
      </g>
    </svg>
  )
}

/** Delicate gold seam trim & corner filigree over the closed pocket folds. */
function EnvelopePocketOverlay() {
  return (
    <svg
      className="rsvp-envelope__pocket-ornaments"
      viewBox="0 0 268 162"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {/* Soft V-seam fold highlights & hairline gold piping */}
      <path d="M1 1 L134 97 L267 1" fill="none" stroke="rgba(241, 217, 172, 0.36)" strokeWidth="0.9" />
      <path d="M1 161 L118 85 M267 161 L150 85" fill="none" stroke="rgba(241, 217, 172, 0.28)" strokeWidth="0.85" />

      {/* Outer thin bronze-gold pocket frame */}
      <rect x="6" y="6" width="256" height="150" rx="2" fill="none" stroke="rgba(236, 212, 165, 0.24)" strokeWidth="0.8" />

      {/* Delicate bottom corner brackets */}
      <g fill="none" stroke="rgba(241, 217, 172, 0.55)" strokeWidth="0.9">
        <path d="M10 136 V152 H26" />
        <path d="M258 136 V152 H242" />
        <circle cx="15" cy="147" r="1.3" fill="rgba(241, 217, 172, 0.55)" />
        <circle cx="253" cy="147" r="1.3" fill="rgba(241, 217, 172, 0.55)" />
      </g>
    </svg>
  )
}


const GATE_VIDEO_SRC = '/videos/open%20gate.mp4#t=0.001'

function GateTransition({ onComplete }) {
  const videoRef = useRef(null)
  const endedRef = useRef(false)
  const isActiveRef = useRef(false)
  const fadeTimerRef = useRef(null)
  const onCompleteRef = useRef(onComplete)
  const [isFading, setIsFading] = useState(false)

  useEffect(() => {
    onCompleteRef.current = onComplete
  }, [onComplete])

  const finishGate = () => {
    if (endedRef.current) return
    endedRef.current = true

    setIsFading(true)
    fadeTimerRef.current = window.setTimeout(() => {
      onCompleteRef.current?.()
    }, 700)
  }

  useEffect(() => {
    isActiveRef.current = true
    const video = videoRef.current
    if (!video) {
      finishGate()
      return undefined
    }

    video.currentTime = 0
    video.muted = true

    const playPromise = video.play()
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch((error) => {
        if (!isActiveRef.current || error?.name === 'AbortError') return
        finishGate()
      })
    }

    return () => {
      isActiveRef.current = false
      if (fadeTimerRef.current !== null) {
        window.clearTimeout(fadeTimerRef.current)
        fadeTimerRef.current = null
      }
    }
  }, [])

  // Block scrolling, pausing, or context menu interactions while the gate video plays.
  const absorbInteraction = (event) => {
    if (event.cancelable) {
      event.preventDefault()
    }
    event.stopPropagation()
  }

  return (
    <div
      className={`rsvp-gate-scene ${isFading ? 'is-fading' : ''}`}
      onWheel={absorbInteraction}
      onTouchMove={absorbInteraction}
      onContextMenu={absorbInteraction}
    >
      <video
        ref={videoRef}
        className="rsvp-gate-scene__video"
        src={GATE_VIDEO_SRC}
        autoPlay
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        controlsList="nodownload noplaybackrate noremoteplayback"
        onEnded={finishGate}
        onError={finishGate}
        aria-hidden="true"
      />
    </div>
  )
}

function ThankYouPage({
  attendance,
  coupleNames,
  eventDate,
  onAddToCalendar,
  onViewOnMap,
}) {
  return (
    <div className="rsvp-welcome-page" role="status">
      <div className="rsvp-welcome-page__frame">
        <img
          className="rsvp-welcome-page__frame-img"
          src="/images/gallery/thank-you-frame.png"
          alt=""
          aria-hidden="true"
          draggable="false"
        />

        <div className="rsvp-welcome-page__content">
          <div className="rsvp-welcome-page__crest rsvp-royal-reveal rsvp-royal-reveal--1">
            <JharokhaCrown />
          </div>

          <p className="rsvp-welcome-page__eyebrow rsvp-royal-reveal rsvp-royal-reveal--2">
            <i aria-hidden="true" />
            <span>WITH HEARTFELT THANKS</span>
            <i aria-hidden="true" />
          </p>

          <h2 className="rsvp-welcome-page__title rsvp-royal-reveal rsvp-royal-reveal--3">
            Thank You
          </h2>

          <p className="rsvp-welcome-page__message rsvp-royal-reveal rsvp-royal-reveal--4">
            {attendance === 'yes'
              ? 'We are delighted that you will be celebrating with us.'
              : 'Thank you for letting us know. You will be deeply missed.'}
          </p>

          <div className="rsvp-welcome-page__divider rsvp-royal-reveal rsvp-royal-reveal--5">
            <RoyalFiligreeDivider />
          </div>

          <p className="rsvp-welcome-page__date rsvp-royal-reveal rsvp-royal-reveal--6">
            {eventDate}
          </p>

          <h3 className="rsvp-welcome-page__names rsvp-royal-reveal rsvp-royal-reveal--7">
            {coupleNames}
          </h3>

          <div className="rsvp-welcome-page__actions rsvp-royal-reveal rsvp-royal-reveal--8">
            <button
              type="button"
              className="rsvp-welcome-page__button rsvp-welcome-page__button--primary"
              onClick={onAddToCalendar}
            >
              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <rect x="3" y="4.5" width="14" height="13" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
                <path d="M6.5 2.5V6M13.5 2.5V6M3 8H17" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                <path d="M10 10.5V15M7.5 13H12.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
              <span>Add to Calendar</span>
            </button>

            <button
              type="button"
              className="rsvp-welcome-page__button rsvp-welcome-page__button--secondary"
              onClick={onViewOnMap}
            >
              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M16 8.2C16 12.7 10 18 10 18S4 12.7 4 8.2a6 6 0 1 1 12 0Z" stroke="currentColor" strokeWidth="1.3" />
                <circle cx="10" cy="8" r="2" stroke="currentColor" strokeWidth="1.3" />
              </svg>
              <span>View on Map</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function RSVPForm({
  onSubmit,
  replyBy = 'May 1, 2027',
  coupleNames,
}) {
  const [isOpen, setIsOpen] = useState(false)
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [screen, setScreen] = useState('form')
  const sectionRef = useRef(null)

  const displayNames =
    coupleNames ||
    calendarConfig.coupleNames ||
    calendarConfig.title?.replace(/['’]s Wedding.*$/i, '') ||
    'The Happy Couple'

  const dottedDate = (() => {
    const raw = calendarConfig.startDateTime?.split('T')[0]
    if (!raw) return '19.09.2026'
    const [yyyy, mm, dd] = raw.split('-')
    return yyyy && mm && dd ? `${dd}.${mm}.${yyyy}` : '19.09.2026'
  })()

  const [firstPartner, secondPartner] = displayNames.split(/\s*&\s*/i)

  const eventDateLabel = calendarConfig.dateLabel || 'Your wedding day'
  const venueAddress =
    calendarConfig.venueAddress ||
    calendarConfig.venueName ||
    'Wedding venue'

  const formatCalendarDate = (value) => {
    if (!value) return ''
    // Google Calendar local date-time format, paired with the configured timezone.
    return value.replace(/[-:]/g, '').replace(/\.\d{1,3}$/, '')
  }

  const handleAddToCalendar = () => {
    const startDate = formatCalendarDate(calendarConfig.startDateTime)
    const endDate = formatCalendarDate(calendarConfig.endDateTime)

    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: calendarConfig.title || `${displayNames} Wedding`,
      details:
        calendarConfig.description ||
        `We look forward to celebrating with you at ${venueAddress}.`,
      location: venueAddress,
    })

    if (startDate && endDate) {
      params.set('dates', `${startDate}/${endDate}`)
    }
    if (calendarConfig.timeZone) {
      params.set('ctz', calendarConfig.timeZone)
    }

    window.open(
      `https://calendar.google.com/calendar/render?${params.toString()}`,
      '_blank',
      'noopener,noreferrer',
    )
  }

  const handleViewOnMap = () => {
    const mapQuery = encodeURIComponent(venueAddress)
    window.open(
      `https://www.google.com/maps/search/?api=1&query=${mapQuery}`,
      '_blank',
      'noopener,noreferrer',
    )
  }

  useEffect(() => {
    if (!isOpen) return undefined

    const handleEscape = (event) => {
      if (event.key === 'Escape' && !isSubmitting) {
        setIsOpen(false)
      }
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [isOpen, isSubmitting])

  useEffect(() => {
    if (screen !== 'gate') return undefined

    const section = sectionRef.current
    section?.scrollIntoView({ behavior: 'smooth', block: 'center' })

    const scrollContainer = section?.closest('.invitation-page--opened')
    if (!scrollContainer) return undefined

    const prevOverflowY = scrollContainer.style.overflowY
    const prevTouchAction = scrollContainer.style.touchAction
    scrollContainer.style.overflowY = 'hidden'
    scrollContainer.style.touchAction = 'none'

    return () => {
      scrollContainer.style.overflowY = prevOverflowY
      scrollContainer.style.touchAction = prevTouchAction
    }
  }, [screen])

  const updateField = (field, value) => {
    setFormData((current) => ({
      ...current,
      [field]: value,
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitError('')

    const plusOneCount =
      formData.attendance === 'yes' && formData.plusOne === 'yes' ? 1 : 0
    const childrenCount =
      formData.attendance === 'yes' ? Number(formData.childrenCount) : 0

    const response = {
      ...formData,
      plusOne: formData.attendance === 'yes' && formData.plusOne === 'yes',
      childrenCount,
      guestCount:
        formData.attendance === 'yes'
          ? 1 + plusOneCount + childrenCount
          : 0,
    }

    try {
      setIsSubmitting(true)

      // Connect this callback to Google Sheets, email, or your backend later.
      if (typeof onSubmit === 'function') {
        await onSubmit(response)
      }

      // Replace the form with the gate-opening video before revealing the Thank You page.
      setScreen('gate')
    } catch (error) {
      console.error('RSVP submission failed:', error)
      setSubmitError(
        'We could not submit your response. Please try again.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleClose = () => {
    if (!isSubmitting) setIsOpen(false)
  }

  return (
    <section
      ref={sectionRef}
      className={`rsvp-section ${isOpen ? 'is-open' : ''} rsvp-section--${screen}`}
      aria-label="Wedding RSVP"
    >
      {screen === 'gate' ? (
        <GateTransition onComplete={() => setScreen('welcome')} />
      ) : screen === 'welcome' ? (
        <ThankYouPage
          attendance={formData.attendance}
          coupleNames={displayNames}
          eventDate={eventDateLabel}
          onAddToCalendar={handleAddToCalendar}
          onViewOnMap={handleViewOnMap}
        />
      ) : (
        <>
          <div className="rsvp-section__pearl-edge" aria-hidden="true" />

          <header className="rsvp-section__header">
            <div className="rsvp-section__crest">
              <JharokhaCrown />
            </div>

            <p className="rsvp-section__eyebrow">
              <i aria-hidden="true" />
              KINDLY REPLY
              <i aria-hidden="true" />
            </p>

            <h2 className="rsvp-section__title">RSVP</h2>

            <p className="rsvp-section__intro">
              Nothing would make us happier than celebrating this day
              surrounded by our favourite people. Please let us know
              whether you&apos;ll be able to join us by{' '}
              <strong>{replyBy}.</strong>
            </p>
          </header>

          <div className="rsvp-stage">
        <div
          className={`rsvp-envelope ${isOpen ? 'is-open' : ''}`}
          aria-hidden="true"
        >
          <div className="rsvp-envelope__back" />

          {/* Keepsake cards & florals that rise slowly out from inside the open envelope */}
          <div className="rsvp-envelope__inserts">
            <div className="rsvp-insert rsvp-insert--save">
              <div className="rsvp-insert__save-inner">
                <span className="rsvp-insert__save-eyebrow">SAVE THE DATE</span>
                <p className="rsvp-insert__save-names">
                  <span>{firstPartner || displayNames}</span>
                  {secondPartner && (
                    <>
                      <span className="rsvp-insert__save-amp">&amp;</span>
                      <span>{secondPartner}</span>
                    </>
                  )}
                </p>
              </div>
            </div>

            <CameoPhotoCard
              src="/images/gallery/couple-2.jpg"
              alt="Couple portrait"
            />

            <LeftPeonyCutout />
            <LaceHeartCard dateText={dottedDate} />
          </div>

          <div className="rsvp-envelope__left-fold" />
          <div className="rsvp-envelope__right-fold" />
          <div className="rsvp-envelope__bottom-fold" />
          <EnvelopePocketOverlay />

          <div className="rsvp-envelope__seal">
            <WaxCameoSeal />
          </div>

          <RightBridalBouquet />

          <div className="rsvp-envelope__flap">
            <div className="rsvp-envelope__flap-front">
              <OrnateClosedFlapFace />
            </div>
            <div className="rsvp-envelope__flap-back" />
          </div>
        </div>

        {!isOpen && (
          <button
            type="button"
            className="rsvp-envelope-trigger"
            onClick={() => setIsOpen(true)}
            aria-label="Open the RSVP envelope"
          >
            <span className="rsvp-envelope-trigger__sr">
              Open RSVP envelope
            </span>
          </button>
        )}

        {!isOpen && (
          <p className="rsvp-envelope-hint">
            TAP TO OPEN
          </p>
        )}
      </div>

      <div
        className={`rsvp-form-reveal ${isOpen ? 'is-visible' : ''}`}
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        {isOpen && (
          <button
            type="button"
            className="rsvp-form-close"
            onClick={handleClose}
            disabled={isSubmitting}
            aria-label="Close RSVP form"
          >
            CLOSE <span>×</span>
          </button>
        )}

        <form className="rsvp-form" onSubmit={handleSubmit}>
            <div className="rsvp-form__heading rsvp-reveal-item">
              <span className="rsvp-form__eyebrow">KINDLY REPLY</span>
              <p className="rsvp-form__welcome">
                We look forward to celebrating with you.
              </p>
            </div>

            <label className="rsvp-field rsvp-reveal-item">
              <span>YOUR NAME</span>
              <input
                type="text"
                name="guestName"
                autoComplete="name"
                placeholder="Your full name"
                value={formData.guestName}
                onChange={(event) =>
                  updateField('guestName', event.target.value)
                }
                required
              />
            </label>

            <fieldset className="rsvp-choice-group rsvp-reveal-item">
              <legend>WILL YOU BE ATTENDING?</legend>

              <label className="rsvp-choice">
                <input
                  type="radio"
                  name="attendance"
                  value="yes"
                  checked={formData.attendance === 'yes'}
                  onChange={() => updateField('attendance', 'yes')}
                />
                <span className="rsvp-choice__dot" />
                <span>Joyfully accepts</span>
              </label>

              <label className="rsvp-choice">
                <input
                  type="radio"
                  name="attendance"
                  value="no"
                  checked={formData.attendance === 'no'}
                  onChange={() => updateField('attendance', 'no')}
                />
                <span className="rsvp-choice__dot" />
                <span>Regretfully declines</span>
              </label>
            </fieldset>

            {formData.attendance === 'yes' && (
              <>
                <fieldset className="rsvp-choice-group rsvp-reveal-item">
                  <legend>WILL YOU BE BRINGING A +1?</legend>

                  <label className="rsvp-choice">
                    <input
                      type="radio"
                      name="plusOne"
                      value="yes"
                      checked={formData.plusOne === 'yes'}
                      onChange={() => updateField('plusOne', 'yes')}
                    />
                    <span className="rsvp-choice__dot" />
                    <span>Yes, with pleasure</span>
                  </label>

                  <label className="rsvp-choice">
                    <input
                      type="radio"
                      name="plusOne"
                      value="no"
                      checked={formData.plusOne === 'no'}
                      onChange={() => updateField('plusOne', 'no')}
                    />
                    <span className="rsvp-choice__dot" />
                    <span>Just me</span>
                  </label>
                </fieldset>

                <label className="rsvp-field rsvp-reveal-item">
                  <span>CHILDREN</span>
                  <select
                    name="childrenCount"
                    value={formData.childrenCount}
                    onChange={(event) =>
                      updateField('childrenCount', event.target.value)
                    }
                  >
                    <option value="0">No children</option>
                    <option value="1">1 child</option>
                    <option value="2">2 children</option>
                    <option value="3">3 children</option>
                    <option value="4">4 children</option>
                  </select>
                </label>
              </>
            )}

            <label className="rsvp-field rsvp-reveal-item">
              <span>A NOTE FOR US <i>(OPTIONAL)</i></span>
              <textarea
                name="message"
                rows="2"
                placeholder="Dietary needs or a little message..."
                value={formData.message}
                onChange={(event) =>
                  updateField('message', event.target.value)
                }
              />
            </label>

            {submitError && (
              <p className="rsvp-form__error" role="alert">
                {submitError}
              </p>
            )}

            <button
              className="rsvp-submit rsvp-reveal-item"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'SENDING YOUR REPLY…' : 'SEND YOUR RSVP'}
              <span aria-hidden="true">✦</span>
            </button>

            <div className="rsvp-form__divider rsvp-reveal-item" aria-hidden="true">
              <RoyalFiligreeDivider />
            </div>

            <p className="rsvp-form__footer rsvp-reveal-item">
              WITH LOVE &amp; WARMEST WISHES <span aria-hidden="true">✦</span>
            </p>
          </form>
        </div>
        </>
      )}
    </section>
  )
}

export default RSVPForm
