import express, { NextFunction, Request, Response } from "express"
import bodyParser from "body-parser";
import cors from "cors"
import { env } from "./lib/env";
import logger from "./lib/logger";
import { toNodeHandler } from "better-auth/node";
import { auth } from "./lib/auth";

const app = express()

// app.use(bodyParser.json())

app.use((req: Request, res: Response , next: NextFunction) => {
    logger.info(`${req.method} ${req.url}`);
    next();
});

app.use(cors({
    origin: `${env.APP_BASE_URL}`,
    allowedHeaders: ["content-type", "Authorization", "Access-Control-Allow-Origin"],
    methods: ["POST", "GET", "PUT", "DELETE", "PATCH"],
    credentials: true
}));


app.all('/api/auth/*splat', toNodeHandler(auth));


// app.use(express.json({limit: "16kb"}))
//Error handling middleware
app.use(( err: Error, req: Request, res: Response , next: NextFunction) => {
    logger.error('Unhandled error: ', err);
    res.status(500).json({message: 'Internal Server Error'});
})

export default app;