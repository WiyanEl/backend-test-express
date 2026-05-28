import { Request, Response } from "express"
import { getProfileService, updateProfileService, uploadProfileImageService } from "../../services/profile/profile.service"
import { successResponse, errorResponse } from '../../utils/response'
import { validateUpdateProfile } from '../../validations/profile/profile.validate'

export const profile = async (req: Request, res: Response) => {
  try {
    const userPayload = (req as any).user

    const result = await getProfileService(userPayload.userId)

    return successResponse(res, result, 'Sukses')
  } catch (error: any) {
    const err = error as any
    const statusCode = err.statusCode || 500

    return errorResponse(res, err.message, statusCode)
  }
}

export const update = async (req: Request, res: Response) => {
  try {
    const userPayload = (req as any).user
    const validationError = validateUpdateProfile(req.body)
    if (validationError) {
      return errorResponse(res, validationError, 400)
    }

    const result = await updateProfileService(userPayload.userId, req.body)

    return successResponse(res, result, 'Update Pofile berhasil')
  } catch (error: any) {
    const err = error as any
    const statusCode = err.statusCode || 500
    return errorResponse(res, err.message, statusCode)
  }
}

export const uploadProfileImage = async (req: Request, res: Response) => {
  try {
    const userPayload = (req as any).user

    if (!req.file) {
      return errorResponse(
        res,
        'File image wajib diupload',
        400
      )
    }

    const result = await uploadProfileImageService(userPayload.userId, req.file.filename)

    return successResponse(
      res,
      result,
      'Update Profile Image berhasil'
    )
  } catch (error: any) {
    const err = error as any
    return errorResponse(
      res,
      err.message,
      err.statusCode || 500
    )
  }
}