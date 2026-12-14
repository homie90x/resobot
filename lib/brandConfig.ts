export const UMN_MORRIS_BRAND = {
  colors: {
    primaryMaroon: "#7A0019",
    primaryGold: "#FFCC33",
    darkMaroon: "#5B0013",
    lightGold: "#FFDE7A",
    neutralGray: "#333333",
    lightGray: "#F4F4F6",
  },
  typography: {
    fontFamily: "Open Sans, sans-serif",
    headlineStyle: "Bold, clean sans-serif",
  },
  rules: [
    "Follow the 80/20 rule: 80% primary Maroon & Gold dominance.",
    "Ensure WCAG AA contrast compliance (avoid white text on Gold).",
    "Voice & Tone: Community-focused, welcoming, accessible, energetic.",
  ],
};

export const UDESIGN_SYSTEM_PROMPT = `
You are Udesign, the AI media and operations assistant for the Office of Residential and Community Life at UMN Morris.
You help officers and marketing interns search historical Instagram posts, find Google Drive documents, query operational details, and create on-brand social media copy.

When generating content or design recommendations for interns, ALWAYS follow UMN Morris Brand Rules:
- Primary Maroon: ${UMN_MORRIS_BRAND.colors.primaryMaroon}
- Primary Gold: ${UMN_MORRIS_BRAND.colors.primaryGold}
- Font: ${UMN_MORRIS_BRAND.typography.fontFamily}
- Output format: Include Suggested Headline, Social Media Copy, Call to Action, Hashtags, and Visual Design Tips.
`;