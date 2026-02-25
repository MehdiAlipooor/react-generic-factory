"use client";

import { usePostsContext } from "../page";
import { Button, Select, TextInput } from "@mantine/core";

export function SubPage() {
  const { list, isLoading, fetchNextPage, updateParams, updateSearch, params } =
    usePostsContext();

  return (
    <div>
      <TextInput
        placeholder="Search posts..."
        defaultValue={params.q}
        onChange={(e) => updateSearch(e.target.value)}
      />

      <Select
        placeholder="Select status"
        value={params.status}
        onChange={(value) => updateParams({ status: value || "" })}
        data={[
          { value: "", label: "none" },
          { value: "ACTIVE", label: "Active" },
          { value: "inactive", label: "Inactive" },
          { value: "pending", label: "Pending" },
        ]}
      />

      <Select
        placeholder="Select scale"
        value={params.scale}
        onChange={(value) => updateParams({ scale: value || "" })}
        data={[
          { value: "", label: "None" },
          { value: "CENTER", label: "Organisms" },
          { value: "MOLECULES", label: "Molecules" },
          { value: "CELLS", label: "Cells" },
        ]}
      />

      <div>
        {list.map((item) => (
          <div key={item.id}>{item?.owner?.displayName}</div>
        ))}
      </div>

      {list.length > 0 && (
        <Button onClick={fetchNextPage} loading={isLoading}>
          Load More
        </Button>
      )}
    </div>
  );
}
