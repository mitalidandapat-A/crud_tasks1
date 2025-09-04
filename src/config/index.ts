export const config = {
  port: process.env.PORT || 5000,
  jwtSecret: process.env.JWT_SECRET || "defaultsecret",
  databaseUrl: process.env.DATABASE_URL || "",
};
