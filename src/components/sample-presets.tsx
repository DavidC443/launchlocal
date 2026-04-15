"use client";

import { samplePresets } from "@/lib/mock-data";
import { CampaignFormValues } from "@/lib/types";

type SamplePresetsProps = {
  onSelect: (values: CampaignFormValues) => void;
};

export function SamplePresets({ onSelect }: SamplePresetsProps) {
  return (
    <div>
      <span className="eyebrow">Quick demo presets</span>
      <div className="sample-grid">
        {samplePresets.map((preset) => (
          <button
            key={preset.id}
            className="sample-card"
            type="button"
            onClick={() => onSelect(preset.values)}
          >
            <strong>{preset.label}</strong>
            <span>{preset.description}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
