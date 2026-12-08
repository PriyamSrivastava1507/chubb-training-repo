Create Database CompanyDB;
Go

Use CompanyDB;
Go


Create Table Departments(
	DepartmentID Int Primary Key Identity(1,1),
	DepartmentName Varchar(100) Not Null Unique,
	Manager Varchar(100)
);

Create Table Employees(
	EmployeeID Int Primary Key Identity(1,1),
	EmployeeName Varchar(100) Not Null,
	Salary Decimal(10,2),
	DepartmentID Int Not Null,
	Foreign Key (DepartmentID) references Departments(DepartmentID)
);

CREATE TABLE Skills (
    SkillID INT PRIMARY KEY IDENTITY(1,1),
    SkillName VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE EmployeeSkills (
    EmployeeID INT,
    SkillID INT,

    PRIMARY KEY (EmployeeID, SkillID),

    FOREIGN KEY (EmployeeID)
        REFERENCES Employees(EmployeeID),

    FOREIGN KEY (SkillID)
        REFERENCES Skills(SkillID)
);

INSERT INTO Departments (DepartmentName, Manager)
VALUES
('IT', 'Suresh'),
('HR', 'Ramesh'),
('Finance', 'Rajesh'),
('Sales', 'Mahesh');

INSERT INTO Employees
(EmployeeName, Salary, DepartmentID)
VALUES
('Rahul', 65000, 1),
('Priya', 45000, 2),
('Arjun', 85000, 1),
('Sneha', 55000, 3),
('Neha', 75000, 1),
('Vikram', 40000, 4),
('Amit', 60000, 3),
('Sara', 48000, 2);

INSERT INTO Skills (SkillName)
VALUES
('C#'),
('SQL'),
('Java'),
('Python'),
('Excel'),
('Accounting'),
('Recruitment');

INSERT INTO EmployeeSkills
(EmployeeID, SkillID)
VALUES
(1, 1),
(1, 2),
(2, 5),
(2, 7),
(3, 3),
(3, 2),
(4, 5),
(4, 6),
(5, 4),
(5, 2);

Select * from Employees;
Select * from Departments;
Select * from Skills;
Select * from EmployeeSkills;

WITH HighSalaryEmployees AS (
    SELECT EmployeeID, EmployeeName, Salary
    FROM Employees
    WHERE Salary > 60000
)
SELECT *
FROM HighSalaryEmployees;
Go

Create Procedure GetAllEmployees 
as
Begin
    Select * from Employees
End;
Go

Exec GetAllEmployees;
Go

Create Procedure GetEmployeesByDepartment
    @DepartmentId INT
as
Begin
    Select * from Employees
    Where DepartmentID = @DepartmentId;
End;
Go

Exec GetEmployeesByDepartment 1;
Exec GetEmployeesByDepartment 2;
Go

Create Procedure GetHighSalaryEmployees
    @MinSalary Decimal(10, 2) = 50000
as
Begin
    Select * from Employees
    Where Salary > @MinSalary;
End;
Go

Exec GetHighSalaryEmployees;
Exec GetHighSalaryEmployees 75000;
Go

CREATE PROCEDURE FindEmployee
    @EmployeeID INT
AS
BEGIN
    IF EXISTS (
        SELECT 1
        FROM Employees
        WHERE EmployeeID = @EmployeeID
    )
    BEGIN
        SELECT *
        FROM Employees
        WHERE EmployeeID = @EmployeeID;
    END
    ELSE
    BEGIN
        PRINT 'Employee not found';
    END
END;
GO

EXEC FindEmployee 1;
EXEC FindEmployee 999;
    