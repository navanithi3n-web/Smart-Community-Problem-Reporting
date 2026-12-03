import multer from "multer";
import path from "path";

// Store uploaded file in memory before sending to Cloudinary
const storage = multer.memoryStorage();

// Allow only jpg, jpeg, png, webp images
const fileFilter = (req, file, cb) => {
  const allowedMimeTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
  const allowedExtensions = [".jpg", ".jpeg", ".png", ".webp"];
  const ext = path.extname(file.originalname).toLowerCase();

  if (allowedMimeTypes.includes(file.mimetype) && allowedExtensions.includes(ext)) {
    cb(null, true);
  } else {
    const error = new Error("Only image files (jpg, jpeg, png, webp) are allowed");
    error.statusCode = 400;
    cb(error, false);
  }
};

// Max file size: 5 MB
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter,
});

export default upload;
