"use client";

import { useParams } from "next/navigation";
import HouseForm from "@/components/house/house-form";

export default function CreateProjectHousePage() {
  const params = useParams();
  const projectName =
      typeof params.projectName === "string"
          ? decodeURIComponent(params.projectName)
          : "";

  const backUrl = `/admin/management/project-management/${encodeURIComponent(
      projectName
  )}/houses`;

  return (
      <div className="max-w-4xl mx-auto mt-8 space-y-6">
        <h1 className="text-2xl font-bold mb-4">เพิ่มบ้านในโครงการ {projectName}</h1>

        <HouseForm
            mode="create"
            projectName={projectName}
            backUrl={backUrl}
        />
      </div>
  );
}
