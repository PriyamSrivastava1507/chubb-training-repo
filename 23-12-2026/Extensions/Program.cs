using Extensions;

string s1 = "What a lovely day";
Console.WriteLine($"Word Count: {s1.WordCount()}");

int number = 10;

Console.WriteLine("Even: " + number.IsEven());

Console.WriteLine("Square: " + number.Square());

Console.WriteLine("Positive: " + number.IsPositive());

//Pattern Matching
object[] values = [100, 200, "Priyam", 26.5, true];

foreach (var v in values)
{
    switch (v)
    {
        case int nums:
            Console.WriteLine($"Integer: {nums}");
            break;

        case string name:
            Console.WriteLine($"String: {name}");
            break;

        case double amount:
            Console.WriteLine($"Double: {amount}");
            break;

        case bool status:
            Console.WriteLine($"Boolean: {status}");
            break;

        default:
            Console.WriteLine("Unknown Type");
            break;
    }
}