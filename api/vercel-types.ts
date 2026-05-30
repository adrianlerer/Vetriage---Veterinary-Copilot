export interface VercelRequest {
  method?: string
  body?: any
}

export interface VercelResponse {
  setHeader(name: string, value: string): void
  status(code: number): {
    json(body: unknown): unknown
    end(): unknown
  }
}

declare global {
  const process: {
    env: Record<string, string | undefined>
  }
}
