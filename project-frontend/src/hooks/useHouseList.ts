import { useCallback, useEffect, useState } from "react";
import { fetchHouses } from "@/services/api/user/houses/list-house/api";
import { fetchHouseFilterSpecifications } from "@/services/api/user/houses/filters/api";
import type { PageResponse, HouseSummary } from "@/models/dto/house";
import type {
  FilterSpecification,
  SelectedFilterData,
  HouseSearchFilterRequestDto,
} from "@/models/dto/filter";
import { FilterUrlSerializer } from "@/models/dto/filter";

interface Data {
  items: HouseSummary[];
  loading: boolean;
  error: string | null;
}

interface Search {
  query: string;
  setQuery: (q: string) => void;
  handleSearchSubmit: () => void;
}

interface Pagination {
  page: number;
  totalPages: number;
  canPrev: boolean;
  canNext: boolean;
  handlePrev: () => void;
  handleNext: () => void;
}

interface Filters {
  specs: FilterSpecification[];
  specsLoading: boolean;
  specsError: string | null;
  selectedFilters: SelectedFilterData;
  handleFilterChange: (filterName: string, filterData: any) => void;
  handleClearFilters: () => void;
}

export function useHouseList(searchParams: URLSearchParams, router: any) {
  const [data, setData] = useState<PageResponse<HouseSummary> | null>(null);
  const [page, setPage] = useState(1);
  const [pageSize] = useState(12);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");

  // Filter state
  const [filterSpecs, setFilterSpecs] = useState<FilterSpecification[]>([]);
  const [specsLoading, setSpecsLoading] = useState(true);
  const [specsError, setSpecsError] = useState<string | null>(null);
  const [selectedFilters, setSelectedFilters] = useState<SelectedFilterData>(
    {}
  );
  const [urlParamsInitialized, setUrlParamsInitialized] = useState(false);

  const updateUrl = useCallback(
    (newPage: number, newQuery: string, filters?: SelectedFilterData) => {
      const params = new URLSearchParams();
      if (newQuery) params.set("query", newQuery);
      if (newPage > 1) params.set("page", String(newPage));

      // Add filter parameter if filters are provided
      if (filters && Object.keys(filters).length > 0) {
        const serializedFilters = FilterUrlSerializer.serializeFilters(filters);
        if (serializedFilters) {
          params.set("filter", serializedFilters);
        }
      }

      router.replace(`?${params.toString()}`, { scroll: false });
    },
    [router]
  );

  useEffect(() => {
    const p = Number(searchParams.get("page")) || 1;
    const q = searchParams.get("query") || "";
    const filterParam = searchParams.get("filter");

    console.log('URL params loaded:', { page: p, query: q, filterParam });

    setPage(p);
    setQuery(q);
    setSubmittedQuery(q);

    // Initialize filters from URL parameter
    if (filterParam) {
      const deserializedFilters = FilterUrlSerializer.deserializeFilters(filterParam);
      console.log('Deserialized filters from URL:', deserializedFilters);
      setSelectedFilters(deserializedFilters);
    } else {
      console.log('No filter param, clearing filters');
      // Clear selected filters when no URL filter parameter exists
      setSelectedFilters({});
    }

    // Mark URL parameters as initialized
    setUrlParamsInitialized(true);
  }, [searchParams]);

  // Fetch filter specifications on mount
  useEffect(() => {
    const loadFilterSpecs = async () => {
      setSpecsLoading(true);
      setSpecsError(null);
      try {
        const specData = await fetchHouseFilterSpecifications();
        setFilterSpecs(specData.filters);
      } catch (err) {
        setSpecsError(
          err instanceof Error ? err.message : "Failed to load filters"
        );
      } finally {
        setSpecsLoading(false);
      }
    };
    loadFilterSpecs();
  }, []);

  // Build filter request from selected filters
  const buildFilterRequest = useCallback((): HouseSearchFilterRequestDto | undefined => {
    const filtersCriteria = Object.entries(selectedFilters)
      .filter(([_, data]) => data != null)
      .map(([name, data]) => ({
        filterName: name,
        filterData: data,
      }));

    // Debug: Log the filters being processed
    console.log('Selected Filters:', selectedFilters);
    console.log('Filter Criteria:', filtersCriteria);

    if (filtersCriteria.length === 0) {
      return undefined;
    }
    return { filters: filtersCriteria };
  }, [selectedFilters]);

  const load = useCallback(
    async (p: number, q: string) => {
      setLoading(true);
      setError(null);
      try {
        const filterRequest = buildFilterRequest();
        const res = await fetchHouses({
          page: p,
          pageSize,
          query: q || undefined,
          filterRequest,
        });
        setData(res);
      } catch (_) {
        setError("ไม่สามารถโหลดข้อมูลบ้านได้");
      } finally {
        setLoading(false);
      }
    },
    [pageSize, buildFilterRequest]
  );

  useEffect(() => {
    // Only load data after URL parameters are initialized to prevent race condition
    if (!urlParamsInitialized) {
      console.log('URL params not yet initialized, skipping data load');
      return;
    }
    console.log('Data loading effect triggered:', { page, submittedQuery, selectedFilters });
    load(page, submittedQuery);
  }, [page, submittedQuery, selectedFilters, load, urlParamsInitialized]);

  const handleSearchSubmit = useCallback(() => {
    const q = query.trim();
    setSubmittedQuery(q);
    setPage(1);
    updateUrl(1, q, selectedFilters);
  }, [query, updateUrl, selectedFilters]);

  const handlePrev = useCallback(() => {
    const newPage = Math.max(1, page - 1);
    setPage(newPage);
    updateUrl(newPage, submittedQuery, selectedFilters);
  }, [page, submittedQuery, updateUrl, selectedFilters]);

  const handleNext = useCallback(() => {
    const totalPages = data?.totalPages ?? 1;
    const newPage = Math.min(totalPages, page + 1);
    setPage(newPage);
    updateUrl(newPage, submittedQuery, selectedFilters);
  }, [page, data?.totalPages, submittedQuery, updateUrl, selectedFilters]);

  // Filter handlers
  const handleFilterChange = useCallback(
    (filterName: string, filterData: any) => {
      const newFilters = {
        ...selectedFilters,
        [filterName]: filterData,
      };
      setSelectedFilters(newFilters);
      // Reset to page 1 when filters change
      setPage(1);
      // Update URL with new filters
      updateUrl(1, submittedQuery, newFilters);
    },
    [selectedFilters, submittedQuery, updateUrl]
  );

  const handleClearFilters = useCallback(() => {
    setSelectedFilters({});
    setPage(1);
    // Update URL to remove filter parameter
    updateUrl(1, submittedQuery, {});
  }, [submittedQuery, updateUrl]);

  const totalPages = data?.totalPages ?? 1;
  const items = data?.items ?? [];
  const canPrev = page > 1;
  const canNext = page < totalPages;

  return {
    data: { items, loading, error } as Data,
    search: { query, setQuery, handleSearchSubmit } as Search,
    pagination: {
      page,
      totalPages,
      canPrev,
      canNext,
      handlePrev,
      handleNext,
    } as Pagination,
    filters: {
      specs: filterSpecs,
      specsLoading,
      specsError,
      selectedFilters,
      handleFilterChange,
      handleClearFilters,
    } as Filters,
  };
}
