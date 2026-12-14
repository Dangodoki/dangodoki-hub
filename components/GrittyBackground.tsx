const MONO = "var(--font-chakra-petch), 'Courier New', monospace";

export function GrittyBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* dark-teal charcoal base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 0%, #10252A 0%, #0A1114 45%, #070D0F 100%)",
        }}
      />

      {/* fine film / concrete grain */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.06]"
        aria-hidden
      >
        <filter id="dangodoki-bgm-noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#dangodoki-bgm-noise)" />
      </svg>

      {/* ===== full-canvas Hybrid Theory collage ===== */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden
      >
        <defs>
          <pattern
            id="bgm-halftone"
            width="9"
            height="9"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="4.5" cy="4.5" r="1.6" fill="#215862" />
          </pattern>
        </defs>

        {/* ---- topographical contour sweeps ---- */}
        <g fill="none" stroke="#173F46" strokeWidth="1.3">
          <path d="M-20 90 C180 40 380 130 620 80 S1100 30 1460 110" opacity="0.5" />
          <path d="M-20 160 C200 120 420 200 700 150 S1200 110 1460 190" opacity="0.35" />
          <path d="M-20 250 C240 210 520 290 820 240 S1300 210 1460 280" opacity="0.28" />
          <path d="M760 60 C860 20 1000 90 1120 50 S1340 20 1460 80" opacity="0.4" />
          <path d="M-20 640 C260 600 540 690 860 640 S1300 610 1460 690" opacity="0.4" />
          <path d="M-20 730 C300 700 620 780 940 730 S1340 710 1460 790" opacity="0.3" />
          <path d="M-20 830 C280 800 600 870 900 830 S1300 810 1460 870" opacity="0.25" />
          <path d="M180 860 C320 830 480 880 640 850 S900 830 1040 870" opacity="0.3" />
        </g>

        {/* ---- radar / sonar rings ---- */}
        <g fill="none" stroke="#215862">
          <g transform="translate(190 150)" opacity="0.55">
            <circle r="34" strokeWidth="1" />
            <circle r="68" strokeWidth="1" />
            <circle r="102" strokeWidth="1" opacity="0.7" />
            <circle r="136" strokeWidth="1" strokeDasharray="3 7" opacity="0.6" />
            <path d="M0 -142 V142 M-142 0 H142" opacity="0.4" />
            <path d="M0 0 L118 -66" strokeWidth="1.6" />
          </g>
          <g transform="translate(1130 540)" opacity="0.5">
            <circle r="30" strokeWidth="1" />
            <circle r="60" strokeWidth="1" />
            <circle r="92" strokeWidth="1" strokeDasharray="3 7" opacity="0.7" />
            <path d="M0 -96 V96 M-96 0 H96" opacity="0.4" />
            <path d="M0 0 L-80 46" strokeWidth="1.6" />
          </g>
          <g transform="translate(720 800)" opacity="0.4">
            <path d="M-120 0 A120 120 0 0 1 120 0" strokeWidth="1" />
            <path d="M-80 0 A80 80 0 0 1 80 0" strokeWidth="1" opacity="0.7" />
            <path d="M-40 0 A40 40 0 0 1 40 0" strokeWidth="1" opacity="0.5" />
          </g>
        </g>

        {/* ---- fragmented circuit / wiring schematics ---- */}
        <g fill="none" stroke="#215862" strokeWidth="1.2">
          <g opacity="0.55">
            <path d="M960 320 H1060 V392 H1160 V344 H1270" />
            <path d="M1030 320 V286 H1104" />
            <path d="M1160 392 V430 H1240" />
            <circle cx="1270" cy="344" r="3" fill="#215862" stroke="none" opacity="0.8" />
            <circle cx="1104" cy="286" r="2.4" fill="#215862" stroke="none" opacity="0.7" />
            <rect x="1152" y="336" width="16" height="16" opacity="0.7" />
          </g>
          <g opacity="0.45">
            <path d="M80 420 H170 V500 H260" />
            <path d="M170 420 V380 H230" />
            <path d="M260 500 V560 H340" />
            <circle cx="340" cy="560" r="2.6" fill="#215862" stroke="none" opacity="0.7" />
          </g>
          <g opacity="0.4">
            <path d="M1180 700 H1280 V760 H1380" />
            <path d="M1280 700 V660 H1340" />
            <rect x="1172" y="692" width="16" height="16" opacity="0.6" />
          </g>
          <g opacity="0.4">
            <path d="M420 120 H520 V180 H620" />
            <path d="M520 120 V80 H590" />
            <circle cx="620" cy="180" r="2.4" fill="#215862" stroke="none" opacity="0.7" />
          </g>
        </g>

        {/* ---- broken perspective grid ---- */}
        <g stroke="#173F46" strokeWidth="1">
          <g opacity="0.5">
            <path d="M470 470 L110 630" />
            <path d="M470 470 L250 652" />
            <path d="M470 470 L370 672" />
            <path d="M470 470 L560 678" />
            <path d="M470 470 L700 650" />
            <path d="M470 470 L860 612" />
            <path d="M180 540 L720 540" opacity="0.5" />
            <path d="M250 596 L790 596" opacity="0.4" />
            <path d="M320 650 L830 650" opacity="0.3" />
          </g>
          <g opacity="0.4" transform="translate(1080 240)">
            <path d="M0 0 L-160 120 M0 0 L-80 140 M0 0 L0 150 M0 0 L80 140 M0 0 L160 120" />
            <path d="M-140 60 L140 60" opacity="0.5" />
            <path d="M-120 110 L120 110" opacity="0.35" />
          </g>
        </g>

        {/* ---- oversized cropped stencil watermarks ---- */}
        <g
          fontFamily={MONO}
          fontWeight="900"
          filter="url(#dgo-type-grit)"
        >
          <text x="1330" y="250" fontSize="300" fill="#173F46" opacity="0.4" transform="rotate(-6 1330 250)">00</text>
          <text x="70" y="620" fontSize="380" fill="none" stroke="#173F46" strokeWidth="2.5" opacity="0.4" transform="rotate(90 70 620)">HT</text>
          <text x="1250" y="890" fontSize="270" fill="#173F46" opacity="0.45" transform="rotate(-4 1250 890)">X</text>
          <text x="150" y="890" fontSize="210" fill="#215862" opacity="0.4" transform="rotate(3 150 890)">26</text>
          <text x="640" y="150" fontSize="190" fill="#173F46" opacity="0.35" transform="rotate(-3 640 150)">И</text>
          <text x="-30" y="420" fontSize="240" fill="none" stroke="#0D2226" strokeWidth="3" opacity="0.7" transform="rotate(90 -30 420)">07</text>
          <text x="900" y="120" fontSize="120" fill="#173F46" opacity="0.3" transform="rotate(5 900 120)">SEC</text>
        </g>

        {/* ---- small stamped serials, barcodes, rulers ---- */}
        <g
          fontFamily={MONO}
          fontWeight="700"
          fill="#215862"
        >
          <g opacity="0.18">
            <text x="240" y="300" fontSize="13" letterSpacing="3" transform="rotate(-2 240 300)">HT-00 // REV 26</text>
            <text x="760" y="330" fontSize="12" letterSpacing="2" opacity="0.8" transform="rotate(1 760 330)">SEC // 07</text>
            <text x="1050" y="180" fontSize="14" letterSpacing="3" transform="rotate(-1 1050 180)">FIELD MAP — N 35.4 E 139.7</text>
            <text x="330" y="590" fontSize="12" letterSpacing="2" opacity="0.8" transform="rotate(2 330 590)">X-19 // GRID 48</text>
            <text x="900" y="640" fontSize="13" letterSpacing="3" transform="rotate(-2 900 640)">CALIBRATION RULER 07-B</text>
            <text x="560" y="820" fontSize="12" letterSpacing="2" opacity="0.8" transform="rotate(1 560 820)">COPY // DO NOT DUPLICATE</text>
            <text x="1240" y="470" fontSize="12" letterSpacing="2" opacity="0.8" transform="rotate(-1 1240 470)">MATRIX // 0x1F</text>
            <text x="80" y="200" fontSize="12" letterSpacing="2" opacity="0.8" transform="rotate(1 80 200)">D-STR/00</text>
            <text x="1360" y="760" fontSize="13" letterSpacing="3" transform="rotate(-2 1360 760)">HT/2000</text>
            <text x="480" y="120" fontSize="11" letterSpacing="2" opacity="0.7" transform="rotate(2 480 120)">REF POINT α</text>
          </g>

          {/* vertical barcodes */}
          <g opacity="0.16" fill="#173F46">
            <g transform="translate(690 60)">
              <rect x="0" y="0" width="3" height="52" />
              <rect x="6" y="0" width="2" height="52" />
              <rect x="11" y="0" width="4" height="52" />
              <rect x="18" y="0" width="2" height="52" />
              <rect x="23" y="0" width="3" height="52" />
              <rect x="29" y="0" width="5" height="52" />
              <rect x="37" y="0" width="2" height="52" />
              <rect x="42" y="0" width="3" height="52" />
              <rect x="48" y="0" width="2" height="52" />
            </g>
            <g transform="translate(1180 640)">
              <rect x="0" y="0" width="2" height="44" />
              <rect x="5" y="0" width="4" height="44" />
              <rect x="12" y="0" width="2" height="44" />
              <rect x="17" y="0" width="3" height="44" />
              <rect x="23" y="0" width="2" height="44" />
              <rect x="28" y="0" width="5" height="44" />
              <rect x="36" y="0" width="2" height="44" />
            </g>
          </g>

          {/* ruler tick strips */}
          <g stroke="#215862" strokeWidth="1" opacity="0.15">
            <path d="M600 210v8 M616 210v8 M632 210v8 M648 210v8 M664 210v8 M680 210v8 M696 210v8 M712 210v8" />
            <path d="M120 460v8 M136 460v8 M152 460v8 M168 460v8 M184 460v8 M200 460v8" />
            <path d="M980 760v8 M996 760v8 M1012 760v8 M1028 760v8 M1044 760v8 M1060 760v8 M1076 760v8" />
          </g>

          {/* directional arrows */}
          <g fill="none" stroke="#215862" strokeWidth="1.5" opacity="0.16">
            <path d="M820 480 L884 456 M884 456 L872 458 M884 456 L878 470" />
            <path d="M500 700 L444 724 M444 724 L456 722 M444 724 L450 710" />
            <path d="M1120 240 L1168 268 M1168 268 L1156 266 M1168 268 L1162 254" />
            <path d="M300 380 L252 356 M252 356 L264 358 M252 356 L258 342" />
          </g>

          {/* registration crosshairs scattered */}
          <g fill="none" stroke="#215862" strokeWidth="1.4" opacity="0.16">
            <path d="M350 250h14 M357 243v14" />
            <path d="M1010 420h14 M1017 413v14" />
            <path d="M740 560h14 M747 553v14" />
            <path d="M240 760h14 M247 753v14" />
            <path d="M1300 600h14 M1307 593v14" />
            <path d="M560 380h14 M567 373v14" />
            <path d="M880 300h14 M887 293v14" />
            <path d="M120 540h14 M127 533v14" />
          </g>
        </g>

        {/* ---- halftone dot scatter (non-uniform) ---- */}
        <g fill="#215862" opacity="0.14">
          <circle cx="220" cy="120" r="2.4" />
          <circle cx="236" cy="132" r="1.6" />
          <circle cx="206" cy="140" r="1.1" />
          <circle cx="252" cy="112" r="1.3" />
          <circle cx="1120" cy="300" r="2.2" />
          <circle cx="1136" cy="312" r="1.5" />
          <circle cx="1104" cy="318" r="1" />
          <circle cx="1152" cy="292" r="1.2" />
          <circle cx="420" cy="700" r="2" />
          <circle cx="436" cy="712" r="1.4" />
          <circle cx="404" cy="718" r="1" />
          <circle cx="1300" cy="820" r="2.1" />
          <circle cx="1316" cy="830" r="1.4" />
          <circle cx="1286" cy="836" r="1" />
          <circle cx="640" cy="480" r="1.8" />
          <circle cx="656" cy="490" r="1.2" />
          <circle cx="140" cy="480" r="1.7" />
          <circle cx="156" cy="490" r="1.1" />
          <circle cx="920" cy="120" r="1.9" />
          <circle cx="936" cy="130" r="1.2" />
          <circle cx="60" cy="700" r="1.8" />
          <circle cx="76" cy="710" r="1.1" />
        </g>

        {/* ---- sprawling ink splatters ---- */}
        <g opacity="0.18" fill="#0D2226" stroke="#0D2226">
          <path
            fill="none"
            strokeWidth="4"
            d="M120 480 C92 436 140 402 186 428 C218 398 276 420 266 464 C306 488 282 544 236 536 C202 576 142 564 120 480 Z"
          />
          <path
            fill="none"
            strokeWidth="3.2"
            d="M1160 640 C1132 600 1184 570 1228 594 C1258 568 1312 588 1304 628 C1338 650 1314 700 1270 692 C1238 728 1180 716 1160 640 Z"
          />
          <path
            fill="none"
            strokeWidth="2.8"
            d="M700 300 C676 268 712 244 744 262 C770 240 812 258 804 292 C832 310 812 352 776 344 C748 374 708 362 700 300 Z"
          />
          <path
            fill="none"
            strokeWidth="2.4"
            d="M480 840 C458 814 488 794 514 808 C534 792 564 802 558 824 C578 834 570 858 548 854 C532 872 492 866 480 840 Z"
          />
          <path
            fill="none"
            strokeWidth="2"
            d="M1340 180 C1324 160 1346 146 1362 156 C1374 144 1396 152 1392 172 C1404 180 1398 200 1380 198 C1368 212 1344 208 1340 180 Z"
          />
          <path
            fill="none"
            strokeWidth="2.2"
            d="M300 140 C282 118 306 102 326 114 C340 102 362 110 358 130 C372 138 366 158 348 156 C336 170 306 166 300 140 Z"
          />
        </g>

        {/* ---- brush-bleed smudges ---- */}
        <g
          fill="none"
          stroke="#173F46"
          strokeLinecap="round"
          opacity="0.16"
        >
          <path d="M80 620 C180 596 300 628 420 606" strokeWidth="8" />
          <path d="M1020 420 C1120 400 1220 426 1330 406" strokeWidth="7" />
          <path d="M180 300 C280 282 380 306 480 288" strokeWidth="6" />
          <path d="M720 700 C820 682 920 706 1020 688" strokeWidth="7" />
          <path d="M560 60 C640 46 720 64 800 50" strokeWidth="5" />
        </g>

        {/* ---- photocopied paper scratches ---- */}
        <g fill="none" stroke="#215862" strokeWidth="0.8" opacity="0.14">
          <path d="M60 240 L180 236 M200 244 L340 240" />
          <path d="M760 500 L920 496 M940 504 L1100 500" />
          <path d="M420 780 L580 776 M600 784 L740 780" />
          <path d="M1200 340 L1340 336 M1360 344 L1420 342" />
          <path d="M300 420 L420 418 M440 426 L540 424" />
        </g>

        {/* ---- torn wheatpaste paper patches ---- */}
        <g>
          <path
            d="M150 470 L400 452 L420 540 L405 665 L175 695 L118 605 L128 520 Z"
            fill="#0D2226"
            stroke="#173F46"
            strokeWidth="1.5"
            opacity="0.3"
            transform="rotate(-4 280 575)"
          />
          <path
            d="M1050 640 L1290 620 L1310 720 L1280 830 L1070 845 L1030 750 Z"
            fill="#0D2226"
            stroke="#173F46"
            strokeWidth="1.5"
            opacity="0.28"
            transform="rotate(3 1170 730)"
          />
          <path
            d="M880 90 L1120 80 L1135 160 L1100 250 L895 260 L865 170 Z"
            fill="#0D2226"
            stroke="#173F46"
            strokeWidth="1.2"
            opacity="0.25"
            transform="rotate(-2 1000 170)"
          />
        </g>

        {/* ---- street-poster halftone blocks ---- */}
        <g opacity="0.5">
          <path
            d="M165 490 L385 474 L400 545 L388 640 L180 662 L140 590 L150 525 Z"
            fill="url(#bgm-halftone)"
            opacity="0.35"
            transform="rotate(-4 280 575)"
          />
          <path
            d="M1070 665 L1270 648 L1286 730 L1262 815 L1088 828 L1052 742 Z"
            fill="url(#bgm-halftone)"
            opacity="0.32"
            transform="rotate(3 1170 730)"
          />
          <path
            d="M905 105 L1105 96 L1118 168 L1090 240 L918 250 L888 172 Z"
            fill="url(#bgm-halftone)"
            opacity="0.3"
            transform="rotate(-2 1000 170)"
          />
        </g>

        {/* ---- spray-paint drips under stencil/poster edges ---- */}
        <g fill="none" stroke="#215862" strokeLinecap="round" opacity="0.16">
          <path d="M210 700v46 M226 706v30 M242 712v52" strokeWidth="2" />
          <path d="M1130 845v38 M1148 850v26 M1166 842v44" strokeWidth="1.8" />
          <path d="M960 252v40 M978 258v28 M996 250v48" strokeWidth="1.8" />
          <path d="M420 200v34 M438 206v22" strokeWidth="1.6" />
          <path d="M1330 330v30 M1344 336v20" strokeWidth="1.6" />
        </g>

        {/* ---- aerosol overspray clouds ---- */}
        <g fill="#215862" opacity="0.13">
          <circle cx="280" cy="575" r="3" />
          <circle cx="262" cy="592" r="2.2" />
          <circle cx="298" cy="560" r="1.8" />
          <circle cx="246" cy="580" r="1.5" />
          <circle cx="310" cy="596" r="1.3" />
          <circle cx="270" cy="612" r="1.6" />
          <circle cx="300" cy="540" r="1.2" />
          <circle cx="240" cy="560" r="1.1" />
          <circle cx="1170" cy="730" r="2.8" />
          <circle cx="1150" cy="748" r="2" />
          <circle cx="1190" cy="714" r="1.6" />
          <circle cx="1134" cy="736" r="1.3" />
          <circle cx="1202" cy="752" r="1.5" />
          <circle cx="1160" cy="764" r="1.2" />
          <circle cx="1000" cy="170" r="2.6" />
          <circle cx="982" cy="186" r="1.9" />
          <circle cx="1020" cy="156" r="1.5" />
          <circle cx="966" cy="178" r="1.2" />
          <circle cx="1030" cy="192" r="1.4" />
        </g>

        {/* ---- graffiti block-tag outlines & street arrows ---- */}
        <g fill="none" stroke="#173F46" strokeWidth="3" strokeLinejoin="round">
          {/* cropped street-tag arrow, bottom-left */}
          <path d="M-30 852 L240 780 M240 780 L196 800 M240 780 L218 816" opacity="0.5" />
          {/* cropped street-tag arrow, top-right */}
          <path d="M1470 120 L1230 196 M1230 196 L1278 178 M1230 196 L1250 158" opacity="0.45" />
          {/* blocky tag letterforms */}
          <path d="M620 700 L700 680 L712 760 L640 780 L628 730 Z M648 712 L692 700 L698 748 L654 758 Z" opacity="0.4" />
          <path d="M340 240 L400 226 L408 286 L352 300 L342 268 Z" opacity="0.4" />
          <path d="M1240 560 L1300 546 L1308 600 L1252 614 L1242 582 Z" opacity="0.4" />
        </g>

        {/* ---- paint-roller streaks ---- */}
        <g fill="none" stroke="#215862" strokeLinecap="round" opacity="0.12">
          <path d="M60 540 C220 520 380 548 540 528" strokeWidth="16" />
          <path d="M940 660 C1100 642 1240 668 1390 650" strokeWidth="14" />
          <path d="M500 40 C620 28 740 48 860 36" strokeWidth="12" />
        </g>

        {/* ---- scratched vinyl / concrete wall texture ---- */}
        <g fill="none" stroke="#215862" strokeWidth="0.7" opacity="0.15">
          <path d="M520 180 L700 176 M716 184 L880 180 M896 188 L1040 184" />
          <path d="M520 196 L680 192 M696 200 L860 196" />
          <path d="M540 212 L660 208 M676 216 L820 212" />
          <path d="M80 860 L220 856 M236 864 L360 860" />
          <path d="M1180 120 L1320 116 M1336 124 L1420 120" />
          <path d="M1240 420 L1380 416 M1396 424 L1440 422" />
        </g>

        {/* ---- hidden lyric strip, right edge ---- */}
        <g
          fontFamily={MONO}
          fontWeight="700"
          fill="#173F46"
          opacity="0.13"
          filter="url(#dgo-type-grit)"
        >
          <text
            x="1418"
            y="700"
            fontSize="17"
            letterSpacing="5"
            textAnchor="start"
            transform="rotate(-90 1418 700)"
          >
            YO, PEEP THE STYLE AND THE KIDS CHECKING FOR IT
          </text>
          <text
            x="1404"
            y="700"
            fontSize="17"
            letterSpacing="5"
            textAnchor="start"
            transform="rotate(-90 1404 700)"
            opacity="0.5"
          >
            YO, PEEP THE STYLE AND THE KIDS CHECKING FOR IT
          </text>
        </g>

        {/* ---- hidden lyric, left side ---- */}
        <g
          fontFamily={MONO}
          fontWeight="700"
          fill="#215862"
          opacity="0.2"
          filter="url(#dgo-type-grit)"
        >
          <text
            x="205"
            y="392"
            fontSize="16"
            letterSpacing="4"
            transform="rotate(-1.5 205 392)"
          >
            &quot;BY MYSELF&quot;
          </text>
        </g>

        {/* ---- hidden lyric, center ---- */}
        <g
          fontFamily={MONO}
          fontWeight="700"
          fill="#215862"
          opacity="0.2"
          filter="url(#dgo-type-grit)"
        >
          <text
            x="720"
            y="505"
            fontSize="16"
            letterSpacing="4"
            transform="rotate(2.5 720 505)"
          >
            &quot;THIS LACK OF SELF CONTROL, I FIND SO OVERWHELMING&quot;
          </text>
        </g>

        {/* ---- hidden lyric, top ---- */}
        <g
          fontFamily={MONO}
          fontWeight="700"
          fill="#215862"
          opacity="0.2"
          filter="url(#dgo-type-grit)"
        >
          <text
            x="430"
            y="175"
            fontSize="16"
            letterSpacing="4"
            transform="rotate(-1 430 175)"
          >
            &quot;THREE DAYS GRACE&quot;
          </text>
        </g>
      </svg>
    </div>
  );
}
