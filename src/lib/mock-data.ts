import { CampaignFormValues } from "@/lib/types";

export const defaultFormValues: CampaignFormValues = {
  businessName: "Harbor & Pine Cafe",
  businessType: "Neighborhood coffee shop",
  city: "Indianapolis, IN",
  targetAudience: "Remote workers, busy parents, and weekend brunch lovers",
  promotion: "Spring latte launch with a buy-one-get-one pastry offer this weekend",
  brandTone: "Warm, upbeat, community-first",
  languageMode: "both",
};

export const samplePresets: Array<{
  id: string;
  label: string;
  description: string;
  values: CampaignFormValues;
}> = [
  {
    id: "coffee-shop",
    label: "Coffee shop seasonal promo",
    description: "A cozy spring campaign for a neighborhood cafe.",
    values: defaultFormValues,
  },
  {
    id: "landscaping",
    label: "Landscaping spring cleanup deal",
    description: "A practical local-service offer aimed at homeowners.",
    values: {
      businessName: "Greenline Outdoor Co.",
      businessType: "Landscaping service",
      city: "Columbus, OH",
      targetAudience: "Homeowners preparing their yards for spring",
      promotion: "15% off spring cleanup and mulch refresh bookings through April 30",
      brandTone: "Reliable, professional, neighborly",
      languageMode: "english",
    },
  },
  {
    id: "salon",
    label: "Salon weekend special",
    description: "A polished beauty promo built for quick bookings.",
    values: {
      businessName: "Luna Bloom Studio",
      businessType: "Hair salon",
      city: "Louisville, KY",
      targetAudience: "Women booking for weekend events and self-care appointments",
      promotion: "Weekend blowout and gloss special with a complimentary mini treatment",
      brandTone: "Confident, stylish, welcoming",
      languageMode: "spanish",
    },
  },
];
