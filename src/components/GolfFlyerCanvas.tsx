import type { HostTier, PaperConfig, ThemeId, ThemeOption } from '../types/print';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Low-ink monochrome line art & crisp charcoal type',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#18181B]', 'bg-[#94A3B8]'],
  },
  {
    id: 'fairway-green',
    name: 'Fairway Green',
    description: 'Vibrant fairway green geometry & daylight course scenes',
    isPro: true,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#3FA80A]', 'bg-[#111827]'],
  },
  {
    id: 'country-club',
    name: 'Country Club',
    description: 'Clubhouse ivory, heritage forest green & burnished gold',
    isPro: true,
    swatchClasses: ['bg-[#FAF8F2]', 'bg-[#154734]', 'bg-[#B68D40]'],
  },
  {
    id: 'twilight-gold',
    name: 'Twilight Gold',
    description: 'Midnight navy frames with golden-hour fairway accents',
    isPro: true,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#14213D]', 'bg-[#D49A2A]'],
  },
];

interface FlyerVectorPalette {
  isInkSaver: boolean;
  pageFill: string;
  outerRuleStroke: string | null;
  frameAccent: string;
  frameStrokeDetail: string | null;
  headlinePrimary: string;
  headlineAccent: string;
  sectionHeading: string;
  bodyText: string;
  bulletFill: string;
  badgeFill: string;
  badgeStroke: string | null;
  badgeText: string;
  footerBarFill: string;
  footerBarStroke: string | null;
  titleFont: string;
  bodyFont: string;
  // Scene 1: Ball on tee & driver
  skyTop: string;
  skyGlow: string;
  sunDisc: string;
  hillBack: string;
  hillMid: string;
  turfMid: string;
  turfFront: string;
  grassLight: string;
  grassDark: string;
  clubCrown: string;
  clubBody: string;
  clubFace: string;
  clubGroove: string;
  clubShaft: string;
  teeFill: string;
  teeHighlight: string;
  ballFill: string;
  ballShadow: string;
  ballDimple: string;
  ballStroke: string | null;
  // Scene 2: Putting green & flagstick
  puttSky: string;
  puttSkyBand: string;
  treeSilhouette: string;
  treeHighlight: string;
  greenLight: string;
  greenDark: string;
  cupShadow: string;
  cupRim: string;
  pinWood: string;
  pinHighlight: string;
  golferShirt: string;
  golferPants: string;
  golferSkin: string;
  golferCap: string;
}

