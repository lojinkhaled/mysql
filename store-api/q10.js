const mysql = require("mysql2/promise");
const express = require("express");

const app = express();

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

app.get("/reports/highest-stock", async (req, res) => {
    try {
        db = await connectDB(db);

        const [result] = await db.query(
            "SELECT * FROM Products ORDER BY StockQuantity DESC LIMIT 1"
        );

        if (!result.length) {
            return res.status(404).json({
                success: false,
                message: "No products found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Product with highest stock found",
            data: result
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

app.listen(3007, () => {
    console.log("Server running on port 3007");
});
