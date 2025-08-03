import  PrismaClient  from "@repo/db/client"
import { logger } from "better-auth";

export default async function connectDb (){
 try {
    const requestDb = await PrismaClient.$connect();

    console.log("db connected successfully");
 } catch (error) {
    logger.error("Message from connectDB: Db not reachable")
    console.log(error)
    process.exit(1)
 }
}