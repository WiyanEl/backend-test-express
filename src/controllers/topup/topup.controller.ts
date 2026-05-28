import { Request, Response } from "express"
import { topupService } from "../../services/topup/topup.service"
import { successResponse, errorResponse } from '../../utils/response'
import { validateTopup } from "../../validations/topup/topup.validation"

export const topup = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user
    const validationError = validateTopup(req.body)
    if (validationError) {
      return errorResponse(res, validationError, 400)
    }

    const result = await topupService(user.userId, req.body)

    return successResponse(res, result, 'Top Up Balance berhasil')
  } catch (error: any) {
    const err = error as any
    const statusCode = err.statusCode || 500

    return errorResponse(res, err.message, statusCode)
  }
}