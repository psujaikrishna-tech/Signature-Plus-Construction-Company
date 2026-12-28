import React from 'react';

export type PlateMode = 'elevation' | 'plan' | 'section';

interface HeroPlateProps {
  mode: PlateMode;
}

export const HeroArchitecturalPlate: React.FC<HeroPlateProps> = ({ mode }) => {
  return (
    <div className="relative w-full h-full min-h-[380px] lg:min-h-[520px] bg-[#EFEFEA] border border-[#D6D6CF] drafting-grid overflow-hidden flex flex-col justify-between">
      {/* Top Plate Header */}
      <div className="flex items-center justify-between px-5 pt-4 pb-2 text-[11px] font-mono tracking-[0.06em] text-[#525650] border-b border-[#D6D6CF]/70 bg-[#F6F6F4]/80">
        <span>
          {mode === 'elevation' && 'PLATE 01 · SOUTH ELEVATION'}
          {mode === 'plan' && 'PLATE 02 · GROUND COURTYARD PLAN'}
          {mode === 'section' && 'PLATE 03 · LONGITUDINAL SECTION'}
        </span>
        <span className="tabular-nums">SCALE 1:100 · CHENNAI</span>
      </div>

      {/* Main SVG Canvas */}
      <div className="relative flex-1 w-full flex items-center justify-center p-4 sm:p-6">
        {mode === 'elevation' && (
          <svg
            viewBox="0 0 640 380"
            className="w-full h-full max-h-[390px]"
            role="img"
            aria-label="Architectural south elevation drawing of a contemporary residence with cantilevered slabs and timber louvers"
          >
            {/* Subtle Sun Path Arc */}
            <path
              d="M 80 265 A 260 220 0 0 1 565 180"
              fill="none"
              stroke="#8E7147"
              strokeWidth="0.9"
              strokeDasharray="4 5"
              opacity="0.7"
            />
            <circle cx="485" cy="112" r="10" fill="none" stroke="#8E7147" strokeWidth="1" />
            <circle cx="485" cy="112" r="3" fill="#8E7147" />

            {/* Ground Datum */}
            <line x1="30" y1="308" x2="610" y2="308" stroke="#181A18" strokeWidth="1.4" />
            <line x1="30" y1="312" x2="610" y2="312" stroke="#181A18" strokeWidth="0.5" opacity="0.5" />

            {/* Main Plinth */}
            <rect x="96" y="294" width="448" height="14" fill="#233D35" fillOpacity="0.14" stroke="#181A18" strokeWidth="1" />

            {/* Ground Floor Volume */}
            <rect x="116" y="198" width="408" height="96" fill="#FFFFFF" fillOpacity="0.9" stroke="#181A18" strokeWidth="1.15" />

            {/* Ground Floor Glazing & Courtyard Opening */}
            <rect x="148" y="212" width="150" height="82" fill="#233D35" fillOpacity="0.12" stroke="#181A18" strokeWidth="0.9" />
            <line x1="198" y1="212" x2="198" y2="294" stroke="#181A18" strokeWidth="0.6" />
            <line x1="248" y1="212" x2="248" y2="294" stroke="#181A18" strokeWidth="0.6" />

            {/* Deep Entry Porch Frame */}
            <rect x="336" y="212" width="76" height="82" fill="#7D593E" fillOpacity="0.22" stroke="#181A18" strokeWidth="1" />
            <line x1="374" y1="212" x2="374" y2="294" stroke="#181A18" strokeWidth="0.7" />
            <circle cx="381" cy="256" r="2.2" fill="#8E7147" />

            {/* Masonry Wing with Recessed Aperture */}
            <rect x="444" y="212" width="52" height="44" fill="#233D35" fillOpacity="0.08" stroke="#181A18" strokeWidth="0.8" />

            {/* Cantilevered First Floor Slab */}
            <rect x="82" y="184" width="474" height="14" fill="#233D35" stroke="#181A18" strokeWidth="1" />

            {/* Upper Floor Recessed Glass Volume */}
            <rect x="130" y="100" width="368" height="84" fill="#FFFFFF" fillOpacity="0.85" stroke="#181A18" strokeWidth="1.15" />

            {/* Timber Louver Screen Block (Right Bay) */}
            <rect x="316" y="100" width="166" height="84" fill="#7D593E" fillOpacity="0.14" stroke="#181A18" strokeWidth="0.9" />
            {Array.from({ length: 18 }).map((_, i) => (
              <line
                key={i}
                x1={325 + i * 9}
                y1={100}
                x2={325 + i * 9}
                y2={184}
                stroke="#7D593E"
                strokeWidth="1.1"
                opacity="0.75"
              />
            ))}

            {/* Upper Left Double-Height Courtyard Window */}
            <rect x="150" y="112" width="136" height="72" fill="#233D35" fillOpacity="0.09" stroke="#181A18" strokeWidth="0.85" />
            <line x1="218" y1="112" x2="218" y2="184" stroke="#181A18" strokeWidth="0.6" />

            {/* Minimal Roof Parapet Slab */}
            <rect x="108" y="88" width="414" height="12" fill="#181A18" fillOpacity="0.92" />

            {/* Subtle Courtyard Tree Silhouette */}
            <path d="M 552 308 L 552 246" stroke="#233D35" strokeWidth="1.2" />
            <path d="M 552 272 L 538 256 M 552 264 L 566 248 M 552 254 L 542 238" stroke="#233D35" strokeWidth="0.9" />
            <ellipse cx="552" cy="236" rx="22" ry="18" fill="#233D35" fillOpacity="0.12" stroke="#233D35" strokeWidth="0.8" />

            {/* Dimension Lines (Left) */}
            <line x1="56" y1="88" x2="56" y2="308" stroke="#525650" strokeWidth="0.7" />
            <line x1="51" y1="88" x2="61" y2="88" stroke="#525650" strokeWidth="0.7" />
            <line x1="51" y1="184" x2="61" y2="184" stroke="#525650" strokeWidth="0.7" />
            <line x1="51" y1="294" x2="61" y2="294" stroke="#525650" strokeWidth="0.7" />
            <line x1="51" y1="308" x2="61" y2="308" stroke="#525650" strokeWidth="0.7" />
            <text x="48" y="140" fontSize="9" fontFamily="IBM Plex Mono, monospace" fill="#525650" textAnchor="end">
              3.2m
            </text>
            <text x="48" y="246" fontSize="9" fontFamily="IBM Plex Mono, monospace" fill="#525650" textAnchor="end">
              3.5m
            </text>

            {/* Horizontal Dimension Line (Bottom) */}
            <line x1="116" y1="336" x2="524" y2="336" stroke="#525650" strokeWidth="0.7" />
            <line x1="116" y1="331" x2="116" y2="341" stroke="#525650" strokeWidth="0.7" />
            <line x1="316" y1="331" x2="316" y2="341" stroke="#525650" strokeWidth="0.7" />
            <line x1="524" y1="331" x2="524" y2="341" stroke="#525650" strokeWidth="0.7" />
            <text x="216" y="352" fontSize="9" fontFamily="IBM Plex Mono, monospace" fill="#525650" textAnchor="middle">
              LIVING BAY · 6.4m
            </text>
            <text x="420" y="352" fontSize="9" fontFamily="IBM Plex Mono, monospace" fill="#525650" textAnchor="middle">
              VERANDAH &amp; SCREEN · 6.6m
            </text>

            {/* Structural Datum Labels */}
            <text x="580" y="92" fontSize="8.5" fontFamily="IBM Plex Mono, monospace" fill="#525650">
              +7.45 FFL
            </text>
            <text x="580" y="191" fontSize="8.5" fontFamily="IBM Plex Mono, monospace" fill="#525650">
              +3.95 FFL
            </text>
            <text x="580" y="305" fontSize="8.5" fontFamily="IBM Plex Mono, monospace" fill="#525650">
              +0.45 PLINTH
            </text>
          </svg>
        )}

        {mode === 'plan' && (
          <svg
            viewBox="0 0 640 380"
            className="w-full h-full max-h-[390px]"
            role="img"
            aria-label="Ground floor courtyard architectural plan drawing"
          >
            {/* Outer Wall Envelope */}
            <rect x="86" y="54" width="468" height="270" fill="#FFFFFF" stroke="#181A18" strokeWidth="2.4" />
            {/* Inner Courtyard Void */}
            <rect x="266" y="118" width="136" height="128" fill="#233D35" fillOpacity="0.09" stroke="#233D35" strokeWidth="1.2" />
            <line x1="266" y1="118" x2="402" y2="246" stroke="#233D35" strokeWidth="0.6" strokeDasharray="3 4" opacity="0.6" />
            <line x1="402" y1="118" x2="266" y2="246" stroke="#233D35" strokeWidth="0.6" strokeDasharray="3 4" opacity="0.6" />
            <circle cx="334" cy="182" r="24" fill="none" stroke="#233D35" strokeWidth="0.9" />
            <text x="334" y="185" fontSize="8.5" fontFamily="IBM Plex Mono, monospace" fill="#233D35" textAnchor="middle">
              OPEN COURT
            </text>

            {/* Interior Wall Divisions */}
            <line x1="266" y1="54" x2="266" y2="324" stroke="#181A18" strokeWidth="1.6" />
            <line x1="402" y1="54" x2="402" y2="324" stroke="#181A18" strokeWidth="1.6" />
            <line x1="86" y1="204" x2="266" y2="204" stroke="#181A18" strokeWidth="1.2" />
            <line x1="402" y1="176" x2="554" y2="176" stroke="#181A18" strokeWidth="1.2" />

            {/* Living Room Furniture Linework (Clean Designer Indication) */}
            <rect x="116" y="96" width="112" height="32" fill="none" stroke="#525650" strokeWidth="0.9" />
            <rect x="142" y="140" width="60" height="34" fill="none" stroke="#8E7147" strokeWidth="0.9" />
            <rect x="116" y="242" width="102" height="44" fill="none" stroke="#525650" strokeWidth="0.9" />

            {/* Staircase Treads */}
            {Array.from({ length: 8 }).map((_, i) => (
              <line
                key={i}
                x1={422 + i * 14}
                y1={76}
                x2={422 + i * 14}
                y2={132}
                stroke="#181A18"
                strokeWidth="0.85"
              />
            ))}
            <line x1="422" y1="104" x2="528" y2="104" stroke="#8E7147" strokeWidth="0.9" />
            <polygon points="528,104 521,100 521,108" fill="#8E7147" />

            {/* Door Swings */}
            <path d="M 294 324 A 34 34 0 0 1 328 290" fill="none" stroke="#525650" strokeWidth="0.7" />
            <line x1="294" y1="324" x2="294" y2="290" stroke="#181A18" strokeWidth="1.2" />

            {/* Room Labels */}
            <text x="176" y="80" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" fill="#181A18" textAnchor="middle">
              LIVING
            </text>
            <text x="176" y="230" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" fill="#181A18" textAnchor="middle">
              DINING
            </text>
            <text x="334" y="90" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" fill="#181A18" textAnchor="middle">
              PASSAGE
            </text>
            <text x="334" y="278" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" fill="#181A18" textAnchor="middle">
              FOYER
            </text>
            <text x="478" y="158" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" fill="#181A18" textAnchor="middle">
              STAIR CORE
            </text>
            <text x="478" y="252" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" fill="#181A18" textAnchor="middle">
              KITCHEN
            </text>

            {/* Structural Grid Circles */}
            {[86, 266, 402, 554].map((x, idx) => (
              <g key={idx}>
                <line x1={x} y1={28} x2={x} y2={350} stroke="#8E7147" strokeWidth="0.5" strokeDasharray="3 4" opacity="0.55" />
                <circle cx={x} cy={26} r="9" fill="#F6F6F4" stroke="#8E7147" strokeWidth="0.8" />
                <text x={x} y="29" fontSize="8.5" fontFamily="IBM Plex Mono, monospace" fill="#8E7147" textAnchor="middle">
                  {String.fromCharCode(65 + idx)}
                </text>
              </g>
            ))}

            {/* Compass Arrow */}
            <g transform="translate(596, 314)">
              <circle cx="0" cy="0" r="14" fill="none" stroke="#181A18" strokeWidth="0.8" />
              <path d="M 0 -11 L 3 2 L 0 0 L -3 2 Z" fill="#233D35" />
              <text x="0" y="-18" fontSize="8" fontFamily="IBM Plex Mono, monospace" fill="#181A18" textAnchor="middle">
                N
              </text>
            </g>
          </svg>
        )}

        {mode === 'section' && (
          <svg
            viewBox="0 0 640 380"
            className="w-full h-full max-h-[390px]"
            role="img"
            aria-label="Longitudinal architectural section drawing showing slabs, double-height courtyard light shaft, and MEP ceiling drop"
          >
            {/* Cross-section Cut Slabs (Solid Fill) */}
            <rect x="78" y="300" width="484" height="16" fill="#181A18" />
            <rect x="78" y="190" width="212" height="12" fill="#181A18" />
            <rect x="406" y="190" width="156" height="12" fill="#181A18" />
            <rect x="78" y="84" width="194" height="12" fill="#181A18" />
            <rect x="406" y="84" width="156" height="12" fill="#181A18" />

            {/* Skylight Glazing over Double-Height Void */}
            <line x1="272" y1="68" x2="406" y2="68" stroke="#233D35" strokeWidth="2.4" />
            <line x1="272" y1="68" x2="272" y2="84" stroke="#181A18" strokeWidth="1.2" />
            <line x1="406" y1="68" x2="406" y2="84" stroke="#181A18" strokeWidth="1.2" />

            {/* Daylight Rays */}
            <polygon points="282,70 396,70 386,300 292,300" fill="#8E7147" fillOpacity="0.08" />
            <line x1="305" y1="74" x2="314" y2="294" stroke="#8E7147" strokeWidth="0.7" strokeDasharray="5 5" opacity="0.7" />
            <line x1="365" y1="74" x2="356" y2="294" stroke="#8E7147" strokeWidth="0.7" strokeDasharray="5 5" opacity="0.7" />

            {/* Side Walls */}
            <rect x="78" y="84" width="12" height="232" fill="#181A18" />
            <rect x="550" y="84" width="12" height="232" fill="#181A18" />

            {/* False Ceiling / Concealed MEP Zone (Left Ground) */}
            <line x1="90" y1="216" x2="290" y2="216" stroke="#233D35" strokeWidth="1" strokeDasharray="4 3" />
            <text x="190" y="211" fontSize="8" fontFamily="IBM Plex Mono, monospace" fill="#233D35" textAnchor="middle">
              MEP PLENUM · 180mm
            </text>

            {/* Sunken Slab Detail (Right Wet Area) */}
            <rect x="478" y="190" width="72" height="18" fill="#233D35" fillOpacity="0.22" stroke="#233D35" strokeWidth="0.8" />
            <text x="514" y="178" fontSize="7.5" fontFamily="IBM Plex Mono, monospace" fill="#233D35" textAnchor="middle">
              SLAB DROP
            </text>

            {/* Structural Labels */}
            <text x="340" y="152" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" fill="#8E7147" textAnchor="middle">
              STACK VENTILATION
            </text>
            <text x="340" y="166" fontSize="8.5" fontFamily="IBM Plex Mono, monospace" fill="#525650" textAnchor="middle">
              &amp; DAYLIGHT WELL
            </text>

            {/* Ground Line & Footing Indication */}
            <line x1="42" y1="316" x2="598" y2="316" stroke="#525650" strokeWidth="1" />
            <rect x="72" y="316" width="24" height="22" fill="none" stroke="#525650" strokeWidth="0.8" strokeDasharray="2 2" />
            <rect x="544" y="316" width="24" height="22" fill="none" stroke="#525650" strokeWidth="0.8" strokeDasharray="2 2" />
            <text x="340" y="350" fontSize="8.5" fontFamily="IBM Plex Mono, monospace" fill="#525650" textAnchor="middle">
              SECTION A–A · TRUE PLUMB WALLS &amp; CONTINUOUS PLINTH WATERPROOFING
            </text>
          </svg>
        )}
      </div>

      {/* Bottom Caption Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 text-[11px] font-mono text-[#525650] border-t border-[#D6D6CF]/70 bg-[#F6F6F4]/80">
        <span>
          {mode === 'elevation' && 'Cross-ventilated facade rhythm & deep rain overhangs'}
          {mode === 'plan' && 'Daylit central court organizing living, dining, and stair core'}
          {mode === 'section' && 'Coordinated slab drops, MEP plenums & stack cooling shaft'}
        </span>
        <span className="text-[#233D35]">TYPOLOGY STUDY</span>
      </div>
    </div>
  );
};

export const AxonometricMassingSvg: React.FC = () => (
  <svg
    viewBox="0 0 360 190"
    className="w-full h-full max-h-[176px]"
    aria-hidden="true"
  >
    {/* Subtle Isometric Grid */}
    <path
      d="M 40 130 L 180 50 L 320 130 L 180 182 Z"
      fill="#233D35"
      fillOpacity="0.06"
      stroke="#D6D6CF"
      strokeWidth="0.8"
    />
    {/* Lower Block */}
    <polygon points="88,128 184,78 278,128 184,172" fill="#FFFFFF" stroke="#181A18" strokeWidth="1" />
    <polygon points="88,128 184,172 184,142 88,98" fill="#EFEFEA" stroke="#181A18" strokeWidth="1" />
    <polygon points="278,128 184,172 184,142 278,98" fill="#DCE1DD" stroke="#181A18" strokeWidth="1" />
    <polygon points="88,98 184,54 278,98 184,142" fill="#FFFFFF" stroke="#181A18" strokeWidth="1" />
    {/* Upper Offset Volume */}
    <polygon points="118,86 196,50 264,82 186,118" fill="#233D35" fillOpacity="0.14" stroke="#233D35" strokeWidth="1" />
    <polygon points="118,86 186,118 186,78 118,46" fill="#FFFFFF" stroke="#181A18" strokeWidth="1" />
    <polygon points="264,82 186,118 186,78 264,42" fill="#E3E5E0" stroke="#181A18" strokeWidth="1" />
    <polygon points="118,46 196,12 264,42 186,78" fill="#233D35" stroke="#181A18" strokeWidth="1" />
    {/* Louver lines */}
    {Array.from({ length: 7 }).map((_, i) => (
      <line
        key={i}
        x1={196 + i * 9}
        y1={73 - i * 4.2}
        x2={196 + i * 9}
        y2={113 - i * 4.2}
        stroke="#8E7147"
        strokeWidth="0.9"
      />
    ))}
  </svg>
);

export const JointDetailSvg: React.FC<{ materialId: string }> = ({ materialId }) => {
  return (
    <svg
      viewBox="0 0 280 124"
      className="w-full h-[124px] bg-[#F6F6F4] border border-[#D6D6CF]"
      role="img"
      aria-label={`Architectural joint detail diagram for ${materialId}`}
    >
      {/* Subtle crosshatch background */}
      <line x1="20" y1="68" x2="260" y2="68" stroke="#181A18" strokeWidth="1.2" />

      {(materialId === 'kota' || materialId === 'terrazzo') && (
        <>
          <rect x="20" y="68" width="118" height="22" fill={materialId === 'kota' ? '#6B746C' : '#E3DFD7'} stroke="#181A18" strokeWidth="0.9" />
          <rect x="142" y="68" width="118" height="22" fill={materialId === 'kota' ? '#6B746C' : '#E3DFD7'} stroke="#181A18" strokeWidth="0.9" />
          <rect x="138" y="66" width="4" height="24" fill="#8E7147" />
          <rect x="20" y="90" width="240" height="18" fill="#DCDCD6" stroke="#525650" strokeWidth="0.7" />
          <text x="140" y="34" fontSize="8.5" fontFamily="IBM Plex Mono, monospace" fill="#525650" textAnchor="middle">
            {materialId === 'kota' ? '2mm MATCHED JOINT' : 'FLUSH BRASS DIVIDER'}
          </text>
          <line x1="140" y1="40" x2="140" y2="63" stroke="#8E7147" strokeWidth="0.8" />
        </>
      )}

      {materialId === 'plaster' && (
        <>
          <rect x="64" y="18" width="18" height="72" fill="#E8E4DB" stroke="#181A18" strokeWidth="1" />
          <rect x="82" y="18" width="20" height="58" fill="#D5D5CE" stroke="#525650" strokeWidth="0.7" />
          {/* 10mm Shadow Reveal */}
          <rect x="64" y="76" width="18" height="14" fill="none" stroke="#233D35" strokeWidth="0.9" strokeDasharray="2 2" />
          <line x1="28" y1="90" x2="252" y2="90" stroke="#181A18" strokeWidth="1.2" />
          <text x="180" y="54" fontSize="8.5" fontFamily="IBM Plex Mono, monospace" fill="#233D35" textAnchor="middle">
            10mm SHADOW REVEAL
          </text>
          <line x1="126" y1="54" x2="86" y2="80" stroke="#233D35" strokeWidth="0.8" />
        </>
      )}

      {materialId === 'teak' && (
        <>
          {Array.from({ length: 12 }).map((_, i) => (
            <rect
              key={i}
              x={34 + i * 18}
              y={32}
              width="12"
              height="36"
              rx="2"
              fill="#7D593E"
              fillOpacity="0.85"
              stroke="#181A18"
              strokeWidth="0.8"
            />
          ))}
          <rect x="26" y="72" width="228" height="14" fill="#233D35" fillOpacity="0.18" stroke="#181A18" strokeWidth="0.8" />
          <text x="140" y="106" fontSize="8.5" fontFamily="IBM Plex Mono, monospace" fill="#525650" textAnchor="middle">
            CONCEALED STEEL BACKING · 3mm GAP
          </text>
        </>
      )}

      {materialId === 'brass' && (
        <>
          <rect x="20" y="68" width="110" height="22" fill="#6B746C" fillOpacity="0.45" stroke="#181A18" strokeWidth="0.8" />
          <rect x="150" y="68" width="110" height="22" fill="#7D593E" fillOpacity="0.55" stroke="#181A18" strokeWidth="0.8" />
          <path d="M 122 65 L 158 65 L 158 69 L 143 69 L 143 92 L 137 92 L 137 69 L 122 69 Z" fill="#8E7147" stroke="#181A18" strokeWidth="0.8" />
          <text x="140" y="34" fontSize="8.5" fontFamily="IBM Plex Mono, monospace" fill="#8E7147" textAnchor="middle">
            SOLID BRASS T-THRESHOLD
          </text>
          <line x1="140" y1="40" x2="140" y2="62" stroke="#8E7147" strokeWidth="0.8" />
        </>
      )}

      {materialId === 'concrete' && (
        <>
          <rect x="34" y="24" width="212" height="44" fill="#B9BAB2" stroke="#181A18" strokeWidth="1" />
          {/* Drip groove notch */}
          <rect x="218" y="62" width="10" height="6" fill="#F6F6F4" stroke="#181A18" strokeWidth="0.9" />
          <circle cx="88" cy="46" r="3" fill="#525650" />
          <circle cx="192" cy="46" r="3" fill="#525650" />
          <text x="140" y="98" fontSize="8.5" fontFamily="IBM Plex Mono, monospace" fill="#525650" textAnchor="middle">
            RECESSED DRIP GROOVE · 10×10mm
          </text>
        </>
      )}
    </svg>
  );
};

export const NeighborhoodMapSvg: React.FC = () => {
  return (
    <div className="relative w-full h-full min-h-[300px] bg-[#EFEFEA] border border-[#D6D6CF] overflow-hidden flex flex-col">
      <div className="flex items-center justify-between px-4 py-2.5 text-[11px] font-mono text-[#525650] border-b border-[#D6D6CF] bg-[#F6F6F4]">
        <span>LOCATION SCHEMATIC · 600041</span>
        <span>THIRUVANMIYUR</span>
      </div>
      <svg
        viewBox="0 0 520 320"
        className="w-full h-full flex-1"
        role="img"
        aria-label="Schematic street map showing Signature Plus Construction Company on Mahatma Gandhi Rd, Shastri Nagar, Thiruvanmiyur, Chennai"
      >
        {/* Subtle Urban Block Grid */}
        <rect x="24" y="22" width="110" height="86" fill="#E6E6E0" stroke="#D6D6CF" strokeWidth="0.8" />
        <rect x="164" y="22" width="142" height="86" fill="#E6E6E0" stroke="#D6D6CF" strokeWidth="0.8" />
        <rect x="336" y="22" width="160" height="86" fill="#E6E6E0" stroke="#D6D6CF" strokeWidth="0.8" />

        <rect x="24" y="138" width="110" height="78" fill="#E6E6E0" stroke="#D6D6CF" strokeWidth="0.8" />
        <rect x="164" y="138" width="142" height="78" fill="#E2E6DF" stroke="#233D35" strokeWidth="0.9" strokeOpacity="0.35" />
        <rect x="336" y="138" width="160" height="78" fill="#E6E6E0" stroke="#D6D6CF" strokeWidth="0.8" />

        <rect x="24" y="244" width="110" height="58" fill="#E6E6E0" stroke="#D6D6CF" strokeWidth="0.8" />
        <rect x="164" y="244" width="142" height="58" fill="#E6E6E0" stroke="#D6D6CF" strokeWidth="0.8" />
        <rect x="336" y="244" width="160" height="58" fill="#E6E6E0" stroke="#D6D6CF" strokeWidth="0.8" />

        {/* Roads */}
        <rect x="0" y="108" width="520" height="30" fill="#FFFFFF" />
        <line x1="0" y1="108" x2="520" y2="108" stroke="#C9C9C0" strokeWidth="0.9" />
        <line x1="0" y1="138" x2="520" y2="138" stroke="#C9C9C0" strokeWidth="0.9" />

        <rect x="134" y="0" width="30" height="320" fill="#FFFFFF" />
        <rect x="306" y="0" width="30" height="320" fill="#FFFFFF" />
        <rect x="0" y="216" width="520" height="28" fill="#FFFFFF" />

        {/* Coastline hint at far right */}
        <path d="M 488 0 C 482 110, 496 210, 484 320 L 520 320 L 520 0 Z" fill="#233D35" fillOpacity="0.1" />
        <text x="504" y="176" fontSize="8" fontFamily="IBM Plex Mono, monospace" fill="#233D35" transform="rotate(-90 504 176)" textAnchor="middle">
          BAY OF BENGAL
        </text>

        {/* Road Labels */}
        <text x="234" y="126" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" fill="#525650" textAnchor="middle">
          MAHATMA GANDHI ROAD
        </text>
        <text x="149" y="280" fontSize="8" fontFamily="IBM Plex Mono, monospace" fill="#525650" transform="rotate(-90 149 280)" textAnchor="middle">
          SHASTRI NAGAR
        </text>
        <text x="321" y="64" fontSize="8" fontFamily="IBM Plex Mono, monospace" fill="#525650" transform="rotate(-90 321 64)" textAnchor="middle">
          ECR CORRIDOR
        </text>

        {/* Studio Pin */}
        <circle cx="235" cy="176" r="20" fill="#233D35" fillOpacity="0.12" />
        <circle cx="235" cy="176" r="9" fill="#233D35" />
        <circle cx="235" cy="176" r="3" fill="#F6F6F4" />

        {/* Callout Label */}
        <rect x="166" y="196" width="138" height="22" fill="#181A18" />
        <text x="235" y="210" fontSize="8.5" fontFamily="IBM Plex Mono, monospace" fill="#F6F6F4" textAnchor="middle">
          ASTALAKSHMI APT · NO. 11
        </text>
      </svg>
    </div>
  );
};
