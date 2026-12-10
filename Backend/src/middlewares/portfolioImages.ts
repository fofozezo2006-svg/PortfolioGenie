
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

    if (validName && file.mimetype.startsWith("image/")) {
      return cb(null, true);
    }

    cb(new AppError(400, "Only profile and project images are allowed"));
  },
});

export const uploadPortfolioImages = upload.any();

// Parse the portfolio JSON sent in the "data" field.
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

// Save the image and return its full URL.
const save = async (
  buffer: Buffer,
  folder: string,
  width: number,
  height: number
): Promise<string> => {
  const name = `${randomUUID()}.jpeg`;

  await mkdir(`uploads/${folder}`, { recursive: true });

  await sharp(buffer)
    .rotate()
    .resize(width, height, { fit: "cover" })
    .jpeg({ quality: 85 })
    .toFile(`uploads/${folder}/${name}`);

  const hostName = process.env.HOST_NAME?.replace(/\/+$/, "");

  if (!hostName) {
    throw new AppError(500, "HOST_NAME environment variable is not configured");
  }

  return `${hostName}/uploads/${folder}/${name}`;
};

// Run after validation, so rejected requests leave no files behind.
export const processPortfolioImages = async (req, res, next) => {
  try {
    for (const file of req.files ?? []) {
      if (file.fieldname === "profileImage") {
        if (!req.body.profile) {
          throw new AppError(400, "Profile details are required");
        }

        req.body.profile.imageUrl = await save(
          file.buffer,
          "profiles",
          500,
          500
        );
      } else {
        const projectIndex = Number(file.fieldname.split("_")[1]);
        const project = req.body.projects?.[projectIndex];

        if (!project) {
          throw new AppError(400, "Image does not match a project");
        }

        project.image = await save(
          file.buffer,
          "projects",
          800,
          600
        );
      }
    }

    next();
  } catch (error) {
    next(error);
  }
};