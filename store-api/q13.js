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

app.get("/reports/all-sales", async (req, res) => {
    try {
        db = await connectDB(db);

        const [result] = await db.query(`
            SELECT Products.ProductName, Sales.QuantitySold, Sales.SaleDate
            FROM Sales
            JOIN Products ON Sales.ProductID = Products.ProductID
        `);

        return res.status(200).json({
            success: true,
            message: "Sales report retrieved successfully",
            data: result
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

app.listen(3010, () => {
    console.log("Server running on port 3010");
});