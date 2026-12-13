import app from "./app.js";
import { initDB } from "./db/index.js";
const port = 5000;

const main=async()=>{
  await initDB();
  app.listen(port, () => {
  console.log(`Express server is running on http://localhost:${port}`);
});
}
main();