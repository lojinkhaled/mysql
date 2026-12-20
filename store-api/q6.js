const mysql = require("mysql2/promise");

async function insertData() {
    let db;

    try {
        db = mysql.createPool({
            host: "127.0.0.1",
            user: "root",
            password: "",
            database: "store",
            waitForConnections: true,
            queueLimit: 0,
            connectionLimit: 10,
        });

        // 1. Add Supplier
        const [supplier] = await db.query(
            "INSERT INTO Suppliers (SupplierName, ContactNumber) VALUES (?, ?)",
            ["FreshFoods", "01001234567"]
        );

        const supplier_id = supplier.insertId;

        // 2. Insert Products
        const [milk] = await db.query(
            "INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) VALUES (?, ?, ?, ?)",
            ["Milk", 15.00, 50, supplier_id]
        );

        await db.query(
            "INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) VALUES (?, ?, ?, ?)",
            ["Bread", 10.00, 30, supplier_id]
        );

        await db.query(
            "INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) VALUES (?, ?, ?, ?)",
            ["Eggs", 20.00, 40, supplier_id]
        );

        // 3. Add Sale for 2 units of Milk
        await db.query(
            "INSERT INTO Sales (ProductID, QuantitySold, SaleDate) VALUES (?, ?, ?)",
            [milk.insertId, 2, "2025-05-20"]
        );

        console.log("Data Inserted Successfully");

    } catch (error) {
        console.log(error.message);

    } finally {
        if (db) await db.end();
    }
}

insertData();
