// Destination backgrounds, 1080x1920 flat illustrations
const SC = {};
const sky = (id, a, b, c) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".6" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#${id})"/>`;
const palm = (x, y, s, col) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 C 8 -120 -10 -240 10 -330" stroke="#6B4A2E" stroke-width="16" fill="none" stroke-linecap="round"/><g fill="${col}"><path d="M10 -330 C -60 -360 -120 -330 -160 -280 C -100 -310 -50 -310 10 -320Z"/><path d="M10 -330 C 80 -370 140 -340 180 -290 C 120 -315 60 -315 10 -320Z"/><path d="M10 -330 C -20 -400 -90 -420 -140 -400 C -80 -390 -30 -370 10 -325Z"/><path d="M10 -330 C 40 -400 110 -420 160 -395 C 100 -390 50 -370 10 -325Z"/><path d="M10 -330 C 0 -410 20 -450 50 -470 C 40 -420 30 -380 14 -326Z"/></g></g>`;

SC.dubai = `<svg width="1080" height="1920" viewBox="0 0 1080 1920">${sky('gd','#FFB07A','#FFD3A8','#FCE8CF')}
<circle cx="820" cy="560" r="120" fill="#FFF1D6" opacity=".9"/>
<g fill="#2A4A6B">
<path d="M520 1400 L520 760 L530 760 L535 520 L540 300 L545 520 L550 760 L560 760 L560 1400Z"/>
<rect x="470" y="980" width="50" height="420"/><rect x="560" y="900" width="60" height="500"/>
<rect x="640" y="1040" width="90" height="360"/><rect x="740" y="960" width="70" height="440"/><path d="M820 1400 L820 1000 Q 870 900 920 1000 L920 1400Z"/>
<rect x="330" y="1050" width="90" height="350"/><rect x="230" y="990" width="80" height="410"/><rect x="120" y="1080" width="90" height="320"/><path d="M20 1400 L20 1120 L90 1060 L90 1400Z"/><rect x="950" y="1080" width="110" height="320"/>
</g>
<g fill="#FFD98A" opacity=".8"><rect x="245" y="1020" width="12" height="16"/><rect x="275" y="1060" width="12" height="16"/><rect x="655" y="1080" width="12" height="16"/><rect x="690" y="1130" width="12" height="16"/><rect x="760" y="1000" width="12" height="16"/><rect x="345" y="1100" width="12" height="16"/></g>
<rect y="1400" width="1080" height="520" fill="#3C9DB5"/><path d="M0 1400 H1080 V1450 Q 540 1420 0 1450Z" fill="#59B7CB"/>
<g stroke="#A7DCE6" stroke-width="6" stroke-linecap="round" opacity=".7"><path d="M120 1520 h120"/><path d="M620 1580 h160"/><path d="M300 1680 h140"/></g>
<path d="M0 1760 Q 300 1700 620 1760 T 1080 1740 V1920 H0Z" fill="#F2D3A2"/></svg>`;

