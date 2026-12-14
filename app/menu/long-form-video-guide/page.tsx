import GuidePage from "../_components/guide-page";

export default function LongFormVideoGuidePage() {
  return (
    <GuidePage
      title="Long Form Video Guide"
      sections={[
        {
          title: "Shape a clear story",
          description:
            "Give the video a beginning, middle, and end. Establish the subject early, organize the main points into sections, and finish with a useful conclusion.",
        },
        {
          title: "Record with intention",
          description:
            "Prioritize understandable speech, steady framing, and consistent lighting. Capture extra footage only when it helps explain or connect ideas.",
          steps: [
            "Write an outline and prepare any visuals or demonstrations.",
            "Record a short test and listen for background noise.",
            "Edit the strongest takes into a logical sequence.",
            "Add titles or captions where they improve understanding.",
          ],
        },
        {
          title: "Check the complete edit",
          description:
            "Watch the entire export before publishing. Look for abrupt cuts, missing sections, unreadable graphics, and inconsistent sound.",
        },
      ]}
    />
  );
}
