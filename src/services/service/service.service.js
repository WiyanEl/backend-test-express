import { serviceRepository } from "../../repositories/service.repository";
export const getAllServiceService = async () => {
    const services = await serviceRepository.findAll();
    if (!services || services.length === 0) {
        const err = new Error("Service tidak ditemukan");
        err.statusCode = 404;
        throw err;
    }
    return services.map((service) => ({
        service_code: service.service_code,
        service_name: service.service_name,
        service_icon: service.service_icon,
        service_tariff: service.service_tariff
    }));
};
