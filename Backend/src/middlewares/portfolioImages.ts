// src/middlewares/portfolioImages.ts
import multer from "multer";
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import AppError from "../errors/AppError.js";

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024, files: 21 },
  fileFilter: (req, file, cb) => {
    const validName = /^(profileImage|projectImage_\d+)$/.test(file.fieldname);
    if (validName && file.mimetype.startsWith("image/")) return cb(null, true);
    cb(new AppError(400, "Only profile and project images are allowed"));
  },
});

export const uploadPortfolioImages = upload.any();

// multipart sends the portfolio as a JSON string in "data". Run before validation.
export const parsePortfolioData = (req, res, next) => {
  if (typeof req.body?.data === "string") {
    try {
      req.body = JSON.parse(req.body.data);
    } catch {
      return next(new AppError(400, "Invalid portfolio data"));
    }
  }
  next();
};

const save = async (buffer: Buffer, folder: string, width: number, height: number) => {
  const name = `${randomUUID()}.jpeg`;
  await mkdir(`uploads/${folder}`, { recursive: true });
  await sharp(buffer).rotate().resize(width, height, { fit: "cover" })
    .jpeg({ quality: 85 }).toFile(`uploads/${folder}/${name}`);
  return name;
};

// Run after validation, so rejected requests leave no files behind.
export const processPortfolioImages = async (req, res, next) => {
  for (const file of (req.files ?? [])) {
    if (file.fieldname === "profileImage") {
      if (!req.body.profile) throw new AppError(400, "Profile details are required");
      req.body.profile.imageUrl = await save(file.buffer, "profiles", 500, 500);
    } else {
      const project = req.body.projects?.[Number(file.fieldname.split("_")[1])];
      if (!project) throw new AppError(400, "Image does not match a project");
      project.image = await save(file.buffer, "projects", 800, 600);
    }
  }
  next();
};