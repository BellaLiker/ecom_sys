import db from "../config/db.js";

export const createCategory = async (req, res) => {
  try {
    const { name, image } = req.body;

    if (!name) {
      return res.status(400).json({
        message: "Category name is required",
      });
    }

    await db.query(
      "INSERT INTO categories (name, image) VALUES (?, ?)",
      [name, image]
    );

    res.json({
      message: "Category created successfully",
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

export const getCategory = async (req, res) => {
  try {
    const [category] = await db.query(
      "SELECT * FROM categories ORDER BY id DESC"
    );

    res.json(category);
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};