const THEME_PALETTES: Record<ThemeId, FlyerVectorPalette> = {
  'ink-saver': {
    isInkSaver: true,
    pageFill: '#FFFFFF',
    outerRuleStroke: '#E2E8F0',
    frameAccent: '#18181B',
    frameStrokeDetail: null,
    headlinePrimary: '#111111',
    headlineAccent: '#3F3F46',
    sectionHeading: '#111111',
    bodyText: '#27272A',
    bulletFill: '#18181B',
    badgeFill: '#F4F4F5',
    badgeStroke: '#18181B',
    badgeText: '#111111',
    footerBarFill: '#F4F4F5',
    footerBarStroke: '#18181B',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    skyTop: '#FAFAFA',
    skyGlow: '#F1F5F9',
    sunDisc: '#FFFFFF',
    hillBack: '#E4E4E7',
    hillMid: '#D4D4D8',
    turfMid: '#E4E4E7',
    turfFront: '#D4D4D8',
    grassLight: '#A1A1AA',
    grassDark: '#52525B',
    clubCrown: '#3F3F46',
    clubBody: '#27272A',
    clubFace: '#71717A',
    clubGroove: '#E4E4E7',
    clubShaft: '#27272A',
    teeFill: '#D4D4D8',
    teeHighlight: '#FFFFFF',
    ballFill: '#FFFFFF',
    ballShadow: '#E4E4E7',
    ballDimple: '#A1A1AA',
    ballStroke: '#27272A',
    puttSky: '#FAFAFA',
    puttSkyBand: '#F4F4F5',
    treeSilhouette: '#A1A1AA',
    treeHighlight: '#D4D4D8',
    greenLight: '#F4F4F5',
    greenDark: '#E4E4E7',
    cupShadow: '#27272A',
    cupRim: '#71717A',
    pinWood: '#52525B',
    pinHighlight: '#A1A1AA',
    golferShirt: '#3F3F46',
    golferPants: '#18181B',
    golferSkin: '#A1A1AA',
    golferCap: '#18181B',
  },
  'fairway-green': {
    isInkSaver: false,
    pageFill: '#FFFFFF',
    outerRuleStroke: null,
    frameAccent: '#3FA80A',
    frameStrokeDetail: null,
    headlinePrimary: '#0E1111',
    headlineAccent: '#3FA80A',
    sectionHeading: '#3FA80A',
    bodyText: '#111827',
    bulletFill: '#111827',
    badgeFill: '#3FA80A',
    badgeStroke: null,
    badgeText: '#0E1111',
    footerBarFill: '#3FA80A',
    footerBarStroke: null,
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    skyTop: '#DDEFF8',
    skyGlow: '#F2FAFE',
    sunDisc: '#FFFBE6',
    hillBack: '#7CB342',
    hillMid: '#558B2F',
    turfMid: '#2E6B1E',
    turfFront: '#1E4D14',
    grassLight: '#4C9A2A',
    grassDark: '#163A10',
    clubCrown: '#374151',
    clubBody: '#1F2937',
    clubFace: '#6B7280',
    clubGroove: '#D1D5DB',
    clubShaft: '#111827',
    teeFill: '#D4E11E',
    teeHighlight: '#F4FA82',
    ballFill: '#FFFFFF',
    ballShadow: '#CBD5E1',
    ballDimple: '#94A3B8',
    ballStroke: null,
    puttSky: '#78BCE8',
    puttSkyBand: '#B7DDF5',
    treeSilhouette: '#1B3B1E',
    treeHighlight: '#2D5A27',
    greenLight: '#82B737',
    greenDark: '#6A9E28',
    cupShadow: '#1A2410',
    cupRim: '#E5E7EB',
    pinWood: '#7C4A22',
    pinHighlight: '#A86D3B',
    golferShirt: '#C81E1E',
    golferPants: '#111827',
    golferSkin: '#D6A47E',
    golferCap: '#1E293B',
  },
  'country-club': {
    isInkSaver: false,
    pageFill: '#FAF8F2',
    outerRuleStroke: '#DDD5C4',
    frameAccent: '#154734',
    frameStrokeDetail: '#B68D40',
    headlinePrimary: '#154734',
    headlineAccent: '#B68D40',
    sectionHeading: '#154734',
    bodyText: '#2C2A25',
    bulletFill: '#B68D40',
    badgeFill: '#B68D40',
    badgeStroke: '#154734',
    badgeText: '#FAF8F2',
    footerBarFill: '#154734',
    footerBarStroke: null,
    titleFont: '"Times", Georgia, serif',
    bodyFont: '"Times", Georgia, serif',
    skyTop: '#ECE7D9',
    skyGlow: '#F7F4EA',
    sunDisc: '#FFF9E6',
    hillBack: '#6E8F78',
    hillMid: '#3D6B52',
    turfMid: '#23523B',
    turfFront: '#143827',
    grassLight: '#497A5E',
    grassDark: '#0E2A1D',
    clubCrown: '#3B3F42',
    clubBody: '#202426',
    clubFace: '#7C8285',
    clubGroove: '#D6D9DB',
    clubShaft: '#1D2124',
    teeFill: '#C8A152',
    teeHighlight: '#E6CB88',
    ballFill: '#FFFFFF',
    ballShadow: '#D7D2C5',
    ballDimple: '#9E9788',
    ballStroke: null,
    puttSky: '#C7D6CE',
    puttSkyBand: '#E5ECE7',
    treeSilhouette: '#163526',
    treeHighlight: '#27543D',
    greenLight: '#5C8A67',
    greenDark: '#477253',
    cupShadow: '#122419',
    cupRim: '#EFECE3',
    pinWood: '#9A7432',
    pinHighlight: '#C9A45B',
    golferShirt: '#B68D40',
    golferPants: '#182420',
    golferSkin: '#D3A682',
    golferCap: '#154734',
  },
  'twilight-gold': {
    isInkSaver: false,
    pageFill: '#FFFFFF',
    outerRuleStroke: null,
    frameAccent: '#14213D',
    frameStrokeDetail: '#D49A2A',
    headlinePrimary: '#14213D',
    headlineAccent: '#C58B1E',
    sectionHeading: '#14213D',
    bodyText: '#1E293B',
    bulletFill: '#D49A2A',
    badgeFill: '#D49A2A',
    badgeStroke: null,
    badgeText: '#14213D',
    footerBarFill: '#14213D',
    footerBarStroke: null,
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    skyTop: '#1E2F54',
    skyGlow: '#324B78',
    sunDisc: '#F3C969',
    hillBack: '#39556F',
    hillMid: '#264454',
    turfMid: '#1C3F37',
    turfFront: '#112B25',
    grassLight: '#2E6150',
    grassDark: '#0D211D',
    clubCrown: '#475569',
    clubBody: '#1E293B',
    clubFace: '#94A3B8',
    clubGroove: '#E2E8F0',
    clubShaft: '#0F172A',
    teeFill: '#E5AE3B',
    teeHighlight: '#F9DB8D',
    ballFill: '#FFFFFF',
    ballShadow: '#CBD5E1',
    ballDimple: '#94A3B8',
    ballStroke: null,
    puttSky: '#1B2D52',
    puttSkyBand: '#E5AE4E',
    treeSilhouette: '#132238',
    treeHighlight: '#243C5E',
    greenLight: '#3C6E52',
    greenDark: '#2B553E',
    cupShadow: '#0D1726',
    cupRim: '#E2E8F0',
    pinWood: '#C58B1E',
    pinHighlight: '#F1C76B',
    golferShirt: '#E2E8F0',
    golferPants: '#0F172A',
    golferSkin: '#D1A07A',
    golferCap: '#D49A2A',
  },
};

export interface GolfFlyerData {
  headlineTop: string;
  headlineBottom: string;
  tagline: string;
  showBadge: boolean;
  badgeTop: string;
  badgeBottom: string;
  highlightsHeading: string;
  highlights: string[];
  contactHeading: string;
  phone: string;
  website: string;
  address: string;
}

export interface GolfFlyerCanvasProps {
  data: GolfFlyerData;
  paper: PaperConfig;
  themeId: ThemeId;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

function clampText(text: string, maxChars: number): string {
  const cleaned = text.trim();
  if (cleaned.length <= maxChars) {
    return cleaned;
  }
  return `${cleaned.slice(0, Math.max(1, maxChars - 1)).trimEnd()}…`;
}

function wrapLines(text: string, maxCharsPerLine: number, maxLines: number): string[] {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) {
    return [];
  }

  const words = cleaned.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word.length > maxCharsPerLine ? `${word.slice(0, maxCharsPerLine - 1)}…` : word;
      continue;
    }

    if (current.length + 1 + word.length <= maxCharsPerLine) {
      current = `${current} ${word}`;
    } else {
      lines.push(current);
      if (lines.length === maxLines) {
        lines[maxLines - 1] = clampText(lines[maxLines - 1], maxCharsPerLine);
        return lines;
      }
      current = word.length > maxCharsPerLine ? `${word.slice(0, maxCharsPerLine - 1)}…` : word;
    }
  }

  if (current && lines.length < maxLines) {
    lines.push(current);
  }

  return lines;
}

