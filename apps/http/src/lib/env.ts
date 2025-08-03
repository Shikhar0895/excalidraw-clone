import { z } from 'zod';
import dotenv from "dotenv"

dotenv.config();

const envSchema = z.object({
    API_BASE_URL : z.url(),
    APP_BASE_URL: z.url(),
    NODE_ENV: z.enum([
        'developement',
        'test',
        'production'
    ]).default('developement'),
    PORT: z.coerce.number().default(5000),
GOOGLE_CLIENT_ID: z.string(),
GOOGLE_CLIENT_SECRET: z.string()
});

export const env = envSchema.parse(process.env);

