"use client";

import React from "react";
import { BaseDashboardComponent } from "./composite-dashboard";
import { VarianceData, DashboardComponentProps } from "./dashboard-type";

interface VarianceChartProps extends DashboardComponentProps {
  data: VarianceData;
  metric?: string;
}

export class VarianceChart extends BaseDashboardComponent {
  private data: VarianceData;
  private metric: string;

  constructor(props: VarianceChartProps) {
    super(props);
    this.data = props.data;
    this.metric = props.metric || "Value";
  }

  private getTrendIcon(): string {
    switch (this.data.trend) {
      case "up":
        return "↗";
      case "down":
        return "↘";
      default:
        return "→";
    }
  }

  private getTrendColor(): string {
    switch (this.data.trend) {
      case "up":
        return "text-green-600";
      case "down":
        return "text-red-600";
      default:
        return "text-gray-600";
    }
  }

  private getBackgroundColor(): string {
    switch (this.data.trend) {
      case "up":
        return "bg-green-50 border-green-200";
      case "down":
        return "bg-red-50 border-red-200";
      default:
        return "bg-gray-50 border-gray-200";
    }
  }

  render(): React.ReactNode {
    const percentageAbs = Math.abs(this.data.percentage);
    const isPositive = this.data.percentage >= 0;

    return (
      <div className={`variance-chart ${this.props.className || ""}`}>
        <div className={`p-4 rounded-lg border-2 ${this.getBackgroundColor()}`}>
          <div className="flex justify-between items-start mb-2">
            <h4 className="text-sm font-medium text-gray-700">{this.metric}</h4>
            <span className={`text-lg ${this.getTrendColor()}`}>
              {this.getTrendIcon()}
            </span>
          </div>

          <div className="space-y-2">
            <div className="text-2xl font-bold text-gray-900">
              {this.data.current.toLocaleString()}
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">
                Previous: {this.data.previous.toLocaleString()}
              </span>
              <span className={`text-sm font-medium ${this.getTrendColor()}`}>
                {isPositive ? "+" : ""}
                {percentageAbs.toFixed(1)}%
              </span>
            </div>
          </div>

          <div className="mt-3 w-full bg-gray-200 rounded-full h-2">
            <div
              className={`h-2 rounded-full transition-all duration-300 ${
                this.data.trend === "up"
                  ? "bg-green-500"
                  : this.data.trend === "down"
                  ? "bg-red-500"
                  : "bg-gray-500"
              }`}
              style={{ width: `${Math.min(percentageAbs, 100)}%` }}
            ></div>
          </div>
        </div>
      </div>
    );
  }
}
