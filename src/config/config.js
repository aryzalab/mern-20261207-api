import dotenv from "dotenv";

dotenv.config();

const config = {
  port: process.env.PORT || 5000,
  version: process.env.VERSION || "",
  name: process.env.NAME || "",
};

export default config;
