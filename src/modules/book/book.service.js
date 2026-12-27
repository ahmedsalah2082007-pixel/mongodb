import { db } from "../../DB/connection.js";

const books = db.collection("books");

// 5
export const addBook = async (req, res) => {
  res.status(201).json(await books.insertOne(req.body));
};

// 6
export const addBooks = async (req, res) => {
  res.status(201).json(await books.insertMany(req.body));
};

// 8
export const updateBook = async (req, res) => {
  const result = await books.updateOne(
    { title: req.params.title },
    { $set: { year: 2022 } }
  );
  res.json(result);
};

// 9
export const findByTitle = async (req, res) => {
  res.json(await books.findOne({ title: req.query.title }));
};

// 10
export const findByYear = async (req, res) => {
  const { from, to } = req.query;
  res.json(await books.find({ year: { $gte: Number(from), $lte: Number(to) } }).toArray());
};

// 11
export const findByGenre = async (req, res) => {
  res.json(await books.find({ genres: req.query.genre }).toArray());
};

// 12
export const skipLimit = async (req, res) => {
  res.json(await books.find().sort({ year: -1 }).skip(2).limit(3).toArray());
};

// 13
export const yearInteger = async (req, res) => {
  res.json(await books.find({ year: { $type: "int" } }).toArray());
};

// 14
export const excludeGenres = async (req, res) => {
  res.json(await books.find({ genres: { $nin: ["Horror", "Science Fiction"] } }).toArray());
};

// 15
export const deleteBeforeYear = async (req, res) => {
  res.json(await books.deleteMany({ year: { $lt: Number(req.query.year) } }));
};

// 16
export const aggregate1 = async (req, res) => {
  const result = await books
    .aggregate([{ $match: { year: { $gt: 2000 } } }, { $sort: { year: -1 } }])
    .toArray();
  res.json(result);
};

// 17
export const aggregate2 = async (req, res) => {
  const result = await books
    .aggregate([
      { $match: { year: { $gt: 2000 } } },
      { $project: { _id: 0, title: 1, author: 1, year: 1 } },
    ])
    .toArray();
  res.json(result);
};

// 18
export const aggregate3 = async (req, res) => {
  res.json(await books.aggregate([{ $unwind: "$genres" }]).toArray());
};

// 19
export const aggregate4 = async (req, res) => {
  const result = await books
    .aggregate([
      { $lookup: { from: "logs", localField: "title", foreignField: "book_title", as: "logs" } },
    ])
    .toArray();
  res.json(result);
};
