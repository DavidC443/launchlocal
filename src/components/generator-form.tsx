"use client";

import { ChangeEvent, FormEvent, useState } from "react";
import { CampaignFormValues } from "@/lib/types";

type GeneratorFormProps = {
  values: CampaignFormValues;
  onChange: (values: CampaignFormValues) => void;
  onSubmit: () => void;
  onFillDemo: () => void;
  onReset: () => void;
};

type FormErrors = Partial<Record<keyof CampaignFormValues, string>>;

const requiredFields: Array<keyof Omit<CampaignFormValues, "languageMode">> = [
  "businessName",
  "businessType",
  "city",
  "targetAudience",
  "promotion",
  "brandTone",
];

export function GeneratorForm({
  values,
  onChange,
  onSubmit,
  onFillDemo,
  onReset,
}: GeneratorFormProps) {
  const [errors, setErrors] = useState<FormErrors>({});

  const updateField =
    (field: keyof CampaignFormValues) =>
    (
      event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
    ) => {
      onChange({
        ...values,
        [field]: event.target.value,
      });

      if (errors[field]) {
        setErrors((current) => ({
          ...current,
          [field]: "",
        }));
      }
    };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = requiredFields.reduce<FormErrors>((accumulator, field) => {
      if (!values[field].trim()) {
        accumulator[field] = "This field is required.";
      }
      return accumulator;
    }, {});

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      onSubmit();
    }
  };

  return (
    <div className="form-shell">
      <span className="eyebrow">Campaign generator</span>
      <p className="muted-note">
        Add one offer, event, or promotion and LaunchLocal will shape it into a
        full local marketing campaign.
      </p>

      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="businessName">Business name</label>
            <input
              id="businessName"
              onChange={updateField("businessName")}
              value={values.businessName}
            />
            {errors.businessName ? (
              <span className="field-error">{errors.businessName}</span>
            ) : null}
          </div>

          <div className="field">
            <label htmlFor="businessType">Business type / industry</label>
            <input
              id="businessType"
              onChange={updateField("businessType")}
              value={values.businessType}
            />
            {errors.businessType ? (
              <span className="field-error">{errors.businessType}</span>
            ) : null}
          </div>

          <div className="field">
            <label htmlFor="city">City or location</label>
            <input id="city" onChange={updateField("city")} value={values.city} />
            {errors.city ? (
              <span className="field-error">{errors.city}</span>
            ) : null}
          </div>

          <div className="field">
            <label htmlFor="brandTone">Brand tone</label>
            <input
              id="brandTone"
              onChange={updateField("brandTone")}
              value={values.brandTone}
            />
            {errors.brandTone ? (
              <span className="field-error">{errors.brandTone}</span>
            ) : null}
          </div>

          <div className="field-full">
            <label htmlFor="targetAudience">Target audience</label>
            <textarea
              id="targetAudience"
              onChange={updateField("targetAudience")}
              value={values.targetAudience}
            />
            {errors.targetAudience ? (
              <span className="field-error">{errors.targetAudience}</span>
            ) : null}
          </div>

          <div className="field-full">
            <label htmlFor="promotion">Promotion, event, or offer</label>
            <textarea
              id="promotion"
              onChange={updateField("promotion")}
              value={values.promotion}
            />
            {errors.promotion ? (
              <span className="field-error">{errors.promotion}</span>
            ) : null}
          </div>

          <div className="field">
            <label htmlFor="languageMode">Language mode</label>
            <select
              id="languageMode"
              onChange={updateField("languageMode")}
              value={values.languageMode}
            >
              <option value="english">English</option>
              <option value="spanish">Spanish</option>
              <option value="both">Both</option>
            </select>
          </div>
        </div>

        <div className="form-actions">
          <button className="primary-button" type="submit">
            Generate campaign
          </button>
          <button className="secondary-button" onClick={onFillDemo} type="button">
            Use live demo example
          </button>
          <button
            className="secondary-button"
            onClick={onReset}
            type="button"
          >
            Reset to default
          </button>
        </div>
      </form>
    </div>
  );
}
