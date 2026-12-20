
const express = require('express');
const mysql = require('mysql2/promise');

const app = express();

app.use(express.json());

async function connectDB() {

    // Create Connection Pool
    const db = mysql.createPool({
        host: 'localhost',
        user: 'root',
        password: '',
        waitForConnections: true,
        connectionLimit: 10,
        queueLimit: 0
    });

    // Create Database if not exists
    await db.query('CREATE DATABASE IF NOT EXISTS store');

    // Select Database
    await db.query('USE store');

    // Create Suppliers Table
    await db.query(`
        CREATE TABLE IF NOT EXISTS Suppliers (
            SupplierID INT AUTO_INCREMENT PRIMARY KEY,
            SupplierName VARCHAR(100),
            ContactNumber VARCHAR(15)
        )
    `);

    // Create Products Table
    await db.query(`
        CREATE TABLE IF NOT EXISTS Products (
            ProductID INT AUTO_INCREMENT PRIMARY KEY,
            ProductName VARCHAR(100) NOT NULL,
            Price DECIMAL(10,2),
            StockQuantity INT,
            SupplierID INT,
            FOREIGN KEY (SupplierID) REFERENCES Suppliers(SupplierID)
        )
    `);

    // Create Sales Table
    await db.query(`
        CREATE TABLE IF NOT EXISTS Sales (
            SaleID INT AUTO_INCREMENT PRIMARY KEY,
            ProductID INT,
            QuantitySold INT,
            SaleDate DATE,
            FOREIGN KEY (ProductID) REFERENCES Products(ProductID)
        )
    `);

    console.log('Database and Tables Created Successfully');

    return db;
}

connectDB()
    .then((db) => {
        app.listen(3000, () => {
            console.log('Server running on port 3000');
        });
    })
    .catch((err) => {
        console.log(err);
    });
