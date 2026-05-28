import { Request, Response } from "express"
import { transactionService, historyService } from "../../services/transaction/transaction.service"
import { successResponse, errorResponse } from '../../utils/response'
import { transactionValidation } from "../../validations/transaction/transaction.validation"

export const transaction = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user
    const validationError = transactionValidation(req.body)
    if (validationError) {
      return errorResponse(res, validationError, 400)
    }

    const result = await transactionService(user.userId, req.body)

    return successResponse(res, result, 'Transaksi berhasil')
  } catch (error: any) {
    const err = error as any
    const statusCode = err.statusCode || 500

    return errorResponse(res, err.message, statusCode)
  }
}

export const history = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user

    const offset = Number(req.query.offset) || 0
    const limit = req.query.limit ? Number(req.query.limit) : undefined

    const result = await historyService(user.userId, offset, limit)

    return successResponse(res, result, 'Get History Berhasil')
  } catch (error: any) {
    const err = error as any
    const statusCode = err.statusCode || 500

    return errorResponse(res, err.message, statusCode)
  }
}