const { Client } = require('pg');
const fs = require('fs');
require('dotenv').config();

const sql = `
-- Drop existing tables to start fresh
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

-- Insert Data
INSERT INTO Employee(empid, lastname, firstname, title, titleofcourtesy, birthdate, hiredate, address, city, region, postalcode, country, phone, mgrid)
  VALUES(1, 'Davis', 'Sara', 'CEO', 'Ms.', '19581208 00:00:00.000', '20020501 00:00:00.000', '7890 - 20th Ave. E., Apt. 2A', 'Seattle', 'WA', '10003', 'USA', '(206) 555-0101', NULL);
INSERT INTO Employee(empid, lastname, firstname, title, titleofcourtesy, birthdate, hiredate, address, city, region, postalcode, country, phone, mgrid)
  VALUES(2, 'Funk', 'Don', 'Vice President, Sales', 'Dr.', '19620219 00:00:00.000', '20020814 00:00:00.000', '9012 W. Capital Way', 'Tacoma', 'WA', '10001', 'USA', '(206) 555-0100', 1);
INSERT INTO Employee(empid, lastname, firstname, title, titleofcourtesy, birthdate, hiredate, address, city, region, postalcode, country, phone, mgrid)
  VALUES(3, 'Lew', 'Judy', 'Sales Manager', 'Ms.', '19730830 00:00:00.000', '20020401 00:00:00.000', '2345 Moss Bay Blvd.', 'Kirkland', 'WA', '10007', 'USA', '(206) 555-0103', 2);

INSERT INTO Supplier(supplierid, companyname, contactname, contacttitle, address, city, region, postalcode, country, phone, fax)
  VALUES(1, 'Supplier SWRXU', 'Adolphi, Stephan', 'Purchasing Manager', '2345 Gilbert St.', 'London', NULL, '10023', 'UK', '(171) 456-7890', NULL);
INSERT INTO Supplier(supplierid, companyname, contactname, contacttitle, address, city, region, postalcode, country, phone, fax)
  VALUES(2, 'Supplier VHQZD', 'Hance, Jim', 'Order Administrator', 'P.O. Box 5678', 'New Orleans', 'LA', '10013', 'USA', '(100) 555-0111', NULL);

INSERT INTO Category(categoryid, categoryname, description)
  VALUES(1, 'Beverages', 'Soft drinks, coffees, teas, beers, and ales');
INSERT INTO Category(categoryid, categoryname, description)
  VALUES(2, 'Condiments', 'Sweet and savory sauces, relishes, spreads, and seasonings');
INSERT INTO Category(categoryid, categoryname, description)
  VALUES(3, 'Confections', 'Desserts, candies, and sweet breads');

INSERT INTO Product(productid, productname, supplierid, categoryid, unitprice, unitsinstock, discontinued)
  VALUES(1, 'Product HHYDP', 1, 1, 18.00, 39, '0');
INSERT INTO Product(productid, productname, supplierid, categoryid, unitprice, unitsinstock, discontinued)
  VALUES(2, 'Product RECZE', 1, 1, 19.00, 17, '0');
INSERT INTO Product(productid, productname, supplierid, categoryid, unitprice, unitsinstock, discontinued)
  VALUES(3, 'Product IMEHJ', 1, 2, 10.00, 13, '0');
INSERT INTO Product(productid, productname, supplierid, categoryid, unitprice, unitsinstock, discontinued)
  VALUES(4, 'Product KSBRM', 2, 2, 22.00, 53, '0');
INSERT INTO Product(productid, productname, supplierid, categoryid, unitprice, unitsinstock, discontinued)
  VALUES(5, 'Product EPEIM', 2, 2, 21.35, 0, '1');

INSERT INTO Customer(custid, companyname, contactname, contacttitle, address, city, region, postalcode, country, phone, fax)
  VALUES(1, 'Customer NRZBB', 'Allen, Michael', 'Sales Representative', 'Obere Str. 0123', 'Berlin', NULL, '10092', 'Germany', '030-3456789', '030-0123456');

INSERT INTO Shipper(shipperid, companyname, phone)
  VALUES(1, 'Shipper GVSUA', '(503) 555-0137');

-- Reset sequences
SELECT setval('employee_empid_seq', (SELECT max(empid) FROM employee));
SELECT setval('supplier_supplierid_seq', (SELECT max(supplierid) FROM supplier));
SELECT setval('category_categoryid_seq', (SELECT max(categoryid) FROM category));
SELECT setval('product_productid_seq', (SELECT max(productid) FROM product));
SELECT setval('customer_custid_seq', (SELECT max(custid) FROM customer));
SELECT setval('shipper_shipperid_seq', (SELECT max(shipperid) FROM shipper));
`;

async function run() {
    const client = new Client({
        connectionString: process.env.DATABASE_URL
    });
    try {
        await client.connect();
        console.log("Connected to database");
        await client.query(sql);
        console.log("Database initialized successfully with sample data");
    } catch (err) {
        console.error("Error initializing database:", err);
    } finally {
        await client.end();
    }
}

run();
