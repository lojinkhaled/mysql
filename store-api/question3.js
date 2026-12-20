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

// 1 Create Supplier
app.post("/suppliers", async (req, res) => {
    try {
        db = await connectDB(db);

        const { SupplierName, ContactNumber } = req.body;

        const [result] = await db.query(
            "INSERT INTO Suppliers (SupplierName, ContactNumber) VALUES (?, ?)",
            [SupplierName, ContactNumber]
        );

        return res.status(201).json({
            success: true,
            message: "Supplier created successfully",
            data: result
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// 2 Retrieve All Suppliers
app.get("/suppliers", async (req, res) => {
    try {
        db = await connectDB(db);

        const [result] = await db.query("SELECT * FROM Suppliers");

        if (!result.length) {
            return res.status(404).json({
                success: false,
                message: "No suppliers found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Suppliers found",
            data: result
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// 3 Update Supplier
app.patch("/suppliers/:id", async (req, res) => {
    try {
        db = await connectDB(db);

        const { SupplierName, ContactNumber } = req.body;
        const { id } = req.params;

        const [result] = await db.query(
            "UPDATE Suppliers SET SupplierName = ?, ContactNumber = ? WHERE SupplierID = ?",
            [SupplierName, ContactNumber, id]
        );

        if (result.affectedRows == 0) {
            return res.status(404).json({
                success: false,
                message: "Supplier not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Supplier updated successfully"
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// 4 Delete Supplier
app.delete("/suppliers/:id", async (req, res) => {
    try {
        db = await connectDB(db);

        const { id } = req.params;

        const [result] = await db.query(
            "DELETE FROM Suppliers WHERE SupplierID = ?",
            [id]
        );

        if (result.affectedRows == 0) {
            return res.status(404).json({
                success: false,
                message: "Supplier not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Supplier deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

app.listen(3001, () => {
    console.log("Server running on port 3001");
});
