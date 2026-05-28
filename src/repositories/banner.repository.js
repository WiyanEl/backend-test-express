import prisma from '../lib/prisma';
export const bannerRepository = {
    findAll: async () => {
        return prisma.banner.findMany();
    }
};
