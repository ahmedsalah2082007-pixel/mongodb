import { db } from "../../DB/connection.js";

// 7
export const addLog = async (req, res) => {
  res.status(201).json(await db.collection("logs").insertOne(req.body));
};
