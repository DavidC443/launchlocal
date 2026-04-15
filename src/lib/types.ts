export type LanguageMode = "english" | "spanish" | "both";

export type CampaignFormValues = {
  businessName: string;
  businessType: string;
  city: string;
  targetAudience: string;
  promotion: string;
  brandTone: string;
  languageMode: LanguageMode;
};

export type CampaignOutput = {
  instagramCaption: string;
  facebookPost: string;
  flyerCopy: string;
  smsPromo: string;
  emailPromo: string;
  websiteHeroHeadline: string;
  websiteHeroSubheadline: string;
  contentCalendar: Array<{
    day: string;
    title: string;
    description: string;
  }>;
};

export type GeneratedCampaign = {
  english?: CampaignOutput;
  spanish?: CampaignOutput;
};

export type OutputKey =
  | "instagramCaption"
  | "facebookPost"
  | "flyerCopy"
  | "smsPromo"
  | "emailPromo"
  | "websiteHeroHeadline"
  | "websiteHeroSubheadline";
