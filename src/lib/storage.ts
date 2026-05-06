import { v2 as cloudinary } from "cloudinary";
import { env } from "./env";
import { uploadRules } from "./schemas";

function assertCloudinaryConfigured() {
  if (!env.cloudinaryCloudName || !env.cloudinaryApiKey || !env.cloudinaryApiSecret) {
    throw new Error("Cloudinary environment variables are not configured.");
  }

  cloudinary.config({
    cloud_name: env.cloudinaryCloudName,
    api_key: env.cloudinaryApiKey,
    api_secret: env.cloudinaryApiSecret,
    secure: true,
  });
}

export async function uploadImage(file: File) {
  if (!uploadRules.allowedTypes.includes(file.type)) {
    throw new Error("Unsupported image type.");
  }

  if (file.size > uploadRules.maxSizeBytes) {
    throw new Error("Image must be 4MB or smaller.");
  }

  assertCloudinaryConfigured();
  const bytes = Buffer.from(await file.arrayBuffer());

  return new Promise<{ secureUrl: string; publicId: string }>((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: env.cloudinaryFolder,
        resource_type: "image",
        allowed_formats: ["jpg", "jpeg", "png", "webp", "avif"],
        transformation: [{ quality: "auto", fetch_format: "auto" }],
      },
      (error, result) => {
        if (error || !result) {
          reject(error || new Error("Upload failed."));
          return;
        }

        resolve({ secureUrl: result.secure_url, publicId: result.public_id });
      },
    );

    stream.end(bytes);
  });
}