SC.thailand = `<svg width="1080" height="1920" viewBox="0 0 1080 1920">${sky('gt','#8FD3E0','#CDEFF0','#FDF3DC')}
<circle cx="200" cy="520" r="90" fill="#FFF3C9"/>
<g transform="translate(540 0)">
<path d="M-250 1400 L-250 1180 L250 1180 L250 1400Z" fill="#F4E6C8"/>
<path d="M-300 1190 L0 1020 L300 1190Z" fill="#C8412D"/><path d="M-230 1080 L0 930 L230 1080Z" fill="#D9A23A"/><path d="M-160 990 L0 860 L160 990Z" fill="#C8412D"/><path d="M-90 900 L0 760 L90 900Z" fill="#D9A23A"/>
<path d="M-6 760 L0 560 L6 760Z" fill="#D9A23A"/>
<g fill="#C8412D"><path d="M-300 1190 q -40 -10 -50 -60 q 20 40 60 44z"/><path d="M300 1190 q 40 -10 50 -60 q -20 40 -60 44z"/></g>
<g fill="#8A5A2B"><rect x="-200" y="1230" width="60" height="170"/><rect x="-30" y="1230" width="60" height="170"/><rect x="140" y="1230" width="60" height="170"/></g>
</g>
${palm(150,1420,1,'#2E8B57')}${palm(950,1430,1.1,'#2E8B57')}
<rect y="1400" width="1080" height="520" fill="#3AA6A0"/>
<g transform="translate(620 1560)"><path d="M-220 0 Q 0 40 220 0 L190 40 Q 0 70 -190 40Z" fill="#8A5A2B"/><path d="M160 -10 L210 -60" stroke="#8A5A2B" stroke-width="10"/><rect x="-60" y="-50" width="120" height="50" rx="10" fill="#F26B38"/></g>
<path d="M0 1780 Q 400 1720 1080 1790 V1920 H0Z" fill="#F4E0B5"/></svg>`;

SC.vietnam = `<svg width="1080" height="1920" viewBox="0 0 1080 1920">${sky('gv','#BFE6E0','#E4F4EE','#F4FBF6')}
<g fill="#5FA88A"><path d="M-40 1400 C 20 900 120 820 200 860 C 260 900 300 1200 320 1400Z"/><path d="M620 1400 C 660 1000 740 880 820 900 C 900 930 940 1200 980 1400Z"/></g>
<g fill="#3E8C6E"><path d="M220 1400 C 280 1000 360 940 430 980 C 480 1020 520 1250 540 1400Z"/><path d="M860 1400 C 900 1080 980 1020 1100 1060 L1100 1400Z"/><path d="M480 1400 C 520 1120 600 1060 660 1100 C 700 1140 720 1300 740 1400Z"/></g>
<rect y="1400" width="1080" height="520" fill="#4FB3A9"/>
<g stroke="#9FDCD4" stroke-width="6" stroke-linecap="round" opacity=".7"><path d="M100 1500 h140"/><path d="M700 1620 h160"/><path d="M350 1760 h120"/></g>
<g transform="translate(500 1580)"><path d="M-200 0 Q 0 50 200 0 L170 40 Q 0 70 -170 40Z" fill="#7A3E2A"/><path d="M-40 0 L-40 -250" stroke="#7A3E2A" stroke-width="8"/><path d="M-36 -240 Q 60 -200 110 -40 L-36 -30Z" fill="#E85D3A"/><path d="M-44 -230 Q -140 -190 -170 -40 L-44 -30Z" fill="#F08A5D"/></g>
<g><line x1="80" y1="0" x2="80" y2="300" stroke="#7A3E2A" stroke-width="3"/><ellipse cx="80" cy="340" rx="40" ry="50" fill="#F2B53A"/><line x1="1000" y1="0" x2="1000" y2="380" stroke="#7A3E2A" stroke-width="3"/><ellipse cx="1000" cy="420" rx="40" ry="50" fill="#E85D3A"/><line x1="900" y1="0" x2="900" y2="220" stroke="#7A3E2A" stroke-width="3"/><ellipse cx="900" cy="260" rx="32" ry="40" fill="#F2B53A"/></g></svg>`;

