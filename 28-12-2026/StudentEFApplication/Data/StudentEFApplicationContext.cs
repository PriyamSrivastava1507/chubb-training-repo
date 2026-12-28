using Microsoft.EntityFrameworkCore;

public class StudentEFApplicationContext(DbContextOptions<StudentEFApplicationContext> options) : DbContext(options)
{
    public DbSet<StudentEFApplication.Models.Student> Student { get; set; } = default!;
}
