import { UseQueryResult } from "@tanstack/react-query";
import { ReactNode } from "react";

export type QueryParamConfig = {
  key: string;
  muted?: boolean;
  defaultValue?: string;

  /**
   * @description in ms
   */
  delay?: number;

  /**
   * @decription to normalize an input
   */
  normalize?: (value: string) => string;
};

export type ProviderProps = {
  children: ReactNode;
};

export type CreateProviderFactoryProps<ResponseType> = {
  useFetchDataQuery: (
    params: Record<string, string>,
  ) => UseQueryResult<any, Error>;
  getNextOffset: (data: ResponseType) => string | undefined;
  queryParamConfig: QueryParamConfig[];
  initialParams?: Record<string, string>;
};

export type ProviderValueProps<ResponseType, Entity> = {
  isLoading: boolean;
  data: ResponseType | null;
  fetchNextPage: () => void;
  updateParams: (params: Record<string, string>) => void;
  updateSearch: (search: string) => void;
  params: Record<string, string>;
  list: Entity[];
};