SC.singapore = `<svg width="1080" height="1920" viewBox="0 0 1080 1920">${sky('gs','#2C3E74','#6C5C9A','#E8A0A0')}
<g fill="#FFFFFF" opacity=".8"><circle cx="150" cy="300" r="4"/><circle cx="420" cy="220" r="3"/><circle cx="760" cy="340" r="4"/><circle cx="930" cy="200" r="3"/><circle cx="600" cy="420" r="3"/></g>
<g fill="#22305C">
<path d="M300 1400 L320 960 L380 960 L400 1400Z"/><path d="M470 1400 L490 960 L550 960 L570 1400Z"/><path d="M640 1400 L660 960 L720 960 L740 1400Z"/>
<path d="M270 960 Q 520 900 800 930 L800 900 Q 520 870 270 930Z"/>
<rect x="60" y="1080" width="90" height="320"/><rect x="160" y="1020" width="70" height="380"/><rect x="830" y="1040" width="80" height="360"/><rect x="920" y="1100" width="120" height="300"/>
</g>
<g fill="#FFD98A" opacity=".85"><rect x="330" y="1020" width="40" height="6"/><rect x="330" y="1080" width="40" height="6"/><rect x="500" y="1050" width="40" height="6"/><rect x="670" y="1110" width="40" height="6"/><rect x="175" y="1080" width="12" height="14"/><rect x="850" y="1100" width="12" height="14"/></g>
<g><path d="M120 1400 L130 1230" stroke="#3A7A5A" stroke-width="12"/><path d="M60 1230 Q 130 1170 200 1230Z" fill="#E0609A"/><path d="M960 1400 L970 1250" stroke="#3A7A5A" stroke-width="12"/><path d="M900 1250 Q 970 1190 1040 1250Z" fill="#9A60E0"/></g>
<rect y="1400" width="1080" height="520" fill="#2E4C86"/>
<g stroke="#F2C47A" stroke-width="6" stroke-linecap="round" opacity=".6"><path d="M320 1460 v80"/><path d="M500 1470 v100"/><path d="M680 1460 v80"/></g>
<path d="M0 1780 Q 540 1740 1080 1790 V1920 H0Z" fill="#1F3566"/></svg>`;

SC.bali = `<svg width="1080" height="1920" viewBox="0 0 1080 1920">${sky('gb','#FF9E6D','#FFC89A','#FFE7C4')}
<circle cx="540" cy="1260" r="190" fill="#FFE07A"/>
<g fill="#5A3A2E">
<path d="M330 1400 L330 900 L360 860 L380 900 L400 860 L420 900 L440 860 L460 900 L470 1400Z"/>
<path d="M610 1400 L620 900 L640 860 L660 900 L680 860 L700 900 L720 860 L740 900 L750 1400Z"/>
</g>
<rect y="1300" width="1080" height="620" fill="#2FA7B8"/><path d="M0 1300 H1080 V1340 Q 540 1310 0 1340Z" fill="#5CC4D0"/>
<g stroke="#FFE7B0" stroke-width="6" stroke-linecap="round" opacity=".7"><path d="M440 1400 h200"/><path d="M470 1460 h140"/></g>
${palm(120,1700,1.1,'#2E7D4F')}${palm(980,1720,1.2,'#2E7D4F')}
<path d="M0 1640 Q 400 1580 1080 1660 V1920 H0Z" fill="#F4D9A6"/><path d="M0 1640 Q 400 1580 1080 1660" fill="none" stroke="#FFFFFF" stroke-width="10" opacity=".8"/></svg>`;

