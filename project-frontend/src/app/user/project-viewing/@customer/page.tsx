"use client";
import HighlightSection from "./components/highlight-section";
import { useProjectList } from "../../../../hooks/useProjectList";

export default function CustomerPage() {
  const { data } = useProjectList();

  const cards = data.items.map((item) => ({
    cardText: item.projectName,
    imageId: item.imageId,
    cardLink: item.projectLink,
  }));

  return (
    <div className="p-6">
      <HighlightSection
        locations={data.projectNames}
        ctaText="ทำเลทั้งหมด"
        cardImage="/images/kaset.jpg"
        cards={cards}
        className="mb-8"
      />
      {data.error && <p className="mt-2 text-sm text-red-500">{data.error}</p>}
    </div>
  );
}