import React from "react";

// The view in the emblem: a low sun, the citadel of Mohenjo-daro and the Indus.
// Every shape carries its own colour, so nothing here depends on the stylesheet.
export function Horizon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 1440 320" preserveAspectRatio="xMidYMax slice" fill="none" className="horizon">
      <defs>
        <radialGradient id="horizon-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff3cf" />
          <stop offset="0.72" stopColor="#fbdc98" />
          <stop offset="1" stopColor="#f3c26a" />
        </radialGradient>
        <linearGradient id="horizon-citadel" x1="0" y1="70" x2="0" y2="235" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#8f6231" />
          <stop offset="1" stopColor="#c4934f" />
        </linearGradient>
        <linearGradient id="horizon-dune" x1="0" y1="190" x2="0" y2="300" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#dfb873" />
          <stop offset="1" stopColor="#f3dfb4" />
        </linearGradient>
        <linearGradient id="horizon-river" x1="0" y1="218" x2="0" y2="322" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#f8e4a2" />
          <stop offset="0.22" stopColor="#b5cdbd" />
          <stop offset="0.6" stopColor="#5a9fa9" />
          <stop offset="1" stopColor="#cfdccd" />
        </linearGradient>
      </defs>
      <circle cx="905" cy="128" r="82" fill="url(#horizon-sun)" />
      <path d="M0 208 C 180 176 330 196 500 186 S 760 172 940 182 1240 160 1440 186 V320 H0 Z" fill="#b07c3d" fillOpacity="0.55" />
      <path
        d="M640 236 V206 H672 V196 H704 V180 H742 V168 H776 V150 H812 V136 H846 V120 H872 V106 H886 C 888 86 924 86 926 106 H940 V120 H968 V134 H1002 V148 H1030 V164 H1068 V176 H1104 V192 H1142 V204 H1180 V236 Z"
        fill="url(#horizon-citadel)"
      />
      <path d="M926 106 H940 V120 H968 V134 H1002 V148 H1030 V164 H1068 V176 H1104 V192 H1142 V204 H1180 V236 H926 Z" fill="#6b451f" fillOpacity="0.14" />
      <path d="M704 206 H1104 M776 176 H1034 M846 148 H966" stroke="#6b451f" strokeOpacity="0.22" strokeWidth="1.5" />
      <path d="M0 238 C 200 206 420 226 640 220 S 1050 204 1440 230 V320 H0 Z" fill="url(#horizon-dune)" />
      <path d="M902 218 C 880 228 806 230 796 241 C 786 253 900 254 898 268 C 896 284 690 286 610 322 H800 C 850 300 950 296 948 268 C 946 248 822 250 826 241 C 830 233 896 230 908 218 Z" fill="url(#horizon-river)" />
      <path d="M0 266 C 200 252 420 264 560 288 C 630 300 680 310 730 322 H0 Z" fill="#faf5e9" />
      <path d="M1440 258 C 1280 250 1080 268 960 288 C 870 303 800 313 744 322 H1440 Z" fill="#faf5e9" />
      <path d="M1066 92 q 9 -9 17 0 q 8 -9 17 0 M1112 112 q 7 -7 13 0 q 6 -7 13 0 M1034 118 q 6 -6 11 0 q 5 -6 11 0" stroke="#6b451f" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
