import GuidePage from "../_components/guide-page";

export default function PhotoshopTutorialsPage() {
  return (
    <GuidePage
      title="Photoshop Tutorials"
      sections={[
        {
          title: "Get familiar with the workspace",
          description:
            "Learn where to find the document canvas, tools, layers, and properties. A simple practice document is a good place to explore without risking original files.",
        },
        {
          title: "Practice essential editing",
          description:
            "Layers and selections let you make focused changes while keeping the original image intact.",
          steps: [
            "Open a copy of an image and inspect its dimensions.",
            "Add a new layer before painting or placing new elements.",
            "Use a selection to limit an adjustment to one area.",
            "Save an editable working copy, then export a separate final image.",
          ],
        },
        {
          title: "Keep edits reversible",
          description:
            "Prefer adjustment layers and layer masks when possible. Name important layers so the document is easier to revisit and refine.",
        },
      ]}
    />
  );
}
