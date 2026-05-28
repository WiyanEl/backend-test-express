import { Request, Response } from "express"
import { getBalanceService } from "../../services/balance/balance.service"
import { successResponse, errorResponse } from '../../utils/response'

export const getBalance = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user

    const balance = await getBalanceService(user.userId)

    return successResponse(res, { balance }, 'Get Balance Berhasil')
  } catch (error: any) {
    const statusCode = error.statusCode || 500
    return errorResponse(res, error.message, statusCode)
  }
}