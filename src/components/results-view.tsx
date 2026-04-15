import { OutputCard } from "@/components/output-card";
import { CampaignOutput, GeneratedCampaign } from "@/lib/types";

type ResultsViewProps = {
  businessName: string;
  campaign: GeneratedCampaign;
};

const calendarToText = (output: CampaignOutput) =>
  output.contentCalendar
    .map((entry) => `${entry.day}: ${entry.title} - ${entry.description}`)
    .join("\n");

function CampaignColumn({
  label,
  output,
}: {
  label: string;
  output: CampaignOutput;
}) {
  return (
    <div className="language-column">
      <span className="language-label">{label}</span>
      <OutputCard title="Instagram caption" value={output.instagramCaption} />
      <OutputCard title="Facebook post" value={output.facebookPost} />
      <OutputCard title="Flyer / promotional copy" value={output.flyerCopy} />
      <OutputCard title="SMS promo text" value={output.smsPromo} />
      <OutputCard title="Short email promo" value={output.emailPromo} />
      <OutputCard
        title="Website hero"
        value={`${output.websiteHeroHeadline}\n${output.websiteHeroSubheadline}`}
      >
        <div className="output-copy">
          <p>
            <strong>{output.websiteHeroHeadline}</strong>
          </p>
          <p>{output.websiteHeroSubheadline}</p>
        </div>
      </OutputCard>
      <OutputCard
        title="7-day content calendar"
        value={calendarToText(output)}
      >
        <div className="calendar-list">
          {output.contentCalendar.map((entry) => (
            <div className="calendar-card" key={`${label}-${entry.day}`}>
              <span>{entry.day}</span>
              <h3>{entry.title}</h3>
              <p>{entry.description}</p>
            </div>
          ))}
        </div>
      </OutputCard>
    </div>
  );
}

export function ResultsView({ businessName, campaign }: ResultsViewProps) {
  const isBilingual = Boolean(campaign.english && campaign.spanish);

  return (
    <div className="results-shell">
      <div className="results-header">
        <div>
          <span className="eyebrow">Campaign ready</span>
          <p>
            LaunchLocal built a ready-to-use campaign for {businessName}. Copy
            any block and keep moving.
          </p>
        </div>
      </div>

      <div className={`language-grid ${isBilingual ? "both" : ""}`}>
        {campaign.english ? (
          <CampaignColumn label="English" output={campaign.english} />
        ) : null}
        {campaign.spanish ? (
          <CampaignColumn label="Spanish" output={campaign.spanish} />
        ) : null}
      </div>
    </div>
  );
}
