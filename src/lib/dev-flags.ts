export function shouldReadPublicDb() {
  return process.env.NODE_ENV !== "development" || process.env.USE_MONGODB_IN_DEV === "true";
}
