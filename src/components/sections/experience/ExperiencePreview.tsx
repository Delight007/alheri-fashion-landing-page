import { PreviewContent } from "./PreviewContent";
import { PreviewHeader } from "./PreviewHeader";
import { PreviewImage } from "./PreviewImage";

export function ExperiencePreview() {
  return (
    <div data-experience-preview className="min-w-0">
      <PreviewHeader />
      <PreviewImage />
      <PreviewContent />
    </div>
  );
}
