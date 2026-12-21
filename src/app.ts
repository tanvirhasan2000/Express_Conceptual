import express, { Application, type Request, type Response } from "express";
import fs from 'fs';
const app: Application = express();
import { pool } from "./db/index.js";
import { userRoute } from "./modules/users/users.route.js";
import { profileRoute } from "./modules/profile/profile.route.js";
import logger from "./middleware/logger.js";
import { authRouter } from "./auth/auth.route.js";
// connect middle were 
app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));// this can accept nestd data and url type data 

// creating Logger File 
app.use(logger);




app.get("/", (_req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "This is the root route",
    author: "ph",
  });
});
app.use("/api/v1/users", userRoute);
app.use("/api/v1/profile", profileRoute)
app.use("/api/v1/auth", authRouter)
//**7.7 getting all users and single user with parameter */
// app.get("/api/v1/users",)
//** specific user */


//**7.8 UPDATE users with the put method */

//**Delete users  */

export default app;