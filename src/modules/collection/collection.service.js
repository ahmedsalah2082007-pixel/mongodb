import { db } from "../../DB/connection.js";

// 1
export const createBooks = async (req, res) => {
  await db.createCollection("books", {
    validator: {
      $jsonSchema: {
        required: ["title"],
        properties: { title: { bsonType: "string", minLength: 1 } },
      },
    },
  });
  res.status(201).json({ message: "books collection created" });
};

// 2
export const createAuthors = async (req, res) => {
  const result = await db.collection("authors").insertOne(req.body);
  res.status(201).json(result);
};

// 3
export const createLogs = async (req, res) => {
  await db.createCollection("logs", { capped: true, size: 1024 * 1024 });
  res.status(201).json({ message: "logs capped collection created" });
};

// 4
export const createIndex = async (req, res) => {
  const index = await db.collection("books").createIndex({ title: 1 });
  res.status(201).json({ index });
};
