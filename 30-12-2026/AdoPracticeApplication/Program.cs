using Microsoft.Data.SqlClient;
using System;
using System.Data;

class Program
{
    public static void Main(string[] args)
    {
        string connectionString = @"Data Source=.\SQLEXPRESS;
                            Initial Catalog=LibraryPracticeDB;
                            Integrated Security=True;
                            TrustServerCertificate=True;";

        using SqlConnection connection = new SqlConnection(connectionString);
        connection.Open();

        //1

        //string query = "Select Id, Title, Category, AvailableCopies From Books";

        //using SqlCommand command = new(query, connection);

        //using SqlDataReader reader = command.ExecuteReader();

        //while (reader.Read()) 
        //{
        //    int id = reader.GetInt32(0);
        //    string title = reader.GetString(1);
        //    string category = reader.GetString(2);
        //    int availableCopies = reader.GetInt32(3);

        //    Console.WriteLine($"{id}-{title}-{category}-{availableCopies}");
        //}


        //2

        //Console.WriteLine("Enter a Category: ");
        //var category = Console.ReadLine();

        //string query = "Select * From Books Where Category = @Category";

        //using SqlCommand command = new(query, connection);

        //command.Parameters.Add("@Category", SqlDbType.NVarChar, 50).Value = category;

        //using SqlDataReader reader = command.ExecuteReader();

        //if (!reader.HasRows)
        //{
        //    Console.WriteLine("No products found");
        //}

        //while (reader.Read())
        //{
        //    Console.WriteLine(
        //        $"{reader["Title"]} - {reader["Category"]}"
        //    );
        //}


        //3

        //string insertQuery = @"INSERT INTO Books
        //                     (Title, Category, AvailableCopies)
        //                     VALUES (@Title, @Category, @AvailableCopies)";

        //using SqlCommand command = new(insertQuery, connection);

        //command.Parameters.Add("@Title", SqlDbType.NVarChar, 100).Value = "Data Structures";
        //command.Parameters.Add("@Category", SqlDbType.NVarChar, 50).Value = "Technology";
        //command.Parameters.Add("@AvailableCopies", SqlDbType.Int).Value = 5;

        //command.ExecuteNonQuery();

        //Console.WriteLine("Data inserted successfully");



        //4

        //string updateQuery = @"UPDATE Books
        //                   SET AvailableCopies = 7
        //                   WHERE Title = @Title";

        //using SqlCommand command = new(updateQuery, connection);

        //command.Parameters.Add("@Title", SqlDbType.NVarChar, 100).Value = "Data Structures";

        //command.ExecuteNonQuery();

        //Console.WriteLine("Data updated successfully");

        //string deleteQuery = @"Delete From Books
        //                      Where Title = @Title";

        //using SqlCommand command = new(deleteQuery, connection);

        //command.Parameters.Add("@Title", SqlDbType.NVarChar, 100).Value = "Data Structures";

        //command.ExecuteNonQuery();

        //Console.WriteLine("Data deleted successfully");



        //5

        //string query = "Select Count(*) From Books";

        //using SqlCommand command = new(query, connection);

        //int result = Convert.ToInt32(command.ExecuteScalar());

        //Console.WriteLine($"Count: {result}");


        //6

        using SqlTransaction transaction = connection.BeginTransaction();

        try
        {
            string updateQuery = @"UPDATE Books
                               SET AvailableCopies = AvailableCopies - 1
                               WHERE Title = @Title";

            using SqlCommand command = new(updateQuery, connection, transaction);

            command.Parameters.Add("@Title", SqlDbType.NVarChar, 100).Value = "The Secret Garden";

            int rows = command.ExecuteNonQuery();

            if (rows == 0)
            {
                throw new Exception("Product not found or insufficient stock");
            }

            Console.WriteLine("Data updated successfully");

            string insertQuery = @"INSERT INTO BookLoans
                                 (LoanCode, BookId, Borrower)
                                 VALUES (@LoanCode, @BookId, @Borrower)";

            using SqlCommand insertcommand = new(insertQuery, connection, transaction);

            insertcommand.Parameters.Add("@LoanCode", SqlDbType.NVarChar, 20).Value = "L003";
            insertcommand.Parameters.Add("@Borrower", SqlDbType.NVarChar, 50).Value = "Ramesh";
            insertcommand.Parameters.Add("@BookId", SqlDbType.Int).Value = 1;

            command.ExecuteNonQuery();

            Console.WriteLine("Data inserted successfully");

            transaction.Commit();

            Console.WriteLine("Transaction committed successfully");
        }

        catch (Exception ex)
        {
            transaction.Rollback();

            Console.WriteLine("Error: " + ex.Message);
            Console.WriteLine("Transaction rolled back");
        }


        connection.Close();
    }
}