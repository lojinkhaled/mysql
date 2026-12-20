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

app.get("/reports/never-sold", async (req, res) => {
    try {
        db = await connectDB(db);

        const [result] = await db.query(`
            SELECT *
            FROM Products
            WHERE ProductID NOT IN (
                SELECT ProductID FROM Sales
            )
        `);

        if (!result.length) {
            return res.status(404).json({
                success: false,
                message: "All products have been sold"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Products that have never been sold",
            data: result
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

app.listen(3009, () => {
    console.log("Server running on port 3009");
});