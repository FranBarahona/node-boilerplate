export interface User {
  id: string
  email: string
  name: string
}

export interface CreateUserInput {
  email: string
  name: string
}