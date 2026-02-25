export const fetchPosts = async (params: {
  offset?: string;
  scale?: string;
  status?: string;
  q?: string;
}) => {
  const url = new URL(`${process.env.NEXT_PUBLIC_API_URL}/businesses`);

  if (params.offset) url.searchParams.append("offset", params.offset);
  if (params.scale) url.searchParams.append("scale", params.scale);
  if (params.status) url.searchParams.append("status", params.status);
  if (params.q) url.searchParams.append("q", params.q);

  const response = await fetch(url.toString());
  if (!response.ok) throw new Error("Failed to fetch");
  return response.json();
};
