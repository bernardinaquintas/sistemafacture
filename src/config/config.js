import dotenv from "dotenv";
dotenv.config();

export const agtConfig = {
    baseURL: process.env.AGT_Base_URL,
    username: process.env.AGT_USERNAME,
    password: process.env.AGT_PASSWORD,
}