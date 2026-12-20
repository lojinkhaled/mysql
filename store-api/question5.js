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

// 1 Add Category Column
app.post("/products/add-category", async (req, res) => {
    try {
        db = await connectDB(db);

        await db.query(
            "ALTER TABLE Products ADD COLUMN Category VARCHAR(100)"
        );

        return res.status(200).json({
            success: true,
            message: "Category column added successfully"
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// 2 Remove Category Column
app.delete("/products/remove-category", async (req, res) => {
    try {
        db = await connectDB(db);

        await db.query(
            "ALTER TABLE Products DROP COLUMN Category"
        );

        return res.status(200).json({
            success: true,
            message: "Category column removed successfully"
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// 3 Change ContactNumber to VARCHAR(15)
app.patch("/suppliers/change-phone", async (req, res) => {
    try {
        db = await connectDB(db);

        await db.query(
            "ALTER TABLE Suppliers MODIFY ContactNumber VARCHAR(15)"
        );

        return res.status(200).json({
            success: true,
            message: "ContactNumber changed to VARCHAR(15) successfully"
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// 4 Make ProductName NOT NULL
app.patch("/products/name-not-null", async (req, res) => {
    try {
        db = await connectDB(db);

        await db.query(
            "ALTER TABLE Products MODIFY ProductName VARCHAR(100) NOT NULL"
        );

        return res.status(200).json({
            success: true,
            message: "ProductName changed to NOT NULL successfully"
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

app.listen(3003, () => {
    console.log("Server running on port 3003");
});
