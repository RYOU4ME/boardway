import app from "./app";
import { connectDB } from "./config/db.config";
const PORT = 8080;
const DB_URL = "mongodb://localhost:27017/teams-13";

//*connect database
connectDB(DB_URL);

app.listen(PORT, () => {
  console.log(`server is running at http://localhost:${PORT}`);
});

//
