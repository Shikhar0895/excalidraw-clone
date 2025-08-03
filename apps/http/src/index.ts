import app from "./app";
import { env } from "./lib/env";
import logger from "./lib/logger";
import connectDb from "./utils/connectDb";

connectDb().then(() => app.listen(env.PORT, () => {
    try {
        logger.info(`app is listening on ${env.API_BASE_URL}`)
    } catch (error) {
        logger.error('Failed to start server:', error);
        process.exit(1);
    }
}) ).catch((err) => {console.error})
