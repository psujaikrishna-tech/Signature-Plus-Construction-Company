import React, { useState } from 'react';
import { MATERIALS, MaterialSpec } from '../data/studioData';
import { JointDetailSvg } from './ArchitecturalPlates';

export const MaterialLibrary: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(MATERIALS[0].id);
  const active: MaterialSpec = MATERIALS.find((m) => m.id === selectedId) ?? MATERIALS[0];

  return (
    <section id="materials" className="border-t border-[#D6D6CF] bg-[#EEEEEA]/65">
      <div className="max-w-[1240px] mx-auto px-6 lg:px-10 py-20 lg:py-28">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs font-mono text-[#525650] tracking-wide">
              03 · Material &amp; Finish Discipline
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-tight text-[#181A18] leading-[1.08]">
              Built to honour honest surfaces and quiet junctions.
            </h2>
          </div>
          <p className="lg:col-span-5 text-[15px] leading-relaxed text-[#525650] max-w-[46ch]">
            Select a sample plate below to inspect substrate preparation, joint alignment, and how we coordinate finishes on Chennai sites.
          </p>
        </div>

        {/* Interactive Material Board */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Swatch Grid */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-4">
            {MATERIALS.map((material) => {
              const isSelected = material.id === active.id;
              return (
                <button
                  key={material.id}
                  type="button"
                  onClick={() => setSelectedId(material.id)}
                  className={`group text-left bg-[#FFFFFF] border transition-all duration-200 cursor-pointer flex flex-col ${
                    isSelected
                      ? 'border-[#233D35] ring-1 ring-[#233D35]'
                      : 'border-[#D6D6CF] hover:border-[#525650]'
                  }`}
                  aria-pressed={isSelected}
                >
                  <div className="p-2.5 pb-0">
                    <div
                      className={`w-full aspect-[4/3] ${material.swatchClass} transition-transform duration-300 group-hover:scale-[1.02]`}
                    />
                  </div>
                  <div className="px-3.5 py-3.5 flex flex-col gap-1 flex-1 justify-between">
                    <div>
                      <p className="text-[11px] font-mono text-[#525650] tabular-nums">
                        {material.code}
                      </p>
                      <p className="font-display text-xl font-medium text-[#181A18] leading-tight mt-0.5">
                        {material.name}
                      </p>
                    </div>
                    <p className="text-xs text-[#525650] pt-1 leading-snug">
                      {material.origin}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Specification Sheet */}
          <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#D6D6CF] p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="flex items-center justify-between text-xs font-mono text-[#525650] border-b border-[#D6D6CF] pb-3">
                <span>SAMPLE {active.code}</span>
                <span className="text-[#233D35]">SPECIFICATION</span>
              </div>

              <div className="space-y-2">
                <h3 className="font-display text-3xl font-medium text-[#181A18]">
                  {active.name}
                </h3>
                <p className="text-xs text-[#525650]">{active.application}</p>
              </div>

              <JointDetailSvg materialId={active.id} />

              <dl className="divide-y divide-[#D6D6CF]/80 text-sm">
                <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                  <dt className="text-xs font-mono text-[#525650]">Finish</dt>
                  <dd className="sm:col-span-2 text-[#181A18]">{active.finishType}</dd>
                </div>
                <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                  <dt className="text-xs font-mono text-[#525650]">Junction</dt>
                  <dd className="sm:col-span-2 text-[#181A18]">{active.jointDetail}</dd>
                </div>
                <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                  <dt className="text-xs font-mono text-[#525650]">Substrate</dt>
                  <dd className="sm:col-span-2 text-[#525650] leading-relaxed">{active.substratePrep}</dd>
                </div>
              </dl>
            </div>

            <div className="pt-4 border-t border-[#D6D6CF]">
              <p className="text-sm italic font-display text-[19px] leading-snug text-[#233D35]">
                “{active.designerNote}”
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
