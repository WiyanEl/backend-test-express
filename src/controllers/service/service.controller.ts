import { Request, Response } from "express"
import { getAllServiceService } from "../../services/service/service.service"
import { successResponse, errorResponse } from '../../utils/response'

export const getAllService = async (req: Request, res: Response) => {
  try {
    const result = await getAllServiceService()

    return successResponse(res, result, 'Sukses')
  } catch (error: any) {
    const statusCode = error.statusCode || 500
    return errorResponse(res, error.message, statusCode)
  }
}