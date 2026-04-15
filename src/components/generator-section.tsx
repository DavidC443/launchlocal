"use client";

import { useState } from "react";
import { GeneratorForm } from "@/components/generator-form";
import { ResultsView } from "@/components/results-view";
import { SamplePresets } from "@/components/sample-presets";
import { generateCampaign } from "@/lib/generate-campaign";
import { defaultFormValues } from "@/lib/mock-data";
import { CampaignFormValues, GeneratedCampaign } from "@/lib/types";

export function GeneratorSection() {
  const [values, setValues] = useState<CampaignFormValues>(defaultFormValues);
  const [campaign, setCampaign] = useState<GeneratedCampaign>(
    generateCampaign(defaultFormValues),
  );

  const handleSubmit = () => {
    setCampaign(generateCampaign(values));
  };

  const handlePreset = (presetValues: CampaignFormValues) => {
    setValues(presetValues);
    setCampaign(generateCampaign(presetValues));
  };

  const handleReset = () => {
    setValues(defaultFormValues);
    setCampaign(generateCampaign(defaultFormValues));
  };

  return (
    <section className="section" id="generator">
      <div className="shell">
        <div className="section-heading">
          <span className="eyebrow">Generate your campaign</span>
          <h2>Turn one idea into marketing you can use today.</h2>
          <p>
            Start with your own details or use one of the demo presets to show
            the full experience right away.
          </p>
        </div>

        <div className="generator-grid">
          <div>
            <GeneratorForm
              onChange={setValues}
              onFillDemo={() => handlePreset(defaultFormValues)}
              onReset={handleReset}
              onSubmit={handleSubmit}
              values={values}
            />
            <div style={{ height: 18 }} />
            <SamplePresets onSelect={handlePreset} />
          </div>

          <ResultsView businessName={values.businessName} campaign={campaign} />
        </div>
      </div>
    </section>
  );
}
