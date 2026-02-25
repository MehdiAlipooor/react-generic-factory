"use client";

import {
  createContext,
  type FC,
  useContext,
  useEffect,
  useMemo,
  useState,
  useCallback,
  useRef,
} from "react";
import {
  CreateProviderFactoryProps,
  ProviderProps,
  ProviderValueProps,
} from "./types";
import { useGenericRequestQueries } from "./hooks/useGenericRequestQueries";

export function createProviderFactory<ResponseType, Entity>(
  props: CreateProviderFactoryProps<ResponseType>,
) {
  const {
    useFetchDataQuery,
    getNextOffset,
    queryParamConfig,
    initialParams = {},
  } = props;

  const Context = createContext<ProviderValueProps<ResponseType, Entity>>({
    isLoading: false,
    data: null,
    fetchNextPage: () => {},
    updateParams: () => {},
    updateSearch: () => {},
    params: {},
    list: [],
  });

  const Provider: FC<ProviderProps> = ({ children }) => {
    const [items, setItems] = useState<Entity[]>([]);
    const prevParams = useRef<Record<string, string>>({});
    const mounted = useRef(true);

    const { params, updateParams, updateSearch } = useGenericRequestQueries(
      queryParamConfig,
      initialParams,
    );

    const normalizedParams = useMemo(() => {
      const result: Record<string, string> = {};

      queryParamConfig.forEach((config) => {
        const val = params[config.key];
        if (!val) return;

        if (config.normalize) {
          result[config.key] = config.normalize(val);
        } else {
          result[config.key] = val;
        }
      });

      return result;
    }, [params, queryParamConfig]);

    const { data, isLoading } = useFetchDataQuery(normalizedParams);

    const flatList = useMemo(() => {
      if (!data) return [];

      const dataKey = Object.keys(data).find(
        (k) => !["is_ok", "message", "_"].includes(k),
      );

      return dataKey && data[dataKey]?.data ? data[dataKey].data : [];
    }, [data]);

    /**
     * @description Reset when filters change
     */
    useEffect(() => {
      if (!mounted.current) {
        mounted.current = true;
        prevParams.current = params;
        return;
      }

      const filterChanged = Object.keys(params).some(
        (key) => key !== "offset" && params[key] !== prevParams.current[key],
      );

      if (!filterChanged) return;

      if (params.offset) {
        updateParams({ offset: "" });
      }

      setItems([]);
      prevParams.current = params;
    }, [params, updateParams]);

    useEffect(() => {
      if (!flatList?.length) return;

      setItems((prev) => {
        if (!params.offset) return flatList as Entity[];

        const existing = new Set(prev.map((item) => (item as any).id));
        const fresh = (flatList as Entity[]).filter(
          (item) => !existing.has((item as any).id),
        );

        return [...prev, ...fresh];
      });
    }, [flatList, params.offset]);

    const fetchNextPage = useCallback(() => {
      if (!data) return;

      const next = getNextOffset(data);
      if (next) {
        updateParams({ offset: next });
      }
    }, [data, getNextOffset, updateParams]);

    const value = useMemo(
      () => ({
        isLoading,
        data,
        fetchNextPage,
        updateParams,
        updateSearch,
        params,
        list: items,
      }),
      [
        isLoading,
        data,
        fetchNextPage,
        updateParams,
        updateSearch,
        params,
        items,
      ],
    );

    return <Context.Provider value={value}>{children}</Context.Provider>;
  };

  const useProvider = () => {
    return useContext(Context);
  };

  return {
    Context,
    Provider,
    useContextProvider: useProvider,
  };
}
