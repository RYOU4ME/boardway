import mongoose from "mongoose";
export const connectDB = (DB_URL: string) => {
  mongoose
    .connect(DB_URL)
    .then(() => {
      console.log("database connected");
    })
    .catch((err) => {
      console.log("-------database connection error-------");
      console.log(err);
    });
};
