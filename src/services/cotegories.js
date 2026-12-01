import pool from "../config/db.js";

class CategoryService {
  async addCategory(req) {
    const { name, description } = req.body;

    const existCategory = await pool.query(
      "SELECT * FROM categories WHERE name = $1",
      [name]
    );

    if (existCategory.rows.length) {
      return {
        status: 409,
        message: "This category was already created!",
      };
    }

    await pool.query(
      "INSERT INTO categories(name, description) VALUES($1, $2)",
      [name, description]
    );

    return {
      status: 201,
      message: "Category is successfully created!",
    };
  }

  async getAllCategories() {
    const categories = await pool.query(
      "SELECT id, name, description, created_at FROM categories"
    );

    return {
      status: 200,
      data: categories.rows,
    };
  }

  async updateCategory(req) {
    const { categoryId } = req.params;
    const { name, description } = req.body;

    const upCategory = await pool.query(
      "SELECT * FROM categories WHERE id = $1",
      [categoryId]
    );

    if (upCategory.rows.length === 0) {
      return {
        status: 404,
        message: "Category is not found with this id!",
      };
    }

    const updatedName = name ?? upCategory.rows[0].name;
    const updatedDescription = description ?? upCategory.rows[0].description;

    await pool.query(
      "UPDATE categories SET name = $1, description = $2 WHERE id = $3",
      [updatedName, updatedDescription, categoryId]
    );

    return {
      status: 200,
      message: "Category updated!",
    };
  }

  async deleteCategory(req) {
    const { categoryId } = req.params;

    const delCategory = await pool.query(
      "SELECT * FROM categories WHERE id = $1",
      [categoryId]
    );

    if (delCategory.rows.length === 0) {
      return {
        status: 404,
        message: "Category is not found with this id!",
      };
    }

    await pool.query("DELETE FROM categories WHERE id = $1", [categoryId]);

    return {
      status: 200,
      message: "Category is successfully deleted!",
    };
  }
}

export default new CategoryService();
