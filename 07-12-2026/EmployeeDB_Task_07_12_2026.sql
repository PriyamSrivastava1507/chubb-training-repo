-- Retrieve all employees from the finance department
Select * from Employee
Where Department = 'Finance';

-- Retrieve all employees earning more than 50000
Select * from Employee
Where Salary > 50000;

-- Retrieve IT employees working in Bangalore
Select * from Employee
Where Department = 'IT' And City = 'Bangalore';
