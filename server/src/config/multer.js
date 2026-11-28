import multer, { memoryStorage } from "multer";

const upload = multer({
  storage: memoryStorage(),
  limits: {
    files: 5,
    fileSize: 1 * 1024 * 1024, //1M
  },
});

export default upload;
