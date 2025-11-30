import React from "react";
import DropdownFilter from "./DropdownFilter";
import MultiSelectionFilter from "./MultiSelectionFilter";
import SingleSelectionFilter from "./SingleSelectionFilter";
import IntegerRangeFilter from "./IntegerRangeFilter";
import type {
  FilterSpecification,
  DropdownFilterSpec,
  MultiSelectionFilterSpec,
  SingleSelectionFilterSpec,
  IntegerRangeFilterSpec,
} from "@/models/dto/filter";

interface FilterRendererProps {
  spec: FilterSpecification;
  value: any;
  onChange: (data: any) => void;
}

class FilterFactory {
  private static filterComponents = {
    DropdownFilter: (props: FilterRendererProps) => (
      <DropdownFilter
        key={props.spec.filterName}
        spec={props.spec as DropdownFilterSpec}
        value={props.value?.selectedChoice}
        onChange={props.onChange}
      />
    ),
    MultiSelectionFilter: (props: FilterRendererProps) => (
      <MultiSelectionFilter
        key={props.spec.filterName}
        spec={props.spec as MultiSelectionFilterSpec}
        value={props.value}
        onChange={props.onChange}
      />
    ),
    SingleSelectionFilter: (props: FilterRendererProps) => (
      <SingleSelectionFilter
        key={props.spec.filterName}
        spec={props.spec as SingleSelectionFilterSpec}
        value={props.value?.selectedChoices}
        onChange={props.onChange}
      />
    ),
    IntegerNumberRangeFilter: (props: FilterRendererProps) => (
      <IntegerRangeFilter
        key={props.spec.filterName}
        spec={props.spec as IntegerRangeFilterSpec}
        value={props.value}
        onChange={props.onChange}
      />
    ),
  };

  static renderFilter(props: FilterRendererProps): React.ReactElement {
    const filterComponent = this.filterComponents[props.spec.filterType as keyof typeof this.filterComponents];

    if (!filterComponent) {
      console.warn("Unsupported filter type:", props.spec.filterType);
      return (
        <div key={props.spec.filterName} style={{ padding: 16 }}>
          <span style={{ color: '#666' }}>
            Unsupported filter: {props.spec.filterName}
          </span>
        </div>
      );
    }

    return filterComponent(props);
  }

  static getSupportedFilterTypes(): string[] {
    return Object.keys(this.filterComponents);
  }

  static isFilterTypeSupported(filterType: string): boolean {
    return filterType in this.filterComponents;
  }
}

export default FilterFactory;