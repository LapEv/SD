export interface ValidationError {
  message: string
  errors: Record<string, string[]>
}

export interface IToken {
  token: string
  id: string
}

export interface WithMessage<T> {
  data: T
  message: { text: string; type: string }
}

export interface WithoutMessage<T> {
  data: T
}
