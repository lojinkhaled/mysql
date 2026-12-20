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

app.patch("/products/bread", async (req, res) => {
    try {
        db = await connectDB(db);

        const [result] = await db.query(
            "UPDATE Products SET Price = ? WHERE ProductName = ?",
            [25.00, "Bread"]
        );

        if (result.affectedRows == 0) {
            return res.status(404).json({
                success: false,
                message: "Bread not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Bread price updated successfully"
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

app.listen(3004, () => {
    console.log("Server running on port 3004");
});
