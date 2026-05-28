export const successResponse = (res, data, message = 'Success', status = 0) => {
    return res.status(200).json({
        status,
        message,
        data
    });
};
export const errorResponse = (res, message = 'Error', code = 500, status = 102) => {
    return res.status(code).json({
        status,
        message,
        data: null
    });
};
