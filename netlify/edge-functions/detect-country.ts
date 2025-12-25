import type { Context, Config } from "@netlify/edge-functions";

export default async (req: Request, context: Context) => {
  const countryCode = context.geo?.country?.code || null;

  let suggestedLanguage = "en";

  // Netherlands -> Dutch
  if (countryCode === "NL") {
    suggestedLanguage = "nl";
  }
  // Belgium -> Dutch (as requested by site owner)
  else if (countryCode === "BE") {
    suggestedLanguage = "nl";
  }
  // German-speaking countries -> German
  else if (countryCode === "DE" || countryCode === "AT" || countryCode === "CH") {
    suggestedLanguage = "de";
  }
  // French-speaking countries -> French (excluding Belgium which now maps to Dutch)
  else if (countryCode === "FR" || countryCode === "LU" || countryCode === "MC") {
    suggestedLanguage = "fr";
  }
  // Spanish-speaking countries -> Spanish
  else if (
    countryCode === "ES" ||
    countryCode === "MX" ||
    countryCode === "AR" ||
    countryCode === "CO" ||
    countryCode === "PE" ||
    countryCode === "VE" ||
    countryCode === "CL" ||
    countryCode === "EC" ||
    countryCode === "GT" ||
    countryCode === "CU" ||
    countryCode === "BO" ||
    countryCode === "DO" ||
    countryCode === "HN" ||
    countryCode === "PY" ||
    countryCode === "SV" ||
    countryCode === "NI" ||
    countryCode === "CR" ||
    countryCode === "PA" ||
    countryCode === "UY" ||
    countryCode === "PR"
  ) {
    suggestedLanguage = "es";
  }

  return new Response(
    JSON.stringify({
      country: context.geo?.country?.name || null,
      countryCode,
      suggestedLanguage,
      method: "netlify-geo",
    }),
    {
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "public, max-age=3600",
      },
    }
  );
};

export const config: Config = {
  path: "/api/detect-country",
};
