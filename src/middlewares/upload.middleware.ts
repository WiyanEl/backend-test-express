import multer from 'multer'
import path from 'path'
import fs from 'fs'

const uploadPath = 'uploads/profile'

if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath, { recursive: true })
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, uploadPath)
  },

  filename: (_req, file, cb) => {
    const uniqueName =
      Date.now() + path.extname(file.originalname)

    cb(null, uniqueName)
  }
})

const fileFilter: multer.Options['fileFilter'] = (
  _req,
  file,
  cb
) => {
  const allowedMimeTypes = [
    'image/jpeg',
    'image/png'
  ]

  if (allowedMimeTypes.includes(file.mimetype)) {
    cb(null, true)
  } else {
    cb(
      new Error(
        'Format image harus jpeg atau png'
      )
    )
  }
}

export const uploadProfileImage = multer({
  storage,
  fileFilter
})