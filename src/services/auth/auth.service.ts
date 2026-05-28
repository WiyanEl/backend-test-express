import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { userRepository } from '../../repositories/user.repository'
import { RegisterPayload, LoginPayload } from '../../interfaces/auth/auth.interface'

export const registerService = async (payload: RegisterPayload) => {
  const { first_name, last_name, email, password } = payload

  const existingUser = await userRepository.findByEmail(email)

  if (existingUser) {
    const err = new Error('Email sudah terdaftar')
    ;(err as any).statusCode = 400
    throw err
  }

  const hashedPassword = await bcrypt.hash(password, 10)

  const user = await userRepository.create({
    first_name,
    last_name,
    email,
    password: hashedPassword
  })

  return user
}

export const loginService = async (payload: LoginPayload) => {
  const { email, password } = payload

  const user = await userRepository.findByEmail(email)

  if (!user) {
    const err = new Error('Email tidak ditemukan')
    ;(err as any).statusCode = 401
    throw err
  }

  const isPasswordValid = await bcrypt.compare(password, user.password)

  if (!isPasswordValid) {
    const err = new Error('Email atau password salah')
    ;(err as any).statusCode = 401
    throw err
  }

  const token = jwt.sign(
    {
      userId: user.id,
      email: user.email
    },
    process.env.JWT_SECRET as string,
    { expiresIn: '12h' }
  )

  return {
    token,
    user
  }
}