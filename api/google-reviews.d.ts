/** Minimal types for the api/google-reviews.js Vercel function, used by the local Vite middleware. */
export interface GoogleReviewsRequest {
  method?: string;
}

export interface GoogleReviewsResponse {
  setHeader(name: string, value: string): void;
  status(code: number): GoogleReviewsResponse;
  json(body: unknown): GoogleReviewsResponse;
}

export default function handler(req: GoogleReviewsRequest, res: GoogleReviewsResponse): Promise<void>;