SC.switzerland = `<svg width="1080" height="1920" viewBox="0 0 1080 1920">${sky('gw','#7EC4F0','#BFE3F7','#EAF6FB')}
<g fill="#FFFFFF" opacity=".9"><ellipse cx="220" cy="380" rx="120" ry="40"/><ellipse cx="820" cy="300" rx="140" ry="44"/></g>
<path d="M-60 1300 L250 700 L420 1000 L600 620 L900 1120 L1020 900 L1140 1300Z" fill="#6E8FB0"/>
<path d="M250 700 L310 820 L270 800 L230 840 L200 800Z M600 620 L680 760 L630 740 L590 790 L550 740Z M1020 900 L1060 980 L1030 970 L990 1000Z" fill="#FFFFFF"/>
<path d="M0 1300 Q 300 1180 600 1280 T 1080 1250 V1920 H0Z" fill="#7CC36A"/>
<path d="M0 1500 Q 400 1420 1080 1520 V1920 H0Z" fill="#5FAE52"/>
<g transform="translate(760 1330)"><rect x="-90" y="0" width="180" height="120" fill="#C98A4B"/><path d="M-120 10 L0 -80 L120 10Z" fill="#8A3E2A"/><rect x="-25" y="60" width="50" height="60" fill="#6B3E22"/><rect x="-70" y="25" width="34" height="30" fill="#FFF3C9"/><rect x="36" y="25" width="34" height="30" fill="#FFF3C9"/></g>
<g transform="translate(100 1610)"><rect x="0" y="0" width="200" height="80" rx="16" fill="#D8322B"/><rect x="210" y="0" width="170" height="80" rx="16" fill="#D8322B"/><g fill="#FFF3C9"><rect x="20" y="16" width="40" height="30" rx="6"/><rect x="80" y="16" width="40" height="30" rx="6"/><rect x="140" y="16" width="40" height="30" rx="6"/><rect x="230" y="16" width="40" height="30" rx="6"/><rect x="290" y="16" width="40" height="30" rx="6"/></g><rect x="-40" y="86" width="500" height="8" fill="#5A4030"/></g></svg>`;

SC.maldives = `<svg width="1080" height="1920" viewBox="0 0 1080 1920">${sky('gm','#5EC8E8','#A9E6F2','#E8FAFC')}
<circle cx="860" cy="480" r="100" fill="#FFF6CF"/>
<g fill="#FFFFFF" opacity=".9"><ellipse cx="220" cy="420" rx="130" ry="40"/><ellipse cx="560" cy="300" rx="100" ry="32"/></g>
<rect y="1150" width="1080" height="770" fill="#19B5C9"/>
<path d="M0 1150 H1080 V1330 Q 540 1280 0 1330Z" fill="#3FD0DC"/>
<path d="M0 1400 Q 540 1340 1080 1420 V1920 H0Z" fill="#7FE3E6"/>
<ellipse cx="860" cy="1200" rx="190" ry="40" fill="#F6E2B3"/>
${palm(820,1200,0.75,'#2E8B57')}${palm(920,1205,0.6,'#2E8B57')}
<g>
<rect x="60" y="1120" width="700" height="10" fill="#8A5A2B"/>
<g fill="#8A5A2B"><rect x="90" y="1130" width="8" height="90"/><rect x="250" y="1130" width="8" height="90"/><rect x="410" y="1130" width="8" height="90"/><rect x="570" y="1130" width="8" height="90"/><rect x="730" y="1130" width="8" height="90"/></g>
<g><rect x="70" y="1040" width="130" height="80" fill="#F3E1C0"/><path d="M50 1050 L135 990 L220 1050Z" fill="#B57A45"/><rect x="115" y="1070" width="40" height="50" fill="#19B5C9" opacity=".6"/></g>
<g><rect x="300" y="1040" width="130" height="80" fill="#F3E1C0"/><path d="M280 1050 L365 990 L450 1050Z" fill="#B57A45"/><rect x="345" y="1070" width="40" height="50" fill="#19B5C9" opacity=".6"/></g>
<g><rect x="530" y="1040" width="130" height="80" fill="#F3E1C0"/><path d="M510 1050 L595 990 L680 1050Z" fill="#B57A45"/><rect x="575" y="1070" width="40" height="50" fill="#19B5C9" opacity=".6"/></g>
</g>
<g stroke="#D8F7F8" stroke-width="6" stroke-linecap="round" opacity=".8"><path d="M120 1300 h140"/><path d="M620 1360 h180"/><path d="M300 1500 h120"/><path d="M760 1600 h140"/></g>
<path d="M0 1760 Q 450 1700 1080 1780 V1920 H0Z" fill="#F6E2B3"/><path d="M0 1760 Q 450 1700 1080 1780" fill="none" stroke="#FFFFFF" stroke-width="10" opacity=".85"/></svg>`;
