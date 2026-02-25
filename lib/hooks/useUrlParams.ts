"use client";

import { useCallback, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

type Primitive = string | number | boolean | null | undefined;

type UpdateOptions = {
  replace?: boolean; // default true
  scroll?: boolean; // default false
};

export const useUrlParams = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  /**
   * Create a mutable copy of current params
   */
  const createParams = useCallback(() => {
    return new URLSearchParams(searchParams.toString());
  }, [searchParams]);

  /**
   * Push updated params to router
   */
  const commit = useCallback(
    (params: URLSearchParams, options?: UpdateOptions) => {
      const { replace = true, scroll = false } = options ?? {};

      const queryString = params.toString();
      const url = queryString ? `${pathname}?${queryString}` : pathname;

      if (replace) {
        router.replace(url, { scroll });
      } else {
        router.push(url, { scroll });
      }
    },
    [router, pathname],
  );

  /**
   * Read a param
   */
  const get = useCallback(
    (key: string) => {
      return searchParams.get(key);
    },
    [searchParams],
  );

  /**
   * Read all params as object
   */
  const getAll = useMemo(() => {
    return Object.fromEntries(searchParams.entries());
  }, [searchParams]);

  /**
   * Set or update a single param
   */
  const set = useCallback(
    (key: string, value: Primitive, options?: UpdateOptions) => {
      const params = createParams();

      if (value === null || value === undefined || value === "") {
        params.delete(key);
      } else {
        params.set(key, String(value));
      }

      commit(params, options);
    },
    [createParams, commit],
  );

  /**
   * Remove a param
   */
  const remove = useCallback(
    (key: string, options?: UpdateOptions) => {
      const params = createParams();
      params.delete(key);
      commit(params, options);
    },
    [createParams, commit],
  );

  /**
   * Update multiple params at once
   */
  const update = useCallback(
    (updates: Record<string, Primitive>, options?: UpdateOptions) => {
      const params = createParams();

      Object.entries(updates).forEach(([key, value]) => {
        if (value === null || value === undefined || value === "") {
          params.delete(key);
        } else {
          params.set(key, String(value));
        }
      });

      commit(params, options);
    },
    [createParams, commit],
  );

  /**
   * Clear all params
   */
  const clear = useCallback(
    (options?: UpdateOptions) => {
      commit(new URLSearchParams(), options);
    },
    [commit],
  );

  return {
    get,
    getAll,
    set,
    remove,
    update,
    clear,
  };
};
