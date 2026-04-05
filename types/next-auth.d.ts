import NextAuth from "next-auth"
import { JWT } from "next-auth/jwt"

declare module "next-auth" {
  interface Session {
    user: {
      id: string
      email: string
      name: string
      role: 'ADMIN' | 'MANAGER'
    }
  }

  interface User {
    id: string
    email: string
    name: string
    role: 'ADMIN' | 'MANAGER'
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string
    role: 'ADMIN' | 'MANAGER'
  }
}