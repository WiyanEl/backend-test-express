import { Request, Response } from "express"
import { getAllBannerService } from "../../services/banner/banner.service"
import { successResponse, errorResponse } from '../../utils/response'

export const getAllBanner = async (req: Request, res: Response) => {
  try {
    const result = await getAllBannerService()

    return successResponse(res, result, 'Sukses')
  } catch (error: any) {
    const err = error as any
    const statusCode = err.statusCode || 500

    return errorResponse(res, err.message, statusCode)
  }
}