using Dapper;
using Microsoft.Data.SqlClient;

class Program
{
    static async Task Main(string[] args)
    {
        string connectionString = @"Data Source=.\SQLEXPRESS;
                                    Initial Catalog=LibraryPracticeDB;
                                    Integrated Security=True;
                                    TrustServerCertificate=True;";

        using SqlConnection connection = new(connectionString);

        await connection.OpenAsync();

        string selectQuery = "SELECT * FROM Books";

        IEnumerable<Book> books = connection.Query<Book>(selectQuery);

        foreach (Book book in books)
        {
            Console.WriteLine(
                $"{book.Id} - {book.Title} - {book.Category} - {book.AvailableCopies}"
            );
        }

        Console.WriteLine("Enter Book ID: ");
        int id = Convert.ToInt32(Console.ReadLine());

        string readQuery = "SELECT * FROM Books WHERE Id = @Id";

        Book? foundBook = connection.QueryFirstOrDefault<Book>(
            readQuery,
            new { Id = id }
        );

        if (foundBook == null)
        {
            Console.WriteLine("Book not found");
        }
        else
        {
            Console.WriteLine(
                $"{foundBook.Id} - {foundBook.Title} - {foundBook.Category} - {foundBook.AvailableCopies}"
            );
        }

        string insertQuery = @"
            INSERT INTO Books
            (Title, Category, AvailableCopies)
            VALUES
            (@Title, @Category, @AvailableCopies)";

        int insertedRows = connection.Execute(
            insertQuery,
            new
            {
                Title = "Computer Networks",
                Category = "Technology",
                AvailableCopies = 4
            }
        );

        Console.WriteLine($"Inserted rows: {insertedRows}");

        string getIdQuery = @"
            SELECT Id FROM Books
            WHERE Title = @Title";

        int computerBookId = connection.QuerySingle<int>(
            getIdQuery,
            new { Title = "Computer Networks" }
        );

        string updateQuery = @"
            UPDATE Books
            SET AvailableCopies = @AvailableCopies
            WHERE Id = @Id";

        int updatedRows = connection.Execute(
            updateQuery,
            new
            {
                Id = computerBookId,
                AvailableCopies = 9
            }
        );

        Console.WriteLine($"Updated rows: {updatedRows}");

        string deleteQuery = "DELETE FROM Books WHERE Id = @Id";

        int deletedRows = connection.Execute(
            deleteQuery,
            new { Id = computerBookId }
        );

        Console.WriteLine($"Deleted rows: {deletedRows}");

        string asyncSelectQuery = "SELECT * FROM Books";

        IEnumerable<Book> asyncBooks =
            await connection.QueryAsync<Book>(asyncSelectQuery);

        foreach (Book book in asyncBooks)
        {
            Console.WriteLine(
                $"{book.Id} - {book.Title} - {book.Category} - {book.AvailableCopies}"
            );
        }

        string asyncInsertQuery = @"
            INSERT INTO Books
            (Title, Category, AvailableCopies)
            VALUES
            (@Title, @Category, @AvailableCopies)";

        int asyncInsertedRows = await connection.ExecuteAsync(
            asyncInsertQuery,
            new
            {
                Title = "Nature Guide",
                Category = "Science",
                AvailableCopies = 3
            }
        );

        Console.WriteLine($"Nature Guide inserted: {asyncInsertedRows}");

        Console.WriteLine("All operations completed.");
    }
}

public class Book
{
    public int Id { get; set; }
    public string Title { get; set; } = "";
    public string Category { get; set; } = "";
    public int AvailableCopies { get; set; }
}