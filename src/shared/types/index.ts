// Shared type definitions used across features
export type ApiResponse<T> = {
  data: T | null;
  error: string | null;
};
