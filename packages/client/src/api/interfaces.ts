export interface ValidationError {
  message: string
  errors: Record<string, string[]>
}

export interface IToken {
  token: string
  id: string
}
