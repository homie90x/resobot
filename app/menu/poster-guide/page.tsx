import GuidePage from "../_components/guide-page";

export default function PosterGuidePage() {
  return (
    <GuidePage
      title="Poster Guide"
      sections={[
        {
          title: "Lead with the key message",
          description:
            "Give the event, announcement, or call to action the strongest visual emphasis. A viewer should be able to understand the main point quickly.",
        },
        {
          title: "Organize the details",
          description:
            "Group related information and use clear type-size differences so supporting details are easy to scan without overwhelming the headline.",
          steps: [
            "Start with a short, memorable headline.",
            "Include essential details such as date, time, location, or next steps.",
            "Use one main image or graphic that reinforces the message.",
            "Check that small text remains readable at the final display size.",
          ],
        },
        {
          title: "Prepare the final file",
          description:
            "Confirm the intended print or digital destination before exporting, then proofread the finished poster at full size.",
        },
      ]}
    />
  );
}
