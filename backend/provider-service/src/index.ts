import "dotenv/config";
import connectDB from "./config/db.js";
import app from "./app.js";

const PORT = Number(process.env.PORT) || 4001;

//After successfully conecting the database, start the provider server, otherwise quit unexpectedly.
try {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Provider Service is running on port ${PORT}`);
    console.log(`Server: http://localhost:${PORT}`);
    console.log(`Health: http://localhost:${PORT}/api/health`);
    console.log(`Swagger UI: http://localhost:${PORT}/api/docs`);
  });
} catch (err) {
  console.error("Failed to start Provider Service", err);
  process.exit(1);
}
