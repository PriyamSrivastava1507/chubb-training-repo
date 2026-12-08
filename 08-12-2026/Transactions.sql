CREATE DATABASE BankingDB;
GO

USE BankingDB;
GO

-- Create Table
CREATE TABLE Accounts (
    AccountID INT PRIMARY KEY,
    AccountHolder VARCHAR(100) NOT NULL,
    Balance DECIMAL(12,2) NOT NULL
);
GO

-- Insert Records
INSERT INTO Accounts (AccountID, AccountHolder, Balance)
VALUES
(101, 'Rahul', 50000),
(102, 'Priya', 30000),
(103, 'Arjun', 75000);
GO

-- Begin Transaction
BEGIN TRANSACTION;

UPDATE Accounts
SET Balance = Balance - 10000
WHERE AccountID = 101;

UPDATE Accounts
SET Balance = Balance + 10000
WHERE AccountID = 102;

COMMIT TRANSACTION;

-- Display Accounts
SELECT * FROM Accounts;