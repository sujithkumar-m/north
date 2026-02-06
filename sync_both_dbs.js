const { Client } = require('pg');
const fs = require('fs');
require('dotenv').config();

// The SQL script from our initialization file
const sql = `
-- Drop existing tables
DROP TABLE IF EXISTS OrderDetail CASCADE;
DROP TABLE IF EXISTS SalesOrder CASCADE;
DROP TABLE IF EXISTS Product CASCADE;
DROP TABLE IF EXISTS Supplier CASCADE;
DROP TABLE IF EXISTS Shipper CASCADE;
DROP TABLE IF EXISTS EmployeeTerritory CASCADE;
DROP TABLE IF EXISTS Employee CASCADE;
DROP TABLE IF EXISTS Customer CASCADE;
DROP TABLE IF EXISTS Territory CASCADE;
DROP TABLE IF EXISTS Region CASCADE;
DROP TABLE IF EXISTS Category CASCADE;
DROP TABLE IF EXISTS CustomerCustomerDemographic CASCADE;
DROP TABLE IF EXISTS CustomerDemographic CASCADE;

-- Create Tables
CREATE TABLE Category (
    categoryid SERIAL PRIMARY KEY,
    categoryname VARCHAR(15) NOT NULL,
    description TEXT,
    picture BYTEA
);

CREATE TABLE Region (
    regionid INT PRIMARY KEY,
    regiondescription VARCHAR(50) NOT NULL
);

CREATE TABLE Territory (
    territoryid VARCHAR(20) PRIMARY KEY,
    territorydescription VARCHAR(50) NOT NULL,
    regionid INT REFERENCES Region(regionid)
);

CREATE TABLE Customer (
    custid SERIAL PRIMARY KEY,
    companyname VARCHAR(40) NOT NULL,
    contactname VARCHAR(30),
    contacttitle VARCHAR(30),
    address VARCHAR(60),
    city VARCHAR(15),
    region VARCHAR(15),
    postalcode VARCHAR(10),
    country VARCHAR(15),
    phone VARCHAR(24),
    fax VARCHAR(24)
);

CREATE TABLE Employee (
    empid SERIAL PRIMARY KEY,
    lastname VARCHAR(20) NOT NULL,
    firstname VARCHAR(10) NOT NULL,
    title VARCHAR(30),
    titleofcourtesy VARCHAR(25),
    birthdate TIMESTAMP,
    hiredate TIMESTAMP,
    address VARCHAR(60),
    city VARCHAR(15),
    region VARCHAR(15),
    postalcode VARCHAR(10),
    country VARCHAR(15),
    phone VARCHAR(24),
    extension VARCHAR(4),
    photo BYTEA,
    notes TEXT,
    mgrid INT REFERENCES Employee(empid),
    photopath VARCHAR(255)
);

CREATE TABLE EmployeeTerritory (
    employeeid INT REFERENCES Employee(empid),
    territoryid VARCHAR(20) REFERENCES Territory(territoryid),
    PRIMARY KEY (employeeid, territoryid)
);

CREATE TABLE Supplier (
    supplierid SERIAL PRIMARY KEY,
    companyname VARCHAR(40) NOT NULL,
    contactname VARCHAR(30),
    contacttitle VARCHAR(30),
    address VARCHAR(60),
    city VARCHAR(15),
    region VARCHAR(15),
    postalcode VARCHAR(10),
    country VARCHAR(15),
    phone VARCHAR(24),
    fax VARCHAR(24),
    homepage TEXT
);

CREATE TABLE Product (
    productid SERIAL PRIMARY KEY,
    productname VARCHAR(40) NOT NULL,
    supplierid INT REFERENCES Supplier(supplierid),
    categoryid INT REFERENCES Category(categoryid),
    quantityperunit VARCHAR(20),
    unitprice DECIMAL(10, 2),
    unitsinstock SMALLINT,
    unitsonorder SMALLINT,
    reorderlevel SMALLINT,
    discontinued CHAR(1) NOT NULL
);

CREATE TABLE Shipper (
    shipperid SERIAL PRIMARY KEY,
    companyname VARCHAR(40) NOT NULL,
    phone VARCHAR(44)
);

CREATE TABLE SalesOrder (
    orderid SERIAL PRIMARY KEY,
    custid INT REFERENCES Customer(custid),
    empid INT REFERENCES Employee(empid),
    orderdate TIMESTAMP,
    requireddate TIMESTAMP,
    shippeddate TIMESTAMP,
    shipperid INT REFERENCES Shipper(shipperid),
    freight DECIMAL(10, 2),
    shipname VARCHAR(40),
    shipaddress VARCHAR(60),
    shipcity VARCHAR(15),
    shipregion VARCHAR(15),
    shippostalcode VARCHAR(10),
    shipcountry VARCHAR(15)
);

CREATE TABLE OrderDetail (
    orderid INT REFERENCES SalesOrder(orderid),
    productid INT REFERENCES Product(productid),
    unitprice DECIMAL(10, 2) NOT NULL,
    qty SMALLINT NOT NULL,
    discount DECIMAL(10, 2) NOT NULL,
    PRIMARY KEY (orderid, productid)
);

-- Insert Sample Data
INSERT INTO Category(categoryid, categoryname, description) VALUES (1, 'Beverages', 'Soft drinks, coffees, teas, beers, and ales');
INSERT INTO Supplier(supplierid, companyname) VALUES (1, 'Exotic Liquids');
INSERT INTO Product(productid, productname, supplierid, categoryid, unitprice, unitsinstock, discontinued) VALUES (1, 'Chai Mix', 1, 1, 18.00, 39, '0');
INSERT INTO Customer(custid, companyname) VALUES (1, 'Alfreds Futterkiste');

-- Reset sequences
SELECT setval('category_categoryid_seq', (SELECT max(categoryid) FROM category));
SELECT setval('supplier_supplierid_seq', (SELECT max(supplierid) FROM supplier));
SELECT setval('product_productid_seq', (SELECT max(productid) FROM product));
SELECT setval('customer_custid_seq', (SELECT max(custid) FROM customer));
`;

async function sync() {
    // We'll try to sync both common names just in case
    const dbNames = ['northwin_database', 'northwind_database'];

    for (const dbName of dbNames) {
        const client = new Client({
            user: 'postgres',
            host: 'localhost',
            database: dbName,
            password: 'northwind',
            port: 5432,
        });

        try {
            await client.connect();
            console.log(`Connected to: ${dbName}`);
            await client.query(sql);
            console.log(`Successfully created tables in: ${dbName}`);
        } catch (err) {
            console.error(`Could not connect to ${dbName}:`, err.message);
        } finally {
            await client.end();
        }
    }
}

sync();
