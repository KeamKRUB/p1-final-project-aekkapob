import { useEffect, useState } from "react";
import { fetchAllProjectData } from "@/services/api/user/project-viewing/api";
import { FilterUrlSerializer } from "@/models/dto/filter";

interface Data {
  projectNames: string[];
  items: { projectName: string; imageId?: number | string; projectLink: string; }[];
  loading: boolean;
  error: string | null;
}

export function useProjectList() {
  const [data, setData] = useState<Data>({
    projectNames: [],
    items: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    let subscribed = true;
    (async () => {
      try {
        const projects = await fetchAllProjectData();
        if (!subscribed) return;
        const projectNames = projects.map((p) => p.projectName);
        const items = projects.map((p) => {
          // Create project filter data structure
          const projectFilter = {
            "โครงการ": {
              selectedChoice: p.projectName
            }
          };

          // Serialize filter data to URL
          const serializedFilter = FilterUrlSerializer.serializeFilters(projectFilter);
          const projectLink = `/user/house-viewing${serializedFilter ? `?filter=${serializedFilter}` : ''}`;

          return {
            projectName: p.projectName,
            imageId: p.imageId,
            projectLink,
          };
        });
        setData({ projectNames, items, loading: false, error: null });
      } catch (_) {
        if (!subscribed) return;
        setData({ projectNames: [], items: [], loading: false, error: "ไม่สามารถโหลดข้อมูลโครงการได้" });
      }
    })();
    return () => {
      subscribed = false;
    };
  }, []);

  return { data };
}