import GuidePage from "../_components/guide-page";

export default function ReelGuidePage() {
  return (
    <GuidePage
      title="Reel Guide"
      sections={[
        {
          title: "Plan for a vertical screen",
          description:
            "Compose for a phone-sized, vertical viewing experience. Keep important subjects and text clear of interface areas near the edges.",
        },
        {
          title: "Make every moment count",
          description:
            "Open with a strong first moment, keep the pacing focused, and use captions so the message still works when viewers have sound off.",
          steps: [
            "Choose one idea and outline a short sequence.",
            "Capture stable footage with clear lighting and sound.",
            "Trim pauses and arrange clips to support the story.",
            "Add readable captions and review the result on a phone.",
          ],
        },
        {
          title: "Export and review",
          description:
            "Use an export format supported by the destination platform, and check the final video for cropping, caption timing, and audio levels.",
        },
      ]}
    />
  );
}
