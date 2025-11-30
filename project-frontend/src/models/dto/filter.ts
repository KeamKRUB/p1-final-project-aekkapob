// Filter specification types matching backend structure

// Base filter specification interface
export interface BaseFilterSpecification {
  filterName: string;
  filterType: string;
}

// Dropdown filter specification
export interface DropdownFilterSpec extends BaseFilterSpecification {
  filterType: "DropdownFilter";
  choices: string[];
  defaultValue?: string;
}

// Multi-selection filter specification
export interface MultiSelectionFilterSpec extends BaseFilterSpecification {
  filterType: "MultiSelectionFilter";
  choices: string[];
  defaultChoices: string[];
}

// Single-selection filter specification
export interface SingleSelectionFilterSpec extends BaseFilterSpecification {
  filterType: "SingleSelectionFilter";
  choices: string[];
}

// Integer range filter specification
export interface IntegerRangeFilterSpec extends BaseFilterSpecification {
  filterType: "IntegerNumberRangeFilter";
  minValue: number;
  maxValue: number;
  defaultMinValue: number;
  defaultMaxValue: number;
  minValueLabel: string;
  maxValueLabel: string;
  valueUnitName: string;
  filterSpecificationName?: string; // Optional, some filters include this
}

// Union type for all filter specifications
export type FilterSpecification =
  | DropdownFilterSpec
  | MultiSelectionFilterSpec
  | SingleSelectionFilterSpec
  | IntegerRangeFilterSpec;

// Response DTO from /houses/filter/specification endpoint
export interface FilterDTO {
  filterCount: number;
  filters: FilterSpecification[];
}

// Filter data DTOs - structures sent to backend for filtering

// Dropdown filter data
export interface DropdownFilterDTO {
  selectedChoice: string;
}

// Multi-selection filter data (backend expects array of objects with value property)
export interface MultiSelectionDTO {
  selectedChoices: Array<{ value: string }>;
}

// Single-selection filter data
export interface SingleSelectionFilterDTO {
  selectedChoices: string;
}

// Integer range filter data
export interface IntegerNumberRangeDTO {
  minValue: number;
  maxValue: number;
}

// Union type for filter data
export type FilterDataDTO =
  | DropdownFilterDTO
  | MultiSelectionDTO
  | SingleSelectionFilterDTO
  | IntegerNumberRangeDTO;

// Filter request structure
export interface FilterCriteriaDto {
  filterName: string;
  filterData: Record<string, any>;
}

export interface HouseSearchFilterRequestDto {
  filters: FilterCriteriaDto[];
}

// Type for storing selected filters (maps filter name to its data)
export type SelectedFilterData = Record<string, any>;


// Filter URL serialization utilities
export class FilterUrlSerializer {
  /**
   * Serialize filter data to URL-safe string
   */
  static serializeFilters(filters: SelectedFilterData): string {
    if (!filters || Object.keys(filters).length === 0) {
      return '';
    }

    try {
      const jsonString = JSON.stringify(filters);
      return encodeURIComponent(jsonString);
    } catch (error) {
      console.warn('Failed to serialize filters:', error);
      return '';
    }
  }

  /**
   * Deserialize filter data from URL string
   */
  static deserializeFilters(filterString: string): SelectedFilterData {
    if (!filterString) {
      return {};
    }

    try {
      const jsonString = decodeURIComponent(filterString);
      return JSON.parse(jsonString);
    } catch (error) {
      console.warn('Failed to deserialize filters:', error);
      return {};
    }
  }
}
