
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

// 1. Record a Sale
app.post("/sales", async (req, res) => {
    try {
        db = await connectDB(db);

        const { ProductID, QuantitySold, SaleDate } = req.body;

        const [result] = await db.query(
            "INSERT INTO Sales (ProductID, QuantitySold, SaleDate) VALUES (?, ?, ?)",
            [ProductID, QuantitySold, SaleDate]
        );

        return res.status(201).json({
            success: true,
            message: "Sale recorded successfully",
            data: result
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// 2. Retrieve All Sales
app.get("/sales", async (req, res) => {
    try {
        db = await connectDB(db);

        const [result] = await db.query("SELECT * FROM Sales");

        if (!result.length) {
            return res.status(404).json({
                success: false,
                message: "No sales found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Sales found",
            data: result
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// 3. Retrieve Sales for a Specific Product
app.get("/sales/:ProductID", async (req, res) => {
    try {
        db = await connectDB(db);

        const { ProductID } = req.params;

        const [result] = await db.query(
            "SELECT * FROM Sales WHERE ProductID = ?",
            [ProductID]
        );

        if (!result.length) {
            return res.status(404).json({
                success: false,
                message: "No sales found for this product"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Sales found",
            data: result
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

app.listen(3002, () => {
    console.log("Server running on port 3002");
});