function fitFontSize(text: string, maxWidth: number, baseSize: number, minSize: number, charFactor = 0.62): number {
  const len = Math.max(1, text.trim().length);
  const estimatedWidth = len * baseSize * charFactor;
  if (estimatedWidth <= maxWidth) {
    return baseSize;
  }
  return Math.max(minSize, (maxWidth / (len * charFactor)));
}

function hexagonPoints(cx: number, cy: number, radius: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 6; i += 1) {
    const angleRad = (Math.PI / 180) * (60 * i);
    const x = cx + radius * Math.cos(angleRad);
    const y = cy + radius * Math.sin(angleRad);
    pts.push(`${x.toFixed(2)},${y.toFixed(2)}`);
  }
  return pts.join(' ');
}

function fmtPt(x: number, y: number): string {
  return `${x.toFixed(2)},${y.toFixed(2)}`;
}

export function GolfFlyerCanvas({
  data,
  paper,
  themeId,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: GolfFlyerCanvasProps) {
  const palette = THEME_PALETTES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt, marginPt } = paper;
  const innerX = marginPt;
  const innerY = marginPt;
  const innerW = widthPt - marginPt * 2;
  const innerH = heightPt - marginPt * 2;

  const px = (rx: number) => innerX + innerW * rx;
  const py = (ry: number) => innerY + innerH * ry;
  const s = Math.min(innerW / 540, innerH / 720);

  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  // Stroke width and safe-margin inset for the two angled geometric visual frames
  const frameStrokeW = 9 * s;
  const halfStroke = frameStrokeW / 2;

  // --- Top-Left Angled Frame Geometry ---
  const tlLeft = innerX;
  const tlTop = innerY + halfStroke;
  const tlBottom = py(0.405) - halfStroke;
  const tlMidY = (tlTop + tlBottom) / 2;
  const tlShoulderX = px(0.365);
  const tlPeakX = px(0.488);
  const tlBoxRight = px(0.502);

  // Golf ball & tee anchors inside top-left scene
  const ballCx = px(0.155);
  const ballCy = tlTop + (tlBottom - tlTop) * 0.455;
  const ballR = 36 * s;
  const teeTopY = ballCy + ballR * 0.88;
  const teeBottomY = tlBottom - 26 * s;

  // Dimple pattern offsets (normalized to ball radius)
  const dimpleCoords: [number, number][] = [
    [-0.48, -0.36], [-0.16, -0.44], [0.18, -0.42], [0.48, -0.30],
    [-0.62, -0.06], [-0.30, -0.10], [0.02, -0.12], [0.34, -0.08], [0.62, 0.02],
    [-0.50, 0.24], [-0.18, 0.22], [0.15, 0.22], [0.46, 0.28],
    [-0.24, 0.50], [0.08, 0.52], [0.36, 0.50],
  ];

  // --- Bottom-Right Angled Frame Geometry ---
  const brRight = innerX + innerW;
  const brTop = py(0.585) + halfStroke;
  const brBottom = innerY + innerH - halfStroke;
  const brMidY = (brTop + brBottom) / 2;
  const brShoulderX = px(0.618);
  const brPeakX = px(0.492);
  const brBoxLeft = px(0.478);

  // Putting green scene anchors
  const puttHorizonY = brTop + (brBottom - brTop) * 0.65;
  const pinX = px(0.688);
  const pinW = 10.5 * s;
  const cupCx = px(0.716);
  const cupCy = brBottom - 21 * s;
  const puttBallCx = px(0.736);
  const puttBallCy = brBottom - 36 * s;
  const puttBallR = 16.5 * s;

  // Golfer silhouette anchor in putting green scene
  const golferX = px(0.835);
  const golferFeetY = puttHorizonY + 12 * s;

  // --- Bottom-Left Angled Accent Bar ---
  const barTopY = py(0.934);
  const barBottomY = innerY + innerH;
  const barTopRightX = px(0.486);
  const barBottomRightX = px(0.532);

  // --- Right Column Typography & Badge ---
  const headlineRightX = px(0.955);
  const headlineMaxW = innerW * 0.445;
  const headlineTopText = (data.headlineTop.trim() || 'GOLF').toUpperCase();
  const headlineBottomText = (data.headlineBottom.trim() || 'LESSON').toUpperCase();
  const headlineTopSize = fitFontSize(headlineTopText, headlineMaxW, 56 * s, 26 * s, 0.64);
  const headlineBottomSize = fitFontSize(headlineBottomText, headlineMaxW, 56 * s, 26 * s, 0.64);

  const taglineX = px(0.535);
  const taglineLines = wrapLines(
    data.tagline.trim() ||
      'Golf teaches us that hard work, focus, and persistence can turn any challenge into a victory',
    26,
    5
  );

  // Promotional Hexagon Badge
  const badgeCx = px(0.738);
  const badgeCy = py(0.488);
  const badgeR = 49 * s;
  const badgeTopText = data.badgeTop.trim();
  const badgeBottomText = data.badgeBottom.trim();
  const hasBadgeText = Boolean(badgeTopText || badgeBottomText);
  const badgeTopSize = fitFontSize(badgeTopText || '35%', badgeR * 1.48, 25 * s, 14 * s, 0.62);
  const badgeBottomSize = fitFontSize(badgeBottomText || 'OFF', badgeR * 1.48, 23 * s, 13 * s, 0.62);

  // --- Left Column Highlights & Contact ---
  const leftColX = px(0.068);
  const highlightsHeadingText = (
    data.highlightsHeading.trim() || 'OUR GOLF LESSONS INCLUDE'
  ).toUpperCase();
  const activeHighlights = data.highlights
    .map((item) => item.trim())
    .filter((item) => item.length > 0);
  const renderedHighlights =
    activeHighlights.length > 0
      ? activeHighlights
      : ['Personalized instruction', 'Cutting-edge technology', 'Practice and play'];

  const highlightCount = renderedHighlights.length;
  const highlightStartY = highlightCount >= 5 ? py(0.515) : py(0.542);
  const highlightStepY =
    highlightCount >= 6
      ? 16.5 * s
      : highlightCount === 5
        ? 18.5 * s
        : highlightCount === 4
          ? 20.5 * s
          : 22 * s;
  const highlightListStartY = highlightStartY + 26 * s;
  const lastHighlightY =
    highlightListStartY + (renderedHighlights.length - 1) * highlightStepY;

  const contactHeadingText = (data.contactHeading.trim() || 'CONTACT US').toUpperCase();
  const contactTopY = Math.min(
    py(0.752),
    Math.max(py(0.708), lastHighlightY + 34 * s)
  );
  const contactLines = [
    data.phone.trim(),
    data.website.trim(),
    data.address.trim(),
  ].filter((line) => line.length > 0);

  const ariaLabel = `${headlineTopText} ${headlineBottomText} Flyer - ${paper.shortLabel}`;

  return (
    <div
      className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
    >
      <svg
        ref={(el) => onRegisterSvg(0, el)}
        xmlns="http://www.w3.org/2000/svg"
        width={widthPt}
        height={heightPt}
        viewBox={`0 0 ${widthPt} ${heightPt}`}
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-auto block"
        role="img"
        aria-label={ariaLabel}
      >
        {/* Full-bleed flat paper background */}
        <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.pageFill} />

        {/* Subtle optional safe-margin hairline for Country Club / Ink Saver framing */}
        {palette.outerRuleStroke ? (
          <rect
            x={innerX}
            y={innerY}
            width={innerW}
            height={innerH}
            fill="none"
            stroke={palette.outerRuleStroke}
            strokeWidth={0.75}
          />
        ) : null}

        {/* ================================================================ */}
        {/* 1. TOP-LEFT VECTOR GOLF SCENE (Golf Ball on Tee & Driver)        */}
        {/* ================================================================ */}
        <g>
          {/* Sky backdrop */}
          <rect
            x={tlLeft}
            y={tlTop}
            width={tlBoxRight - tlLeft}
            height={tlBottom - tlTop}
            fill={palette.skyTop}
          />

          {/* Sunlit morning glow bands (flat concentric circles, no gradients/filters) */}
          <circle
            cx={tlLeft + 52 * s}
            cy={tlTop + 42 * s}
            r={74 * s}
            fill={palette.skyGlow}
          />
          <circle
            cx={tlLeft + 46 * s}
            cy={tlTop + 36 * s}
            r={30 * s}
            fill={palette.sunDisc}
          />

          {/* Distant rolling course trees & hills */}
          <path
            d={`M ${tlLeft} ${tlTop + (tlBottom - tlTop) * 0.56}
                Q ${px(0.14)} ${tlTop + (tlBottom - tlTop) * 0.34}, ${px(0.28)} ${tlTop + (tlBottom - tlTop) * 0.44}
                Q ${px(0.38)} ${tlTop + (tlBottom - tlTop) * 0.14}, ${tlBoxRight} ${tlTop + (tlBottom - tlTop) * 0.24}
                L ${tlBoxRight} ${tlBottom}
                L ${tlLeft} ${tlBottom} Z`}
            fill={palette.hillBack}
          />
          <path
            d={`M ${tlLeft} ${tlTop + (tlBottom - tlTop) * 0.62}
                Q ${px(0.20)} ${tlTop + (tlBottom - tlTop) * 0.50}, ${px(0.34)} ${tlTop + (tlBottom - tlTop) * 0.55}
                Q ${px(0.43)} ${tlTop + (tlBottom - tlTop) * 0.44}, ${tlBoxRight} ${tlTop + (tlBottom - tlTop) * 0.49}
                L ${tlBoxRight} ${tlBottom}
                L ${tlLeft} ${tlBottom} Z`}
            fill={palette.hillMid}
          />

          {/* Midground & foreground lush fairway turf */}
          <rect
            x={tlLeft}
            y={tlTop + (tlBottom - tlTop) * 0.64}
            width={tlBoxRight - tlLeft}
            height={(tlBottom - tlTop) * 0.36}
            fill={palette.turfMid}
          />
          <path
            d={`M ${tlLeft} ${tlTop + (tlBottom - tlTop) * 0.72}
                Q ${px(0.22)} ${tlTop + (tlBottom - tlTop) * 0.66}, ${tlBoxRight} ${tlTop + (tlBottom - tlTop) * 0.73}
                L ${tlBoxRight} ${tlBottom}
                L ${tlLeft} ${tlBottom} Z`}
            fill={palette.turfFront}
          />

          {/* Driver Club Shaft & Hosel */}
          <polygon
            points={[
              fmtPt(px(0.268), ballCy + 42 * s),
              fmtPt(px(0.442), tlTop + 44 * s),
              fmtPt(px(0.454), tlTop + 52 * s),
              fmtPt(px(0.282), ballCy + 52 * s),
            ].join(' ')}
            fill={palette.clubShaft}
          />
          <polygon
            points={[
              fmtPt(px(0.264), ballCy + 44 * s),
              fmtPt(px(0.302), ballCy + 8 * s),
              fmtPt(px(0.314), ballCy + 16 * s),
              fmtPt(px(0.278), ballCy + 52 * s),
            ].join(' ')}
            fill={palette.clubCrown}
          />

          {/* Driver Clubhead behind the golf ball */}
          <path
            d={`M ${tlLeft} ${ballCy - 2 * s}
                Q ${px(0.11)} ${ballCy - 14 * s}, ${px(0.235)} ${ballCy + 4 * s}
                Q ${px(0.292)} ${ballCy + 14 * s}, ${px(0.282)} ${ballCy + 52 * s}
                Q ${px(0.21)} ${ballCy + 72 * s}, ${tlLeft} ${ballCy + 64 * s} Z`}
            fill={palette.clubBody}
          />
          {/* Clubhead top metallic crown highlight */}
          <path
            d={`M ${tlLeft} ${ballCy - 1 * s}
                Q ${px(0.11)} ${ballCy - 12 * s}, ${px(0.228)} ${ballCy + 5 * s}
                Q ${px(0.13)} ${ballCy + 8 * s}, ${tlLeft} ${ballCy + 12 * s} Z`}
            fill={palette.clubCrown}
          />
          {/* Clubface hitting area + precision scorelines */}
          <path
            d={`M ${tlLeft + 4 * s} ${ballCy + 15 * s}
                Q ${px(0.13)} ${ballCy + 13 * s}, ${px(0.242)} ${ballCy + 20 * s}
                L ${px(0.235)} ${ballCy + 52 * s}
                Q ${px(0.13)} ${ballCy + 58 * s}, ${tlLeft + 4 * s} ${ballCy + 53 * s} Z`}
            fill={palette.clubFace}
          />
          {[0, 1, 2, 3].map((idx) => {
            const gy = ballCy + (24 + idx * 7.5) * s;
            return (
              <line
                key={idx}
                x1={tlLeft + 12 * s}
                y1={gy}
                x2={px(0.225)}
                y2={gy + 2 * s}
                stroke={palette.clubGroove}
                strokeWidth={1.1 * s}
              />
            );
          })}

          {/* Golf Tee */}
          <polygon
            points={[
              fmtPt(ballCx - 11 * s, teeTopY),
              fmtPt(ballCx + 11 * s, teeTopY),
              fmtPt(ballCx + 5.5 * s, teeTopY + 11 * s),
              fmtPt(ballCx + 3.2 * s, teeBottomY),
              fmtPt(ballCx - 3.2 * s, teeBottomY),
              fmtPt(ballCx - 5.5 * s, teeTopY + 11 * s),
            ].join(' ')}
            fill={palette.teeFill}
            stroke={palette.isInkSaver ? '#27272A' : 'none'}
            strokeWidth={palette.isInkSaver ? 1 * s : 0}
          />
          <polygon
            points={[
              fmtPt(ballCx - 5 * s, teeTopY + 4 * s),
              fmtPt(ballCx - 1 * s, teeTopY + 4 * s),
              fmtPt(ballCx - 0.8 * s, teeBottomY - 6 * s),
              fmtPt(ballCx - 2.6 * s, teeBottomY - 6 * s),
            ].join(' ')}
            fill={palette.teeHighlight}
          />

          {/* Dimpled Golf Ball */}
          <circle
            cx={ballCx}
            cy={ballCy}
            r={ballR}
            fill={palette.ballFill}
            stroke={palette.ballStroke ?? 'none'}
            strokeWidth={palette.ballStroke ? 1.4 * s : 0}
          />
          {/* Flat lower-right shading crescent */}
          <path
            d={`M ${ballCx - ballR * 0.72} ${ballCy + ballR * 0.68}
                A ${ballR} ${ballR} 0 0 0 ${ballCx + ballR * 0.68} ${ballCy - ballR * 0.72}
                A ${ballR * 1.06} ${ballR * 1.06} 0 0 1 ${ballCx - ballR * 0.72} ${ballCy + ballR * 0.68} Z`}
            fill={palette.ballShadow}
          />
          {/* Subtle dimples */}
          {dimpleCoords.map(([dx, dy], idx) => (
            <circle
              key={idx}
              cx={ballCx + dx * ballR}
              cy={ballCy + dy * ballR}
              r={2.15 * s}
              fill={palette.ballDimple}
            />
          ))}
          {palette.ballStroke ? (
            <circle
              cx={ballCx}
              cy={ballCy}
              r={ballR}
              fill="none"
              stroke={palette.ballStroke}
              strokeWidth={1.4 * s}
            />
          ) : null}

          {/* Foreground Grass Blades overlapping tee base */}
          <polygon
            points={[
              fmtPt(tlLeft, tlBottom),
              fmtPt(tlLeft + 18 * s, tlBottom - 46 * s),
              fmtPt(tlLeft + 34 * s, tlBottom - 18 * s),
              fmtPt(tlLeft + 54 * s, tlBottom - 52 * s),
              fmtPt(tlLeft + 74 * s, tlBottom - 16 * s),
              fmtPt(tlLeft + 96 * s, tlBottom - 42 * s),
              fmtPt(tlLeft + 114 * s, tlBottom - 14 * s),
              fmtPt(tlLeft + 138 * s, tlBottom - 48 * s),
              fmtPt(tlLeft + 162 * s, tlBottom - 16 * s),
              fmtPt(tlLeft + 188 * s, tlBottom - 44 * s),
              fmtPt(tlLeft + 212 * s, tlBottom - 18 * s),
              fmtPt(tlLeft + 236 * s, tlBottom - 40 * s),
              fmtPt(tlBoxRight, tlBottom),
            ].join(' ')}
            fill={palette.grassLight}
          />
          <polygon
            points={[
              fmtPt(tlLeft, tlBottom),
              fmtPt(tlLeft + 26 * s, tlBottom - 32 * s),
              fmtPt(tlLeft + 46 * s, tlBottom - 10 * s),
              fmtPt(tlLeft + 68 * s, tlBottom - 34 * s),
              fmtPt(tlLeft + 88 * s, tlBottom - 8 * s),
              fmtPt(tlLeft + 112 * s, tlBottom - 30 * s),
              fmtPt(tlLeft + 132 * s, tlBottom - 8 * s),
              fmtPt(tlLeft + 158 * s, tlBottom - 32 * s),
              fmtPt(tlLeft + 180 * s, tlBottom - 10 * s),
              fmtPt(tlLeft + 204 * s, tlBottom - 26 * s),
              fmtPt(tlBoxRight, tlBottom),
            ].join(' ')}
            fill={palette.grassDark}
          />

          {/* Razor-sharp zero-clipPath exterior masks for the angled chevron */}
          <polygon
            points={[
              fmtPt(tlShoulderX, innerY),
              fmtPt(tlBoxRight + 4, innerY),
              fmtPt(tlBoxRight + 4, tlMidY),
              fmtPt(tlPeakX, tlMidY),
            ].join(' ')}
            fill={palette.pageFill}
          />
          <polygon
            points={[
              fmtPt(tlPeakX, tlMidY),
              fmtPt(tlBoxRight + 4, tlMidY),
              fmtPt(tlBoxRight + 4, tlBottom + halfStroke + 2),
              fmtPt(tlShoulderX, tlBottom + halfStroke + 2),
            ].join(' ')}
            fill={palette.pageFill}
          />

          {/* Bold Geometric Accent Chevron Frame (Top-Left) */}
          <polyline
            points={[
              fmtPt(tlLeft, tlTop),
              fmtPt(tlShoulderX, tlTop),
              fmtPt(tlPeakX, tlMidY),
              fmtPt(tlShoulderX, tlBottom),
              fmtPt(tlLeft, tlBottom),
            ].join(' ')}
            fill="none"
            stroke={palette.frameAccent}
            strokeWidth={frameStrokeW}
            strokeLinejoin="miter"
            strokeLinecap="butt"
          />
          {palette.frameStrokeDetail ? (
            <polyline
              points={[
                fmtPt(tlLeft, tlTop + 6 * s),
                fmtPt(tlShoulderX - 3.5 * s, tlTop + 6 * s),
                fmtPt(tlPeakX - 7 * s, tlMidY),
                fmtPt(tlShoulderX - 3.5 * s, tlBottom - 6 * s),
                fmtPt(tlLeft, tlBottom - 6 * s),
              ].join(' ')}
              fill="none"
              stroke={palette.frameStrokeDetail}
              strokeWidth={1.6 * s}
              strokeLinejoin="miter"
            />
          ) : null}
        </g>

        {/* ================================================================ */}
        {/* 2. BOTTOM-RIGHT VECTOR GOLF SCENE (Putting Green & Flagstick)    */}
        {/* ================================================================ */}
        <g>
          {/* Sky backdrop */}
          <rect
            x={brBoxLeft}
            y={brTop}
            width={brRight - brBoxLeft}
            height={brBottom - brTop}
            fill={palette.puttSky}
          />
          {/* Lower sky horizon glow band */}
          <rect
            x={brBoxLeft}
            y={puttHorizonY - 62 * s}
            width={brRight - brBoxLeft}
            height={66 * s}
            fill={palette.puttSkyBand}
          />

          {/* Distant course treeline */}
          <path
            d={`M ${brBoxLeft} ${puttHorizonY}
                L ${brBoxLeft} ${puttHorizonY - 68 * s}
                Q ${px(0.56)} ${puttHorizonY - 96 * s}, ${px(0.64)} ${puttHorizonY - 72 * s}
                Q ${px(0.71)} ${puttHorizonY - 82 * s}, ${px(0.76)} ${puttHorizonY - 52 * s}
                Q ${px(0.84)} ${puttHorizonY - 66 * s}, ${px(0.92)} ${puttHorizonY - 48 * s}
                Q ${px(0.97)} ${puttHorizonY - 58 * s}, ${brRight} ${puttHorizonY - 46 * s}
                L ${brRight} ${puttHorizonY + 4 * s} Z`}
            fill={palette.treeSilhouette}
          />
          <path
            d={`M ${brBoxLeft} ${puttHorizonY}
                Q ${px(0.58)} ${puttHorizonY - 52 * s}, ${px(0.68)} ${puttHorizonY - 38 * s}
                Q ${px(0.80)} ${puttHorizonY - 46 * s}, ${brRight} ${puttHorizonY - 24 * s}
                L ${brRight} ${puttHorizonY + 4 * s} Z`}
            fill={palette.treeHighlight}
          />

          {/* Manicured Putting Green with mowed stripe bands */}
          <rect
            x={brBoxLeft}
            y={puttHorizonY}
            width={brRight - brBoxLeft}
            height={brBottom - puttHorizonY}
            fill={palette.greenLight}
          />
          {[0, 1, 2, 3].map((bandIdx) => {
            const bandH = (brBottom - puttHorizonY) / 7;
            const by = puttHorizonY + bandIdx * 2 * bandH;
            return (
              <rect
                key={bandIdx}
                x={brBoxLeft}
                y={by}
                width={brRight - brBoxLeft}
                height={bandH}
                fill={palette.greenDark}
              />
            );
          })}

          {/* Golfer Silhouette Putting in Background */}
          <g>
            {/* Subtle turf shadow under golfer */}
            <ellipse
              cx={golferX}
              cy={golferFeetY + 2 * s}
              rx={16 * s}
              ry={3.2 * s}
              fill={palette.cupShadow}
            />
            {/* Legs / tailored trousers */}
            <polygon
              points={[
                fmtPt(golferX - 8 * s, golferFeetY - 44 * s),
                fmtPt(golferX + 9 * s, golferFeetY - 44 * s),
                fmtPt(golferX + 12 * s, golferFeetY),
                fmtPt(golferX + 4 * s, golferFeetY),
                fmtPt(golferX + 1 * s, golferFeetY - 24 * s),
                fmtPt(golferX - 4 * s, golferFeetY),
                fmtPt(golferX - 11 * s, golferFeetY),
              ].join(' ')}
              fill={palette.golferPants}
            />
            {/* Polo Shirt Torso (leaning slightly forward in putting posture) */}
            <polygon
              points={[
                fmtPt(golferX - 13 * s, golferFeetY - 82 * s),
                fmtPt(golferX + 7 * s, golferFeetY - 84 * s),
                fmtPt(golferX + 11 * s, golferFeetY - 43 * s),
                fmtPt(golferX - 9 * s, golferFeetY - 43 * s),
              ].join(' ')}
              fill={palette.golferShirt}
            />
            {/* Arms holding putter */}
            <polygon
              points={[
                fmtPt(golferX - 13 * s, golferFeetY - 80 * s),
                fmtPt(golferX - 24 * s, golferFeetY - 50 * s),
                fmtPt(golferX - 18 * s, golferFeetY - 47 * s),
                fmtPt(golferX - 6 * s, golferFeetY - 72 * s),
              ].join(' ')}
              fill={palette.golferShirt}
            />
            {/* Putter Shaft & Head */}
            <line
              x1={golferX - 20 * s}
              y1={golferFeetY - 50 * s}
              x2={golferX - 28 * s}
              y2={golferFeetY - 2 * s}
              stroke={palette.golferPants}
              strokeWidth={1.8 * s}
            />
            <rect
              x={golferX - 33 * s}
              y={golferFeetY - 4 * s}
              width={9 * s}
              height={3.2 * s}
              fill={palette.golferPants}
            />
            {/* Head & Visor Cap */}
            <circle
              cx={golferX - 6 * s}
              cy={golferFeetY - 94 * s}
              r={8.5 * s}
              fill={palette.golferSkin}
            />
            <path
              d={`M ${golferX - 15 * s} ${golferFeetY - 95 * s}
                  A 9 9 0 0 1 ${golferX + 3 * s} ${golferFeetY - 95 * s}
                  L ${golferX - 18 * s} ${golferFeetY - 94 * s} Z`}
              fill={palette.golferCap}
            />
          </g>

          {/* Putting Cup Hole & Rim */}
          <ellipse
            cx={cupCx}
            cy={cupCy}
            rx={31 * s}
            ry={6.5 * s}
            fill={palette.cupRim}
          />
          <ellipse
            cx={cupCx}
            cy={cupCy + 0.8 * s}
            rx={27 * s}
            ry={5 * s}
            fill={palette.cupShadow}
          />

          {/* Golf Ball Resting Beside Flagstick & Cup */}
          <ellipse
            cx={puttBallCx + 1 * s}
            cy={puttBallCy + puttBallR - 1 * s}
            rx={13 * s}
            ry={3.2 * s}
            fill={palette.cupShadow}
          />
          <circle
            cx={puttBallCx}
            cy={puttBallCy}
            r={puttBallR}
            fill={palette.ballFill}
            stroke={palette.ballStroke ?? 'none'}
            strokeWidth={palette.ballStroke ? 1.2 * s : 0}
          />
          <path
            d={`M ${puttBallCx - puttBallR * 0.65} ${puttBallCy + puttBallR * 0.72}
                A ${puttBallR} ${puttBallR} 0 0 0 ${puttBallCx + puttBallR * 0.72} ${puttBallCy - puttBallR * 0.65}
                A ${puttBallR * 1.05} ${puttBallR * 1.05} 0 0 1 ${puttBallCx - puttBallR * 0.65} ${puttBallCy + puttBallR * 0.72} Z`}
            fill={palette.ballShadow}
          />
          {[
            [-0.36, -0.28], [0.06, -0.34], [0.38, -0.14],
            [-0.40, 0.14], [0.0, 0.08], [0.34, 0.24], [-0.14, 0.42],
          ].map(([dx, dy], idx) => (
            <circle
              key={idx}
              cx={puttBallCx + dx * puttBallR}
              cy={puttBallCy + dy * puttBallR}
              r={1.15 * s}
              fill={palette.ballDimple}
            />
          ))}

          {/* Foreground Tall Wooden/Brass Flagstick Pole */}
          <rect
            x={pinX}
            y={brTop}
            width={pinW}
            height={cupCy - brTop + 2 * s}
            fill={palette.pinWood}
          />
          <rect
            x={pinX + 1.8 * s}
            y={brTop}
            width={2.6 * s}
            height={cupCy - brTop + 1 * s}
            fill={palette.pinHighlight}
          />

          {/* Razor-sharp zero-clipPath exterior masks for bottom-right chevron */}
          <polygon
            points={[
              fmtPt(brBoxLeft - 4, brTop - halfStroke - 2),
              fmtPt(brShoulderX, brTop - halfStroke - 2),
              fmtPt(brPeakX, brMidY),
              fmtPt(brBoxLeft - 4, brMidY),
            ].join(' ')}
            fill={palette.pageFill}
          />
          <polygon
            points={[
              fmtPt(brBoxLeft - 4, brMidY),
              fmtPt(brPeakX, brMidY),
              fmtPt(brShoulderX, innerY + innerH + 2),
              fmtPt(brBoxLeft - 4, innerY + innerH + 2),
            ].join(' ')}
            fill={palette.pageFill}
          />

          {/* Bold Geometric Accent Chevron Frame (Bottom-Right) */}
          <polyline
            points={[
              fmtPt(brRight, brTop),
              fmtPt(brShoulderX, brTop),
              fmtPt(brPeakX, brMidY),
              fmtPt(brShoulderX, brBottom),
              fmtPt(brRight, brBottom),
            ].join(' ')}
            fill="none"
            stroke={palette.frameAccent}
            strokeWidth={frameStrokeW}
            strokeLinejoin="miter"
            strokeLinecap="butt"
          />
          {palette.frameStrokeDetail ? (
            <polyline
              points={[
                fmtPt(brRight, brTop + 6 * s),
                fmtPt(brShoulderX + 3.5 * s, brTop + 6 * s),
                fmtPt(brPeakX + 7 * s, brMidY),
                fmtPt(brShoulderX + 3.5 * s, brBottom - 6 * s),
                fmtPt(brRight, brBottom - 6 * s),
              ].join(' ')}
              fill="none"
              stroke={palette.frameStrokeDetail}
              strokeWidth={1.6 * s}
              strokeLinejoin="miter"
            />
          ) : null}
        </g>

        {/* ================================================================ */}
        {/* 3. BOTTOM-LEFT ANGLED ACCENT TRAPEZOID BAR                       */}
        {/* ================================================================ */}
        <polygon
          points={[
            fmtPt(innerX, barTopY),
            fmtPt(barTopRightX, barTopY),
            fmtPt(barBottomRightX, barBottomY),
            fmtPt(innerX, barBottomY),
          ].join(' ')}
          fill={palette.footerBarFill}
          stroke={palette.footerBarStroke ?? 'none'}
          strokeWidth={palette.footerBarStroke ? 1.5 * s : 0}
        />

        {/* ================================================================ */}
        {/* 4. TOP-RIGHT DISPLAY HEADLINE & INTRO TAGLINE                    */}
        {/* ================================================================ */}
        <g>
          <text
            x={headlineRightX}
            y={py(0.145)}
            fill={palette.headlinePrimary}
            fontFamily={palette.titleFont}
            fontSize={headlineTopSize}
            fontWeight={700}
            letterSpacing={1.2 * s}
            textAnchor="end"
            dominantBaseline="alphabetic"
          >
            {headlineTopText}
          </text>
          <text
            x={headlineRightX}
            y={py(0.228)}
            fill={palette.headlineAccent}
            fontFamily={palette.titleFont}
            fontSize={headlineBottomSize}
            fontWeight={700}
            letterSpacing={1.2 * s}
            textAnchor="end"
            dominantBaseline="alphabetic"
          >
            {headlineBottomText}
          </text>

          {/* Word-wrapped Motivational Tagline */}
          {taglineLines.map((line, index) => (
            <text
              key={index}
              x={taglineX}
              y={py(0.295) + index * 19.5 * s}
              fill={palette.bodyText}
              fontFamily={palette.bodyFont}
              fontSize={13 * s}
              fontWeight={400}
              dominantBaseline="alphabetic"
            >
              {line}
            </text>
          ))}
        </g>

        {/* ================================================================ */}
        {/* 5. CENTER-RIGHT PROMOTIONAL HEXAGON BADGE (Toggleable)           */}
        {/* ================================================================ */}
        {data.showBadge && hasBadgeText ? (
          <g>
            <polygon
              points={hexagonPoints(badgeCx, badgeCy, badgeR)}
              fill={palette.badgeFill}
              stroke={palette.badgeStroke ?? 'none'}
              strokeWidth={palette.badgeStroke ? 2 * s : 0}
            />
            {badgeTopText && badgeBottomText ? (
              <>
                <text
                  x={badgeCx}
                  y={badgeCy - 4 * s}
                  fill={palette.badgeText}
                  fontFamily={palette.titleFont}
                  fontSize={badgeTopSize}
                  fontWeight={700}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  {badgeTopText}
                </text>
                <text
                  x={badgeCx}
                  y={badgeCy + 22 * s}
                  fill={palette.badgeText}
                  fontFamily={palette.titleFont}
                  fontSize={badgeBottomSize}
                  fontWeight={700}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  {badgeBottomText}
                </text>
              </>
            ) : (
              <text
                x={badgeCx}
                y={badgeCy + 8 * s}
                fill={palette.badgeText}
                fontFamily={palette.titleFont}
                fontSize={badgeTopSize}
                fontWeight={700}
                textAnchor="middle"
                dominantBaseline="alphabetic"
              >
                {badgeTopText || badgeBottomText}
              </text>
            )}
          </g>
        ) : null}

        {/* ================================================================ */}
        {/* 6. MID-LEFT LESSON HIGHLIGHTS                                    */}
        {/* ================================================================ */}
        <g>
          <text
            x={leftColX}
            y={highlightStartY}
            fill={palette.sectionHeading}
            fontFamily={palette.titleFont}
            fontSize={13 * s}
            fontWeight={700}
            letterSpacing={0.6 * s}
            dominantBaseline="alphabetic"
          >
            {clampText(highlightsHeadingText, 36)}
          </text>

          {renderedHighlights.map((item, idx) => {
            const itemY = highlightListStartY + idx * highlightStepY;
            return (
              <g key={idx}>
                <circle
                  cx={leftColX + 5 * s}
                  cy={itemY - 4 * s}
                  r={2.3 * s}
                  fill={palette.bulletFill}
                />
                <text
                  x={leftColX + 16 * s}
                  y={itemY}
                  fill={palette.bodyText}
                  fontFamily={palette.bodyFont}
                  fontSize={12.2 * s}
                  fontWeight={400}
                  dominantBaseline="alphabetic"
                >
                  {clampText(item, 35)}
                </text>
              </g>
            );
          })}
        </g>

        {/* ================================================================ */}
        {/* 7. LOWER-LEFT CONTACT INFORMATION                                */}
        {/* ================================================================ */}
        <g>
          <text
            x={leftColX}
            y={contactTopY}
            fill={palette.sectionHeading}
            fontFamily={palette.titleFont}
            fontSize={13 * s}
            fontWeight={700}
            letterSpacing={0.6 * s}
            dominantBaseline="alphabetic"
          >
            {clampText(contactHeadingText, 28)}
          </text>

          {contactLines.map((line, idx) => (
            <text
              key={idx}
              x={leftColX}
              y={contactTopY + 25 * s + idx * 19.5 * s}
              fill={palette.bodyText}
              fontFamily={palette.bodyFont}
              fontSize={12.2 * s}
              fontWeight={400}
              dominantBaseline="alphabetic"
            >
              {clampText(line, 34)}
            </text>
          ))}
        </g>

        {/* ================================================================ */}
        {/* 8. CONDITIONAL FREE-TIER CENTERED FOOTER WATERMARK               */}
        {/* ================================================================ */}
        {showFreeWatermark ? (
          <text
            x={widthPt / 2}
            y={heightPt - 14}
            fill="#94A3B8"
            fontFamily={palette.bodyFont}
            fontSize={8}
            fontWeight={400}
            letterSpacing={0.4}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            PrintReadyTool.com
          </text>
        ) : null}
      </svg>
    </div>
  );
}
