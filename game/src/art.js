export const art = {
    keepers_room: `
        <svg viewBox="0 0 1280 610" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#0d1a2e"/>
                    <stop offset="100%" stop-color="#17263d"/>
                </linearGradient>
                <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#3a2418"/>
                    <stop offset="100%" stop-color="#1d2c44"/>
                </linearGradient>
                <linearGradient id="stormGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#070c16"/>
                    <stop offset="50%" stop-color="#17263d"/>
                    <stop offset="100%" stop-color="#091220"/>
                </linearGradient>
                <radialGradient id="deskWarmth" cx="0.5" cy="0.5" r="0.5">
                    <stop offset="0%" stop-color="#ffd9a0" stop-opacity="0.35"/>
                    <stop offset="100%" stop-color="#ffd9a0" stop-opacity="0"/>
                </radialGradient>
                <radialGradient id="cornerShadowTL" cx="0" cy="0" r="0.8">
                    <stop offset="0%" stop-color="#070c16" stop-opacity="0.7"/>
                    <stop offset="100%" stop-color="#070c16" stop-opacity="0"/>
                </radialGradient>
                <radialGradient id="cornerShadowTR" cx="1" cy="0" r="0.8">
                    <stop offset="0%" stop-color="#070c16" stop-opacity="0.7"/>
                    <stop offset="100%" stop-color="#070c16" stop-opacity="0"/>
                </radialGradient>
            </defs>

            <!-- Back Wall -->
            <rect x="0" y="0" width="1280" height="470" fill="url(#wallGrad)"/>

            <!-- Irregular Stone Courses -->
            <path d="M0 70 L1280 70 M0 140 L1280 140 M0 210 L1280 210 M0 280 L1280 280 M0 350 L1280 350 M0 420 L1280 420" stroke="#ffffff" stroke-opacity="0.07" stroke-width="2"/>
            <path d="M150 0 L150 70 M320 70 L320 140 M540 0 L540 70 M780 140 L780 210 M980 70 L980 140 M240 210 L240 280 M480 210 L480 280 M860 280 L860 350 M1100 210 L1100 280 M360 350 L360 420 M720 350 L720 420 M1040 350 L1040 420" stroke="#ffffff" stroke-opacity="0.07" stroke-width="2"/>

            <!-- Corner Shadows -->
            <rect x="0" y="0" width="1280" height="470" fill="url(#cornerShadowTL)" pointer-events="none"/>
            <rect x="0" y="0" width="1280" height="470" fill="url(#cornerShadowTR)" pointer-events="none"/>

            <!-- Floor 0,470 1280x140 in dark wood -->
            <rect x="0" y="470" width="1280" height="140" fill="#291a12"/>
            <!-- Perspective floor plank lines -->
            <path d="M0 470 L0 610 M1280 470 L1280 610 M200 470 L100 610 M450 470 L320 610 M700 470 L640 610 M950 470 L960 610 M1150 470 L1200 610" stroke="#1d120c" stroke-width="3"/>
            <path d="M0 500 L1280 500 M0 535 L1280 535 M0 570 L1280 570" stroke="#170e09" stroke-width="2"/>

            <!-- Worn Oval Rug at 520..900 -->
            <ellipse cx="710" cy="545" rx="190" ry="45" fill="#1d2c44" opacity="0.6"/>
            <ellipse cx="710" cy="545" rx="160" ry="35" fill="#3a2418" opacity="0.7"/>

            <!-- Storm Window at x 520..760, y 60..320 -->
            <rect x="520" y="60" width="240" height="260" rx="120" ry="120" fill="url(#stormGrad)" stroke="#3a2418" stroke-width="12"/>
            <!-- Distant sea horizon & ship silhouette -->
            <path d="M532 200 L748 200" stroke="#9fd4ff" stroke-opacity="0.4" stroke-width="2"/>
            <path d="M630 195 L645 195 L642 190 L633 190 Z" fill="#070c16"/>
            <line x1="638" y1="190" x2="638" y2="182" stroke="#070c16" stroke-width="1.5"/>
            <!-- Rain streaks -->
            <path d="M550 80 L540 120 M580 90 L570 140 M620 70 L610 110 M670 100 L660 150 M720 80 L710 130 M740 110 L730 160" stroke="#9fd4ff" stroke-opacity="0.5" stroke-width="1.5"/>
            <!-- Lightning glow layer with class="lightning" -->
            <rect x="532" y="72" width="216" height="238" rx="108" ry="108" fill="#9fd4ff" class="lightning" opacity="0" pointer-events="none"/>
            <!-- Window Mullions -->
            <path d="M640 60 L640 320 M520 190 L760 190" stroke="#3a2418" stroke-width="6"/>

            <!-- Iron Bed at x 80..360, y 380..520 -->
            <g id="bed">
                <!-- Brass frame posts with finials -->
                <rect x="90" y="360" width="12" height="160" fill="#d8a95b" rx="4"/>
                <circle cx="96" cy="354" r="8" fill="#f0c975"/>
                <rect x="330" y="360" width="12" height="160" fill="#d8a95b" rx="4"/>
                <circle cx="336" cy="354" r="8" fill="#f0c975"/>
                <!-- Bed frame body & mattress -->
                <rect x="80" y="410" width="270" height="90" fill="#1d2c44" rx="8"/>
                <rect x="90" y="420" width="250" height="70" fill="#354a66" rx="6"/>
                <!-- Crumpled pale pillow -->
                <path d="M105 425 Q135 415 165 425 Q180 445 165 455 Q135 460 105 450 Q95 435 105 425 Z" fill="#e6dcc6"/>
                <!-- Folded blanket -->
                <rect x="220" y="425" width="110" height="60" fill="#2c3e50" rx="4"/>
            </g>

            <!-- Iron Stove at x 380..470, y 400..520 -->
            <g id="stove">
                <rect x="390" y="480" width="70" height="15" fill="#111822"/>
                <rect x="385" y="405" width="85" height="85" rx="15" fill="#1d2c44" stroke="#0d1a2e" stroke-width="4"/>
                <circle cx="427" cy="430" r="22" fill="#070c16" stroke="#2d4263" stroke-width="3"/>
                <!-- Glowing ember gradient door -->
                <circle cx="427" cy="430" r="14" fill="url(#emberGrad)"/>
                <defs>
                    <radialGradient id="emberGrad" cx="0.5" cy="0.5" r="0.5">
                        <stop offset="0%" stop-color="#ffd9a0"/>
                        <stop offset="60%" stop-color="#ff7b00"/>
                        <stop offset="100%" stop-color="#b71c1c"/>
                    </radialGradient>
                </defs>
                <!-- Chimney pipe to wall -->
                <rect x="415" y="330" width="24" height="80" fill="#1d2c44"/>
            </g>

            <!-- Desk at x 860..1090, y 380..520 -->
            <g id="desk">
                <!-- Wooden legs & top -->
                <rect x="860" y="395" width="230" height="18" fill="#55351f" rx="3"/>
                <path d="M860 413 L1090 413" stroke="#3a2418" stroke-width="4"/>
                <rect x="880" y="413" width="15" height="110" fill="#3a2418"/>
                <rect x="1055" y="413" width="15" height="110" fill="#3a2418"/>
                <!-- Open logbook -->
                <path d="M910 380 Q955 365 1000 380 L1000 405 Q955 390 910 405 Z" fill="#e6dcc6"/>
                <path d="M915 385 L995 385 M915 393 L995 393 M915 401 L995 401" stroke="#a09278" stroke-width="1"/>
                <!-- Brass clasp -->
                <rect x="950" y="385" width="10" height="20" fill="#d8a95b"/>
                <!-- Small oil lamp with warm glow -->
                <circle cx="1040" cy="380" r="22" fill="url(#deskWarmth)"/>
                <ellipse cx="1040" cy="395" rx="12" ry="6" fill="#d8a95b"/>
                <path d="M1037 395 L1037 382 L1043 382 L1043 395 Z" fill="#f0c975"/>
                <circle cx="1040" cy="380" r="4" fill="#ffd9a0"/>
            </g>

            <!-- Warm light pool on the floor under the desk -->
            <ellipse cx="970" cy="515" rx="140" ry="30" fill="url(#deskWarmth)" opacity="0.8" pointer-events="none"/>

            <!-- Heavy Tower Door at x 1140..1260, y 180..540 -->
            <g id="door">
                <rect x="1140" y="180" width="120" height="360" fill="#3a2418" stroke="#1d2c44" stroke-width="6" rx="6"/>
                <!-- Plank lines -->
                <line x1="1200" y1="180" x2="1200" y2="540" stroke="#23140d" stroke-width="4"/>
                <!-- Iron bands -->
                <rect x="1140" y="240" width="120" height="16" fill="#1d2c44"/>
                <rect x="1140" y="420" width="120" height="16" fill="#1d2c44"/>
                <!-- Brass ring handle & keyhole plate -->
                <circle cx="1160" cy="360" r="10" fill="none" stroke="#d8a95b" stroke-width="4"/>
                <rect x="1155" y="385" width="10" height="18" fill="#d8a95b" rx="2"/>
            </g>

            <!-- Dark foreground shadow band at the bottom -->
            <rect x="0" y="590" width="1280" height="20" fill="#070c16" opacity="0.7" pointer-events="none"/>
        </svg>
    `,
    lamp_room: `
        <svg viewBox="0 0 1280 610" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="lampWallGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#0a1220"/>
                    <stop offset="50%" stop-color="#142238"/>
                    <stop offset="100%" stop-color="#0d1829"/>
                </linearGradient>
                <radialGradient id="lampCenterSheen" cx="0.66" cy="0.4" r="0.6">
                    <stop offset="0%" stop-color="#1f3554" stop-opacity="0.8"/>
                    <stop offset="100%" stop-color="#0a1220" stop-opacity="0"/>
                </radialGradient>
                <radialGradient id="greatLampGlow" cx="0.5" cy="0.5" r="0.5">
                    <stop offset="0%" stop-color="#ffd9a0" stop-opacity="0.9"/>
                    <stop offset="50%" stop-color="#9fd4ff" stop-opacity="0.4"/>
                    <stop offset="100%" stop-color="#9fd4ff" stop-opacity="0"/>
                </radialGradient>
                <linearGradient id="glassPaneGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#9fd4ff" stop-opacity="0.6"/>
                    <stop offset="50%" stop-color="#355c8a" stop-opacity="0.4"/>
                    <stop offset="100%" stop-color="#17263d" stop-opacity="0.7"/>
                </linearGradient>
            </defs>

            <!-- Curved tower interior background -->
            <rect x="0" y="0" width="1280" height="610" fill="url(#lampWallGrad)"/>
            <rect x="0" y="0" width="1280" height="610" fill="url(#lampCenterSheen)" pointer-events="none"/>

            <!-- Stone blocks & architectural curvature -->
            <path d="M0 90 L1280 90 M0 180 L1280 180 M0 270 L1280 270 M0 360 L1280 360 M0 450 L1280 450 M0 540 L1280 540" stroke="#ffffff" stroke-opacity="0.05" stroke-width="1.5"/>
            <!-- Iron ladder rail on the left -->
            <g id="ladder">
                <rect x="45" y="60" width="8" height="520" fill="#1d2c44" rx="3"/>
                <rect x="65" y="60" width="8" height="520" fill="#1d2c44" rx="3"/>
                <rect x="40" y="100" width="38" height="10" fill="#2d4263" rx="2"/>
                <rect x="40" y="180" width="38" height="10" fill="#2d4263" rx="2"/>
                <rect x="40" y="260" width="38" height="10" fill="#2d4263" rx="2"/>
                <rect x="40" y="340" width="38" height="10" fill="#2d4263" rx="2"/>
                <rect x="40" y="420" width="38" height="10" fill="#2d4263" rx="2"/>
                <rect x="40" y="500" width="38" height="10" fill="#2d4263" rx="2"/>
            </g>

            <!-- Large radial-gradient circle behind the lamp for glow (dim by default) -->
            <circle cx="660" cy="255" r="280" fill="url(#greatLampGlow)" class="lamp-glow" opacity="0.1" pointer-events="none"/>

            <!-- The Great Lamp at x 560..760, y 90..420 -->
            <g id="great_lamp">
                <!-- Brass base ring -->
                <rect x="580" y="380" width="160" height="40" fill="#d8a95b" rx="8" stroke="#a07c3f" stroke-width="3"/>
                <ellipse cx="660" cy="380" rx="80" ry="15" fill="#f0c975"/>
                <!-- 12 glass panes as polygons with cool blue glass gradient -->
                <polygon points="580,130 620,110 620,380 580,380" fill="url(#glassPaneGrad)" stroke="#d8a95b" stroke-width="2"/>
                <polygon points="620,110 660,100 660,380 620,380" fill="url(#glassPaneGrad)" stroke="#d8a95b" stroke-width="2"/>
                <polygon points="660,100 700,110 700,380 660,380" fill="url(#glassPaneGrad)" stroke="#d8a95b" stroke-width="2"/>
                <polygon points="700,110 740,130 740,380 700,380" fill="url(#glassPaneGrad)" stroke="#d8a95b" stroke-width="2"/>
                <!-- Central lens -->
                <circle cx="660" cy="240" r="45" fill="#ffd9a0" opacity="0.8" stroke="#f0c975" stroke-width="4"/>
                <circle cx="660" cy="240" r="25" fill="#ffffff" opacity="0.9"/>
                <!-- Crown vent -->
                <path d="M600,130 L720,130 L740,90 L580,90 Z" fill="#1d2c44" stroke="#d8a95b" stroke-width="3"/>
                <rect x="645" y="70" width="30" height="20" fill="#d8a95b" rx="4"/>
            </g>

            <!-- Tool Locker x 120..260, y 330..520 -->
            <g id="tool_locker">
                <rect x="120" y="330" width="140" height="190" fill="#1d2c44" stroke="#0d1a2e" stroke-width="4" rx="6"/>
                <!-- Vent slots -->
                <rect x="140" y="350" width="100" height="8" fill="#070c16" rx="3"/>
                <rect x="140" y="368" width="100" height="8" fill="#070c16" rx="3"/>
                <!-- Cabinet door division & hasp / padlock -->
                <line x1="190" y1="390" x2="190" y2="510" stroke="#070c16" stroke-width="3"/>
                <rect x="180" y="440" width="20" height="25" fill="#d8a95b" rx="4"/>
                <circle cx="190" cy="468" r="8" fill="#f0c975"/>
            </g>

            <!-- Fuel Valve x 790..870, y 350..430 -->
            <g id="fuel_valve">
                <rect x="820" y="380" width="20" height="120" fill="#1d2c44"/>
                <circle cx="830" cy="390" r="35" fill="none" stroke="#d8a95b" stroke-width="10"/>
                <circle cx="830" cy="390" r="12" fill="#f0c975"/>
                <!-- 5 spokes -->
                <line x1="830" y1="355" x2="830" y2="425" stroke="#d8a95b" stroke-width="6"/>
                <line x1="795" y1="390" x2="865" y2="390" stroke="#d8a95b" stroke-width="6"/>
                <line x1="805" y1="365" x2="855" y2="415" stroke="#d8a95b" stroke-width="6"/>
            </g>

            <!-- Stairs down x 20..140, y 380..560 (dark opening with two visible steps) -->
            <g id="stairs_down">
                <rect x="20" y="380" width="120" height="180" fill="#070c16" stroke="#1d2c44" stroke-width="4"/>
                <rect x="30" y="450" width="100" height="15" fill="#142238"/>
                <rect x="40" y="510" width="80" height="15" fill="#0d1a2e"/>
            </g>

            <!-- Stairs to the signal room x 1150..1270, y 330..540 -->
            <g id="stairs_signal">
                <rect x="1150" y="330" width="120" height="210" fill="#070c16" stroke="#1d2c44" stroke-width="4"/>
                <rect x="1165" y="390" width="90" height="16" fill="#142238"/>
                <rect x="1165" y="450" width="90" height="16" fill="#0d1a2e"/>
                <rect x="1165" y="510" width="90" height="16" fill="#0a1220"/>
            </g>
        </svg>
    `,
    signal_room: `
        <svg viewBox="0 0 1280 610" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="cellarWall" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#141a24"/>
                    <stop offset="100%" stop-color="#070c16"/>
                </linearGradient>
                <linearGradient id="brickGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stop-color="#1d2c44" stop-opacity="0.8"/>
                    <stop offset="100%" stop-color="#111822" stop-opacity="0.9"/>
                </linearGradient>
                <radialGradient id="bulbGlow" cx="0.5" cy="0.5" r="0.5">
                    <stop offset="0%" stop-color="#ffd9a0" stop-opacity="0.8"/>
                    <stop offset="100%" stop-color="#ffd9a0" stop-opacity="0"/>
                </radialGradient>
            </defs>

            <!-- Brick Cellar Wall -->
            <rect x="0" y="0" width="1280" height="500" fill="url(#cellarWall)"/>
            <!-- Brick pattern -->
            <path d="M0 50 L1280 50 M0 100 L1280 100 M0 150 L1280 150 M0 200 L1280 200 M0 250 L1280 250 M0 300 L1280 300 M0 350 L1280 350 M0 400 L1280 400 M0 450 L1280 450" stroke="#070c16" stroke-width="3"/>
            <path d="M120 0 L120 50 M280 0 L280 50 M440 0 L440 50 M600 0 L600 50 M760 0 L760 50 M920 0 L920 50 M1080 0 L1080 50 M40 50 L40 100 M200 50 L200 100 M360 50 L360 100 M520 50 L520 100 M680 50 L680 100 M840 50 L840 100 M1000 50 L1000 100 M1160 50 L1160 100" stroke="#070c16" stroke-width="3"/>

            <!-- Run of cables along the ceiling -->
            <path d="M0 30 Q320 45 640 30 Q960 15 1280 35" stroke="#1d2c44" stroke-width="6" fill="none"/>
            <path d="M0 35 Q320 50 640 35 Q960 20 1280 40" stroke="#0d1a2e" stroke-width="4" fill="none"/>

            <!-- Hanging bulb with a weak glow -->
            <line x1="640" y1="0" x2="640" y2="90" stroke="#3a2418" stroke-width="3"/>
            <circle cx="640" cy="90" r="12" fill="#ffd9a0" opacity="0.9"/>
            <circle cx="640" cy="90" r="90" fill="url(#bulbGlow)" opacity="0.5" pointer-events="none"/>

            <!-- Dark foreground floor -->
            <rect x="0" y="500" width="1280" height="110" fill="#070c16"/>
            <line x1="0" y1="500" x2="1280" y2="500" stroke="#1d2c44" stroke-width="4"/>

            <!-- Battery Cabinet x 80..260, y 240..520 -->
            <g id="battery_cabinet">
                <rect x="80" y="240" width="180" height="280" fill="#1d2c44" stroke="#0d1a2e" stroke-width="6" rx="8"/>
                <!-- Grille / glass cells visible behind a grille -->
                <rect x="100" y="260" width="140" height="240" fill="#070c16"/>
                <!-- Cell bars & glass green-blue glow -->
                <rect x="110" y="275" width="35" height="210" fill="#14382c" stroke="#358a66" stroke-width="2"/>
                <rect x="155" y="275" width="35" height="210" fill="#14382c" stroke="#358a66" stroke-width="2"/>
                <rect x="200" y="275" width="35" height="210" fill="#14382c" stroke="#358a66" stroke-width="2"/>
                <!-- Grille horizontal bars -->
                <line x1="100" y1="345" x2="240" y2="345" stroke="#1d2c44" stroke-width="6"/>
                <line x1="100" y1="415" x2="240" y2="415" stroke="#1d2c44" stroke-width="6"/>
            </g>

            <!-- Patch Panel x 900..1130, y 200..470 -->
            <g id="patch_panel">
                <rect x="900" y="200" width="230" height="270" fill="#17263d" stroke="#d8a95b" stroke-width="4" rx="6"/>
                <!-- Brass sockets in two rows -->
                <!-- Row 1 -->
                <circle cx="950" cy="250" r="14" fill="#070c16" stroke="#d8a95b" stroke-width="3"/>
                <circle cx="995" cy="250" r="14" fill="#070c16" stroke="#d8a95b" stroke-width="3"/>
                <circle cx="1040" cy="250" r="14" fill="#070c16" stroke="#d8a95b" stroke-width="3"/>
                <circle cx="1085" cy="250" r="14" fill="#070c16" stroke="#d8a95b" stroke-width="3"/>
                <!-- Row 2 -->
                <circle cx="950" cy="330" r="14" fill="#070c16" stroke="#d8a95b" stroke-width="3"/>
                <circle cx="995" cy="330" r="14" fill="#070c16" stroke="#d8a95b" stroke-width="3"/>
                <circle cx="1040" cy="330" r="14" fill="#070c16" stroke="#d8a95b" stroke-width="3"/>
                <circle cx="1085" cy="330" r="14" fill="#070c16" stroke="#d8a95b" stroke-width="3"/>
            </g>

            <!-- Loose red cable on the floor -->
            <path d="M960 470 Q930 530 1010 540 Q1090 550 1050 490" stroke="#b71c1c" stroke-width="8" fill="none" stroke-linecap="round"/>

            <!-- Telegraph Bench x 500..760, y 340..500 -->
            <g id="telegraph_bench">
                <!-- Table top & legs -->
                <rect x="500" y="380" width="260" height="20" fill="#3a2418" rx="4"/>
                <rect x="530" y="400" width="18" height="100" fill="#1d2c44"/>
                <rect x="712" y="400" width="18" height="100" fill="#1d2c44"/>
                <!-- Brass key with a knob, dial with a pointer, small plate -->
                <rect x="540" y="355" width="110" height="25" fill="#17263d" stroke="#d8a95b" stroke-width="2" rx="3"/>
                <!-- Brass key arm -->
                <path d="M570 355 L630 340 L630 355" fill="none" stroke="#d8a95b" stroke-width="6" stroke-linecap="round"/>
                <circle cx="630" cy="335" r="8" fill="#f0c975"/>
                <!-- Dial with pointer -->
                <circle cx="690" cy="367" r="15" fill="#e6dcc6" stroke="#d8a95b" stroke-width="2"/>
                <line x1="690" y1="367" x2="698" y2="357" stroke="#111" stroke-width="2"/>
                <!-- Small plate -->
                <rect x="720" y="360" width="25" height="15" fill="#d8a95b" rx="2"/>
            </g>
        </svg>
    `,
    keeper: `
        <svg viewBox="0 0 240 460" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <radialGradient id="lanternWarmth" cx="0.5" cy="0.5" r="0.5">
                    <stop offset="0%" stop-color="#ffd9a0" stop-opacity="0.95"/>
                    <stop offset="50%" stop-color="#fbc02d" stop-opacity="0.5"/>
                    <stop offset="100%" stop-color="#ffd9a0" stop-opacity="0"/>
                </radialGradient>
            </defs>

            <!-- Lantern glow as separate circle class="lantern-glow" -->
            <circle cx="180" cy="320" r="110" fill="url(#lanternWarmth)" class="lantern-glow" opacity="0.8" pointer-events="none"/>

            <!-- Long slate-blue storm coat with centre seam and fold shadows -->
            <path d="M70 120 L170 120 L190 410 L150 430 L120 410 L90 430 L50 410 Z" fill="#2c3e50"/>
            <path d="M120 120 L120 410" stroke="#1a252f" stroke-width="3"/>
            <!-- Fold shadows on coat -->
            <path d="M80 180 Q100 250 85 360" stroke="#1d2c44" stroke-width="6" fill="none"/>
            <path d="M160 180 Q140 250 155 360" stroke="#1d2c44" stroke-width="6" fill="none"/>

            <!-- Leather collar and cuffs -->
            <path d="M85 115 L155 115 L150 135 L90 135 Z" fill="#3a2418"/>
            <rect x="55" y="270" width="22" height="14" fill="#3a2418" rx="4"/>
            <rect x="163" y="270" width="22" height="14" fill="#3a2418" rx="4" id="arm-right"/>

            <!-- Weathered face with grey beard -->
            <circle cx="120" cy="80" r="32" fill="#edbb70"/>
            <!-- Grey beard -->
            <path d="M92 85 Q120 120 148 85 Q140 115 120 120 Q100 115 92 85 Z" fill="#95a5a6"/>
            <!-- Dot eyes & nose line -->
            <circle cx="110" cy="75" r="3" fill="#111"/>
            <circle cx="130" cy="75" r="3" fill="#111"/>
            <path d="M120 73 L120 86" stroke="#d35400" stroke-width="2" stroke-linecap="round"/>

            <!-- Flat cap -->
            <path d="M85 45 L155 45 L165 60 L75 60 Z" fill="#1a1c2c"/>
            <rect x="70" y="55" width="100" height="7" fill="#0d1a2e" rx="3"/>

            <!-- Dark boots -->
            <rect x="90" y="420" width="30" height="35" fill="#111822" rx="4"/>
            <rect x="120" y="420" width="30" height="35" fill="#111822" rx="4"/>

            <!-- Right hand holding a lantern at his side (id="keeper-lantern") -->
            <g id="keeper-lantern">
                <rect x="164" y="290" width="32" height="48" fill="#ffd9a0" rx="6" stroke="#d8a95b" stroke-width="3"/>
                <path d="M164 290 L196 290 L180 268 Z" fill="#fbc02d" stroke="#d8a95b" stroke-width="2"/>
                <path d="M180 268 L180 260" stroke="#333" stroke-width="3"/>
                <circle cx="180" cy="314" r="10" fill="#fff" opacity="0.9"/>
            </g>
        </svg>
    `
};

export function renderArt(id, container) {
    container.innerHTML = art[id] || '';
}
