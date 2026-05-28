import { bannerRepository } from "../../repositories/banner.repository";
export const getAllBannerService = async () => {
    const banners = await bannerRepository.findAll();
    if (!banners || banners.length === 0) {
        const err = new Error("Banner tidak ditemukan");
        err.statusCode = 404;
        throw err;
    }
    return banners.map((banner) => ({
        banner_name: banner.banner_name,
        banner_image: banner.banner_image,
        description: banner.description
    }));
};
