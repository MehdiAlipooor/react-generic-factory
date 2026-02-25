import { useDebouncedCallback } from "@mantine/hooks";
import { useUrlParams } from "./useUrlParams";
import { useCallback, useMemo, useRef, useState } from "react";
import { QueryParamConfig } from "../types";

export function useGenericRequestQueries(
  config: QueryParamConfig[],
  initialParams: Record<string, string> = {},
) {
  const { get, set } = useUrlParams();

  const [localParams, setLocalParams] =
    useState<Record<string, string>>(initialParams);

  /**
   * @description setting debounce in ref, to saving it in re-renders
   */
  const debouncedSetRef = useRef<Record<string, Function>>({});

  config.forEach((paramConfig) => {
    if (!(paramConfig.muted && paramConfig.delay)) {
      return;
    }

    /**
     * @description Initializing debounced function for muted params;
     */
    debouncedSetRef.current[paramConfig.key] = useDebouncedCallback(
      (value: string) => {
        set(paramConfig.key, value);
      },
      paramConfig.delay,
    );
  });

  const getParamValue = useCallback(
    (paramConfig: QueryParamConfig) => {
      if (paramConfig.muted) {
        return get(paramConfig.key) ?? paramConfig.defaultValue;
      }
      return localParams[paramConfig.key] ?? paramConfig.defaultValue;
    },
    [localParams, get],
  );

  const params = useMemo(() => {
    const allParams: Record<string, string> = {};

    config.forEach((paramConfig) => {
      const value = getParamValue(paramConfig);
      if (!value) {
        return;
      }

      allParams[paramConfig.key] = value;
    });

    return allParams;
  }, [config, getParamValue]);

  const updateParams = useCallback(
    (newParams: Record<string, string>) => {
      config.forEach((paramConfig) => {
        const newValue = newParams[paramConfig.key];

        if (newValue === undefined) {
          return;
        }

        if (paramConfig.muted) {
          if (paramConfig.delay && debouncedSetRef.current[paramConfig.key]) {
            debouncedSetRef.current[paramConfig.key](newValue);
          } else {
            set(paramConfig.key, newValue);
          }
        } else {
          setLocalParams((prev) => ({
            ...prev,
            [paramConfig.key]: newValue,
          }));
        }
      });
    },
    [config, set],
  );

  const updateSearch = useCallback(
    (search: string) => {
      updateParams({ q: search });
    },
    [updateParams],
  );

  return {
    params,
    updateParams,
    updateSearch,
  };
}
