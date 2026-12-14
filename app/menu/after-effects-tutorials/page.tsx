import GuidePage from "../_components/guide-page";

export default function AfterEffectsTutorialsPage() {
  return (
    <GuidePage
      title="After Effects Tutorials"
      sections={[
        {
          title: "Understand a composition",
          description:
            "A composition is a scene with its own dimensions, duration, and frame rate. Layers in the timeline determine what appears and when.",
        },
        {
          title: "Create a simple animation",
          description:
            "Keyframes record a property at different moments; the software interpolates the values between them.",
          steps: [
            "Create a composition and add a text or shape layer.",
            "Choose a property such as position or opacity.",
            "Set a starting value and add a keyframe.",
            "Move the playhead, change the value, and preview the motion.",
          ],
        },
        {
          title: "Review and export",
          description:
            "Preview the whole composition, check timing and legibility, then choose export settings appropriate for the intended platform.",
        },
      ]}
    />
  );
}
