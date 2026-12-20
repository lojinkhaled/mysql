
const mysql = require("mysql2/promise");
const express = require("express");

const app = express();
app.use(express.json());

let db = undefined;

async function connectDB(db) {
    try {
        if (db) return db;

        db = mysql.createPool({
            host: "127.0.0.1",
            user: "root",
            password: "",
            database: "store",

            waitForConnections: true,
            queueLimit: 0,
            connectionLimit: 10,
        });

        return db;

    } catch (error) {
        console.log(error.message ?? error);
    }
}

// 1. Create Product
app.post("/products", async (req, res) => {
    try {
        db = await connectDB(db);

        const { ProductName, Price, StockQuantity, SupplierID } = req.body;

        const [result] = await db.query(
            "INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) VALUES (?, ?, ?, ?)",
            [ProductName, Price, StockQuantity, SupplierID]
        );

        return res.status(201).json({
            success: true,
            message: "Product created successfully",
            data: result
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// 2. Retrieve All Products
app.get("/products", async (req, res) => {
    try {
        db = await connectDB(db);

        const [result] = await db.query("SELECT * FROM Products");

        if (!result.length) {
            return res.status(404).json({
                success: false,
                message: "No products found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Products found",
            data: result
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// 3. Retrieve Product By ID
app.get("/products/:id", async (req, res) => {
    try {
        db = await connectDB(db);

        const { id } = req.params;

        const [result] = await db.query(
            "SELECT * FROM Products WHERE ProductID = ?",
            [id]
        );

        if (!result.length) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Product found",
            data: result[0]
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// 4. Update Product
app.patch("/products/:id", async (req, res) => {
    try {
        db = await connectDB(db);

        const { ProductName, Price, StockQuantity, SupplierID } = req.body;
        const { id } = req.params;

        const [result] = await db.query(
            "UPDATE Products SET ProductName = ?, Price = ?, StockQuantity = ?, SupplierID = ? WHERE ProductID = ?",
            [ProductName, Price, StockQuantity, SupplierID, id]
        );

        if (result.affectedRows == 0) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Product updated successfully"
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// 5. Delete Product
app.delete("/products/:id", async (req, res) => {
    try {
        db = await connectDB(db);

        const { id } = req.params;

        const [result] = await db.query(
            "DELETE FROM Products WHERE ProductID = ?",
            [id]
        );

        if (result.affectedRows == 0) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Product deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});
