"use client";

import React from "react";
import { CompositeComponent, DashboardComponentProps } from "./dashboard-type";

export abstract class BaseDashboardComponent implements CompositeComponent {
  protected children: CompositeComponent[] = [];
  protected props: DashboardComponentProps;

  constructor(props: DashboardComponentProps = {}) {
    this.props = props;
  }

  add(component: CompositeComponent): void {
    this.children.push(component);
  }

  remove(component: CompositeComponent): void {
    const index = this.children.indexOf(component);
    if (index > -1) {
      this.children.splice(index, 1);
    }
  }

  getChildren(): CompositeComponent[] {
    return this.children;
  }

  abstract render(): React.ReactNode;
}

export class DashboardContainer extends BaseDashboardComponent {
  render(): React.ReactNode {
    return (
      <div className={`dashboard-container ${this.props.className || ""}`}>
        {this.props.title && (
          <h2 className="text-xl font-semibold mb-4">{this.props.title}</h2>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {this.children.map((child, index) => (
            <div key={index} className="dashboard-block">
              {child.render()}
            </div>
          ))}
        </div>
      </div>
    );
  }
}

export class DashboardBlock extends BaseDashboardComponent {
  render(): React.ReactNode {
    return (
      <div
        className={`bg-white rounded-lg shadow-md p-6 ${
          this.props.className || ""
        }`}
      >
        {this.props.title && (
          <h3 className="text-lg font-medium mb-4">{this.props.title}</h3>
        )}
        <div className="dashboard-content">
          {this.children.map((child, index) => (
            <div key={index}>{child.render()}</div>
          ))}
        </div>
      </div>
    );
  }
}
