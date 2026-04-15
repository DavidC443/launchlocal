import {
  CampaignFormValues,
  CampaignOutput,
  GeneratedCampaign,
  LanguageMode,
} from "@/lib/types";

const contentPlan = (values: CampaignFormValues, language: "english" | "spanish") => {
  const entries = [
    {
      day: "Day 1",
      title:
        language === "english" ? "Launch the offer" : "Lanza la promocion",
      description:
        language === "english"
          ? `Introduce ${values.promotion.toLowerCase()} with a strong photo and clear call to action.`
          : `Presenta ${values.promotion.toLowerCase()} con una foto llamativa y un llamado claro a la accion.`,
    },
    {
      day: "Day 2",
      title: language === "english" ? "Local proof" : "Prueba local",
      description:
        language === "english"
          ? `Share why ${values.city} customers love ${values.businessName}, using a testimonial or team story.`
          : `Comparte por que la gente de ${values.city} ama ${values.businessName}, usando un testimonio o historia del equipo.`,
    },
    {
      day: "Day 3",
      title: language === "english" ? "Behind the scenes" : "Detras de camaras",
      description:
        language === "english"
          ? `Show the people, process, or prep work that makes your ${values.businessType.toLowerCase()} feel trusted and local.`
          : `Muestra a las personas, el proceso o la preparacion que hace que tu ${values.businessType.toLowerCase()} se sienta confiable y cercano.`,
    },
    {
      day: "Day 4",
      title: language === "english" ? "Audience spotlight" : "Enfoque en tu publico",
      description:
        language === "english"
          ? `Speak directly to ${values.targetAudience.toLowerCase()} and explain why this offer fits their week.`
          : `Habla directamente a ${values.targetAudience.toLowerCase()} y explica por que esta oferta les conviene esta semana.`,
    },
    {
      day: "Day 5",
      title: language === "english" ? "Urgency post" : "Post de urgencia",
      description:
        language === "english"
          ? "Remind followers the promotion is time-sensitive and booking early is the easiest way in."
          : "Recuerda a tus seguidores que la promocion es por tiempo limitado y que reservar temprano es la mejor opcion.",
    },
    {
      day: "Day 6",
      title: language === "english" ? "Community nudge" : "Impulso comunitario",
      description:
        language === "english"
          ? "Invite people to tag a friend, forward the offer, or stop by with family this weekend."
          : "Invita a la gente a etiquetar a un amigo, compartir la oferta o visitar el negocio en familia este fin de semana.",
    },
    {
      day: "Day 7",
      title: language === "english" ? "Last call" : "Ultima llamada",
      description:
        language === "english"
          ? "Close with a final reminder, simple CTA, and exact next step to redeem the offer."
          : "Cierra con un recordatorio final, un CTA sencillo y el siguiente paso exacto para aprovechar la oferta.",
    },
  ];

  return entries;
};

const buildOutput = (
  values: CampaignFormValues,
  language: "english" | "spanish",
): CampaignOutput => {
  const isEnglish = language === "english";
  const tone = values.brandTone.toLowerCase();
  const business = values.businessName;
  const offer = values.promotion;
  const city = values.city;
  const audience = values.targetAudience;
  const type = values.businessType.toLowerCase();

  if (isEnglish) {
    return {
      instagramCaption: `${business} is bringing fresh energy to ${city}. ${offer}. Perfect for ${audience.toLowerCase()}. Stop in, book now, and let your neighborhood favorite take care of the rest. #ShopLocal #${business.replace(/\s+/g, "")} #${city.split(",")[0].replace(/\s+/g, "")}`,
      facebookPost: `Big news from ${business}. We created a campaign around one simple goal: help more local customers discover our ${type}. This week we're featuring ${offer}. If you're in ${city} and want something ${tone}, this is the perfect time to visit, book, or share us with a friend.`,
      flyerCopy: `${business}\n${offer}\nServing ${city} with ${tone} service and standout local care.\nDesigned for ${audience.toLowerCase()}.\nVisit us today or contact us to claim this limited-time promotion.`,
      smsPromo: `${business}: ${offer}. Available now in ${city}. Reply or book today before spots fill up.`,
      emailPromo: `Subject: A fresh local offer from ${business}\n\nHi neighbor,\n\nWe're excited to share ${offer}. If you're one of the many ${audience.toLowerCase()} looking for a trusted ${type}, now is the time to jump in. We'd love to welcome you and help make your week easier.\n\nSee you soon,\n${business}`,
      websiteHeroHeadline: `${offer.split(" ").slice(0, 7).join(" ")}`,
      websiteHeroSubheadline: `${business} helps ${audience.toLowerCase()} in ${city} discover a ${tone} local experience worth sharing.`,
      contentCalendar: contentPlan(values, "english"),
    };
  }

  return {
    instagramCaption: `${business} trae nueva energia a ${city}. ${offer}. Ideal para ${audience.toLowerCase()}. Visitanos, reserva hoy y apoya a tu negocio local favorito.`,
    facebookPost: `Grandes noticias de ${business}. Creamos esta campana para ayudar a mas clientes locales a descubrir nuestro ${type}. Esta semana destacamos ${offer}. Si estas en ${city} y buscas una experiencia ${tone}, este es el mejor momento para visitarnos o reservar.`,
    flyerCopy: `${business}\n${offer}\nAtendiendo a ${city} con un estilo ${tone} y una experiencia local de confianza.\nIdeal para ${audience.toLowerCase()}.\nVisitanos hoy o contactanos para aprovechar esta promocion por tiempo limitado.`,
    smsPromo: `${business}: ${offer}. Ya disponible en ${city}. Responde o reserva hoy antes de que se agoten los espacios.`,
    emailPromo: `Asunto: Una nueva oferta local de ${business}\n\nHola,\n\nNos emociona compartir ${offer}. Si eres parte de ${audience.toLowerCase()} y buscas un ${type} de confianza, este es el momento perfecto. Queremos darte la bienvenida y ayudarte a aprovechar esta promocion.\n\nHasta pronto,\n${business}`,
    websiteHeroHeadline: `${offer.split(" ").slice(0, 7).join(" ")}`,
    websiteHeroSubheadline: `${business} ayuda a ${audience.toLowerCase()} en ${city} a descubrir una experiencia local ${tone} que vale la pena compartir.`,
    contentCalendar: contentPlan(values, "spanish"),
  };
};

export const generateCampaign = (
  values: CampaignFormValues,
): GeneratedCampaign => {
  const modes: Record<LanguageMode, GeneratedCampaign> = {
    english: { english: buildOutput(values, "english") },
    spanish: { spanish: buildOutput(values, "spanish") },
    both: {
      english: buildOutput(values, "english"),
      spanish: buildOutput(values, "spanish"),
    },
  };

  return modes[values.languageMode];
};
