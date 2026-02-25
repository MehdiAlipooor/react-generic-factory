export type Data = {
  avatar: Record<string, string>;
  contactInformation: { address: string; numbers: number[] };
  id: string;
  owner: { serial: string; displayName: string };
  scale: string;
  scopes: {
    clinical: "ACTIVE" | "DEACTIVE";
    educational: "ACTIVE" | "DEACTIVE";
  };
  serial: string;
  status: "ACTIVE" | "DEACTIVE";
  title: string;
};

export type Response = {
  businesses: {
    data: Data[];
    paginate: {
      hasNext: true;
      limit: number;
      sort: 1;
      total: number;
    };
  };
};
