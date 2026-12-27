import express from "express";
import { connectDB } from "./DB/connection.js";
import collectionRouter from "./modules/collection/collection.controller.js";
import bookRouter from "./modules/book/book.controller.js";
import logRouter from "./modules/log/log.controller.js";

const bootstrap = async () => {
  const app = express();
  app.use(express.json());

  await connectDB();

  app.use("/collection", collectionRouter);
  app.use("/books", bookRouter);
  app.use("/logs", logRouter);

  app.use((err, req, res, next) => {
    res.status(400).json({ message: err.message });
  });

  app.listen(3000, () => console.log("Server running on port 3000"));
};

export default bootstrap;
