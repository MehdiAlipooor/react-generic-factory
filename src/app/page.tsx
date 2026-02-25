"use client";

import { Container } from "@mantine/core";
import { createProviderFactory } from "../../lib/createProviderFactory";
import { SubPage } from "./components/SubPage";
import { usePosts } from "../../hooks/usePosts";
import { Data, Response } from "../../types";

const { Provider, useContextProvider } = createProviderFactory<Response, Data>({
  useFetchDataQuery: usePosts,
  getNextOffset: (data) =>
    data?.businesses?.data?.[data.businesses.data.length - 1]?.id.toString(),
  queryParamConfig: [
    { key: "offset", muted: false },
    { key: "q", muted: true, delay: 1000 },
    { key: "scale", muted: true, delay: 2000 },
    {
      key: "status",
      muted: true,
      delay: 1000,
      normalize: (value: string) => value.toUpperCase(),
    },
  ],
});

export default function Home() {
  return (
    <Provider>
      <Container>
        <SubPage />
      </Container>
    </Provider>
  );
}

export const usePostsContext = useContextProvider;
