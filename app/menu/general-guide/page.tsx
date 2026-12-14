import GuidePage from "../_components/guide-page";

export default function GeneralGuidePage() {
  return (
    <GuidePage
      title="General Guide"
      sections={[
        {
          title: "Start with a clear goal",
          description:
            "Decide who the piece is for and what you want them to understand, feel, or do. Keep that goal in mind as you choose the format and create the content.",
        },
        {
          title: "Build a consistent visual style",
          description:
            "Use a small, repeatable set of colors, type styles, and graphic elements. Make sure text is readable and that decoration supports the message rather than competing with it.",
        },
        {
          title: "Create and review",
          description:
            "Work from a draft, check the design at its intended size, and ask someone else to review it before sharing.",
          steps: [
            "Gather the text, images, and other assets you need.",
            "Arrange the most important information first.",
            "Check spelling, contrast, alignment, and legibility.",
            "Export in a format suitable for where it will be used.",
          ],
        },
      ]}
    />
  );
}