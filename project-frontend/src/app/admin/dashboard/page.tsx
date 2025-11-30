"use client";

import React, { useEffect, useState } from "react";
import { DashboardContainer } from "./composite-dashboard";
import { HouseViewBlock , VisitorBarChartBlock, BannerStatsBlock} from "./stats/graph-parser";

export default function DashboardPage() {
  const [dashboard, setDashboard] = useState<DashboardContainer | null>(null);

  useEffect(() => {
    const loadDashboard = async () => {
      const dashboardContainer = new DashboardContainer({
        title: "Stats",
        className: "p-8 rounded-xl min-h-screen bg-gray-50",
      });

      const houseClickBlock = await HouseViewBlock();
      const visitorBlock = await VisitorBarChartBlock();
      const bannerClickBlock = await BannerStatsBlock();

      dashboardContainer.add(visitorBlock);
      dashboardContainer.add(houseClickBlock);
      dashboardContainer.add(bannerClickBlock);

      setDashboard(dashboardContainer);
    };

    loadDashboard();
  }, []);

  return (
    <div className="p-6">
      {dashboard ? dashboard.render() : <div>Loading...</div>}
    </div>
  );
}
