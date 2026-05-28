import prisma from '../../lib/prisma'

export const userRepository = {
  findByEmail: async (email: string) => {
    return prisma.user.findUnique({
      where: { email }
    })
  },
  findById: async (id: number) => {
    return prisma.user.findUnique({
      where: { id }
    })
  },
  create: async (data: {
    first_name: string
    last_name: string
    email: string
    password: string
  }) => {
    return prisma.user.create({
      data
    })
  },
  update: async (
    id: number,
    data: {
      first_name?: string
      last_name?: string
      profile_image?: string | null
    }
  ) => {
    return prisma.user.update({
      where: { id },
      data
    })
  }
}