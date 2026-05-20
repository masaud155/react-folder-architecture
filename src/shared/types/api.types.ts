export type ApiResponse<TData> = {
  data: TData;
  message?: string;
};

export type PaginatedResponse<TData> = ApiResponse<TData[]> & {
  page: number;
  pageSize: number;
  total: number;
};
