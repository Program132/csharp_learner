window.CSHARP_CONTENT = window.CSHARP_CONTENT || {};

window.CSHARP_CONTENT.en = {
  ui: {
    siteTitle: "Learn C#",
    searchPlaceholder: "Filter lessons...",
    noResults: "No lessons found.",
    copy: "Copy",
    copied: "Copied",
    previous: "Previous",
    next: "Next",
    menuLabel: "Lesson menu",
    themeLabel: "Toggle theme"
  },
  categories: [
    { id: "basics", label: "1. Fundamentals" },
    { id: "flow", label: "2. Control Flow, Methods & Data" },
    { id: "oop", label: "3. Object-Oriented Programming" },
    { id: "modern", label: "4. Modern C# & .NET" }
  ],
  lessons: [
    {
      id: "intro",
      category: "basics",
      title: "Introduction to C# & .NET",
      summary: "Your first program, minimal entry point, and essential CLI commands.",
      sections: [
        {
          heading: "The Essentials",
          paragraphs: [
            "C# is a compiled, strongly typed, cross-platform language running on .NET. It powers web APIs (ASP.NET Core), desktop/mobile apps, and games (Unity, Godot).",
            "Since .NET 6+, top-level statements let you write an entry point without manually declaring a Program class or Main method."
          ],
          code: {
            file: "Program.cs",
            content: `Console.WriteLine("Hello, C#!");

string name = "Alice";
Console.WriteLine($"Welcome, {name}.");`
          }
        },
        {
          heading: "Create and Run a Project",
          paragraphs: [
            "The .NET SDK includes the dotnet command-line tool to scaffold, build, and run projects."
          ],
          code: {
            file: "Terminal",
            content: `dotnet new console -n MyApp
cd MyApp
dotnet run`
          }
        }
      ]
    },
    {
      id: "variables-types",
      category: "basics",
      title: "Variables, Types & Operators",
      summary: "Built-in types, type inference with var, constants, and conversions.",
      sections: [
        {
          heading: "Core Types",
          paragraphs: [
            "Every variable has a fixed type verified at compile time. The var keyword infers the type from the initializer while keeping full static typing."
          ],
          code: {
            file: "Types.cs",
            content: `int count = 42;
long bigNumber = 9_000_000_000L;
double ratio = 3.14159;
decimal price = 19.99m;      // Exact decimal precision (money)
bool isActive = true;
char letter = 'C';
string city = "Grenoble";

var total = 0;               // Inferred as int
const double TaxRate = 0.20; // Compile-time constant`
          }
        },
        {
          heading: "Type Conversions",
          paragraphs: [
            "Lossless conversions are implicit (int to double). Narrowing conversions require an explicit cast, and string parsing should use TryParse."
          ],
          code: {
            file: "Conversions.cs",
            content: `double d = 9.8;
int truncated = (int)d; // 9

string input = "123";
if (int.TryParse(input, out int number))
{
    Console.WriteLine(number * 2); // 246
}`
          }
        }
      ]
    },
    {
      id: "strings",
      category: "basics",
      title: "Strings & Formatting",
      summary: "Interpolation, raw string literals, immutability, and StringBuilder.",
      sections: [
        {
          heading: "Interpolation and Raw Literals",
          paragraphs: [
            "C# strings are immutable: each concatenation allocates a new string. Interpolation ($\"...\") and raw string literals (\"\"\"...\"\"\") keep formatting clean."
          ],
          code: {
            file: "Strings.cs",
            content: `string item = "Keyboard";
decimal price = 79.5m;

// Interpolation with format specifier (2 decimals)
Console.WriteLine($"{item}: \${price:F2}");

// Multiline raw string literal (C# 11+)
string json = """
{
  "language": "C#",
  "version": 12
}
""";`
          }
        },
        {
          heading: "Common Methods & StringBuilder",
          paragraphs: [
            "When building a string inside a loop, use StringBuilder to avoid repeated memory allocations."
          ],
          code: {
            file: "Manipulation.cs",
            content: `using System.Text;

string text = "  Learn C#  ".Trim().ToUpper();
bool hasSharp = text.Contains("C#");
string[] words = text.Split(' ');

var sb = new StringBuilder();
for (int i = 1; i <= 5; i++)
{
    sb.Append(i).Append('-');
}
Console.WriteLine(sb.ToString()); // 1-2-3-4-5-`
          }
        }
      ]
    },
    {
      id: "nullability",
      category: "basics",
      title: "Nullability (?, ?? and ?.)",
      summary: "Prevent NullReferenceException with explicit nullable types.",
      sections: [
        {
          heading: "Explicit Null Handling",
          paragraphs: [
            "In modern .NET projects, non-nullable types should never hold null. Adding ? explicitly signals that a value may be absent."
          ],
          code: {
            file: "Nullability.cs",
            content: `string required = "C#";
string? optional = null;
int? score = null;

// Null-coalescing operator (??)
string display = optional ?? "Guest";

// Null-coalescing assignment (??=)
optional ??= "Default value";

// Null-conditional member access (?.)
int length = optional?.Length ?? 0;`
          }
        },
        {
          heading: "Pattern Null Checks",
          paragraphs: [
            "Prefer is null and is not null over == null for reliable reference checks that cannot be altered by overloaded operators."
          ],
          code: {
            file: "NullCheck.cs",
            content: `void Print(string? message)
{
    if (message is not null)
    {
        Console.WriteLine(message.ToUpper());
    }
}`
          }
        }
      ]
    },
    {
      id: "conditionals",
      category: "flow",
      title: "Conditionals & Pattern Matching",
      summary: "if/else, ternary operator, and modern switch expressions.",
      sections: [
        {
          heading: "if / else and Ternary",
          paragraphs: [
            "Conditions strictly require a bool expression (unlike C or JavaScript, integers are never implicitly truthy or falsy)."
          ],
          code: {
            file: "Conditionals.cs",
            content: `int age = 20;

if (age < 18)
{
    Console.WriteLine("Minor");
}
else if (age < 65)
{
    Console.WriteLine("Adult");
}
else
{
    Console.WriteLine("Senior");
}

string status = age >= 18 ? "Adult" : "Minor";`
          }
        },
        {
          heading: "Switch Expressions & Patterns",
          paragraphs: [
            "Switch expressions return a value directly and support relational (<, >=), logical (and, or, not), and discard (_) patterns."
          ],
          code: {
            file: "SwitchExpr.cs",
            content: `int score = 85;

string grade = score switch
{
    < 0 or > 100 => "Invalid",
    >= 90 => "A",
    >= 80 => "B",
    >= 70 => "C",
    >= 60 => "D",
    _ => "F"
};`
          }
        }
      ]
    },
    {
      id: "loops",
      category: "flow",
      title: "Loops (for, foreach, while)",
      summary: "Repeat work and iterate cleanly over sequences.",
      sections: [
        {
          heading: "for and foreach",
          paragraphs: [
            "Use foreach whenever you iterate over every item in a sequence without needing an index, and for when you control the index or step."
          ],
          code: {
            file: "Loops.cs",
            content: `for (int i = 0; i < 5; i++)
{
    Console.WriteLine($"Step {i}");
}

string[] cities = ["Grenoble", "Lyon", "Annecy"];
foreach (string city in cities)
{
    Console.WriteLine(city);
}`
          }
        },
        {
          heading: "while, break, and continue",
          paragraphs: [
            "break exits the loop immediately; continue skips the rest of the current iteration."
          ],
          code: {
            file: "While.cs",
            content: `int tries = 0;
while (tries < 10)
{
    tries++;
    if (tries % 2 == 0) continue; // Skip even numbers
    if (tries == 7) break;        // Stop the loop
    Console.WriteLine(tries);     // 1, 3, 5
}`
          }
        }
      ]
    },
    {
      id: "methods",
      category: "flow",
      title: "Methods, Parameters & Tuples",
      summary: "Signatures, default arguments, out/ref/params, and multiple return values.",
      sections: [
        {
          heading: "Declaring and Overloading Methods",
          paragraphs: [
            "C# methods use PascalCase. They support default parameter values, named arguments, expression bodies (=>), and params arrays."
          ],
          code: {
            file: "Methods.cs",
            content: `double WithTax(double amount, double tax = 0.20)
{
    return amount * (1 + tax);
}

// Expression-bodied method
int Square(int x) => x * x;

// Variable number of arguments
int Sum(params int[] values)
{
    int total = 0;
    foreach (int v in values) total += v;
    return total;
}

Console.WriteLine(WithTax(amount: 50, tax: 0.10));
Console.WriteLine(Sum(1, 2, 3, 4)); // 10`
          }
        },
        {
          heading: "Tuples and ref / out",
          paragraphs: [
            "Named tuples return multiple values cleanly without defining a dedicated wrapper class."
          ],
          code: {
            file: "Tuples.cs",
            content: `(int Min, int Max) Bounds(int[] nums)
{
    return (nums.Min(), nums.Max());
}

var (min, max) = Bounds([4, 9, 2, 7]);
Console.WriteLine($"Min={min}, Max={max}");

void Increment(ref int value) => value++;`
          }
        }
      ]
    },
    {
      id: "collections",
      category: "flow",
      title: "Arrays, List<T> & Dictionary<K, V>",
      summary: "Store, index, and look up in-memory collections efficiently.",
      sections: [
        {
          heading: "Arrays and List<T>",
          paragraphs: [
            "Arrays have a fixed length, whereas List<T> grows dynamically. C# 12 provides unified collection expressions using [ ... ]."
          ],
          code: {
            file: "Lists.cs",
            content: `int[] fixedArr = [10, 20, 30];
Console.WriteLine(fixedArr[^1]); // Last element: 30

List<string> languages = ["C#", "Python"];
languages.Add("Rust");
languages.Remove("Python");
Console.WriteLine(languages.Count); // 2`
          }
        },
        {
          heading: "Dictionary<TKey, TValue> and HashSet<T>",
          paragraphs: [
            "Dictionary maps unique keys to values with O(1) average lookup. HashSet stores unique items with fast membership checks."
          ],
          code: {
            file: "Dictionaries.cs",
            content: `Dictionary<string, int> scores = new()
{
    ["Alice"] = 95,
    ["Bob"] = 82
};

if (scores.TryGetValue("Alice", out int score))
{
    Console.WriteLine($"Score: {score}");
}

HashSet<string> tags = ["dotnet", "csharp", "dotnet"];
Console.WriteLine(tags.Count); // 2 (deduplicated)`
          }
        }
      ]
    },
    {
      id: "classes",
      category: "oop",
      title: "Classes, Constructors & Properties",
      summary: "Encapsulation, auto-properties, init, and primary constructors.",
      sections: [
        {
          heading: "Designing a Clean Class",
          paragraphs: [
            "Properties expose controlled access to state without leaking raw fields. Using private set enforces invariants inside the class."
          ],
          code: {
            file: "BankAccount.cs",
            content: `public class BankAccount(string owner, decimal initialBalance)
{
    public string Owner { get; } = owner;
    public decimal Balance { get; private set; } = initialBalance;

    public void Deposit(decimal amount)
    {
        if (amount <= 0)
            throw new ArgumentOutOfRangeException(nameof(amount));
        Balance += amount;
    }
}

var account = new BankAccount("Leo", 100m);
account.Deposit(50m);`
          }
        },
        {
          heading: "required and init Properties",
          paragraphs: [
            "Combine required and init to create objects that must be initialized at creation time and remain immutable afterward."
          ],
          code: {
            file: "User.cs",
            content: `public class User
{
    public required string Email { get; init; }
    public string Role { get; init; } = "Member";
}

var user = new User { Email = "alice@example.com" };`
          }
        }
      ]
    },
    {
      id: "inheritance",
      category: "oop",
      title: "Inheritance, Polymorphism & Abstract",
      summary: "virtual, override, abstract base classes, and sealed types.",
      sections: [
        {
          heading: "Overriding Behavior",
          paragraphs: [
            "In C#, a method can only be overridden if the base class marks it virtual or abstract. Derived classes explicitly opt in using override."
          ],
          code: {
            file: "Animals.cs",
            content: `public abstract class Animal(string name)
{
    public string Name { get; } = name;
    public abstract string Speak();
}

public class Dog(string name) : Animal(name)
{
    public override string Speak() => $"{Name} barks.";
}

public sealed class Cat(string name) : Animal(name)
{
    public override string Speak() => $"{Name} meows.";
}

List<Animal> pets = [new Dog("Rex"), new Cat("Mimi")];
foreach (Animal pet in pets)
{
    Console.WriteLine(pet.Speak());
}`
          }
        },
        {
          heading: "Why Use sealed?",
          paragraphs: [
            "Marking a class sealed prevents further inheritance. It communicates design intent clearly and enables JIT devirtualization optimizations in .NET."
          ]
        }
      ]
    },
    {
      id: "interfaces-records",
      category: "oop",
      title: "Interfaces, Records & Structs",
      summary: "Contracts (I...), value-equality data models, and lightweight value types.",
      sections: [
        {
          heading: "Interfaces",
          paragraphs: [
            "A class can inherit from only one base class, but it can implement multiple interfaces. By convention, interface names start with I."
          ],
          code: {
            file: "Interfaces.cs",
            content: `public interface IShape
{
    double Area();
}

public class Rectangle(double width, double height) : IShape
{
    public double Area() => width * height;
}`
          }
        },
        {
          heading: "Records and Structs",
          paragraphs: [
            "A record automatically generates value-based equality, ToString(), and with-expressions for non-destructive updates. A struct is a lightweight value type."
          ],
          code: {
            file: "Records.cs",
            content: `public record Product(string Name, decimal Price);

var p1 = new Product("Mouse", 25m);
var p2 = p1 with { Price = 30m };

Console.WriteLine(p1 == new Product("Mouse", 25m)); // True
Console.WriteLine(p2); // Product { Name = Mouse, Price = 30 }

public readonly record struct Point(double X, double Y);`
          }
        }
      ]
    },
    {
      id: "exceptions",
      category: "oop",
      title: "Exception Handling",
      summary: "try, catch, finally, and custom exceptions.",
      sections: [
        {
          heading: "Catch Specific Errors",
          paragraphs: [
            "Only catch exception types you can meaningfully handle. The finally block always executes, whether an exception occurred or not."
          ],
          code: {
            file: "Exceptions.cs",
            content: `try
{
    int value = int.Parse("abc");
    Console.WriteLine(value);
}
catch (FormatException ex)
{
    Console.WriteLine($"Invalid format: {ex.Message}");
}
finally
{
    Console.WriteLine("Cleanup complete.");
}`
          }
        },
        {
          heading: "Custom Exceptions & Rethrowing",
          paragraphs: [
            "To rethrow the current exception without resetting its stack trace, use bare throw; instead of throw ex;."
          ],
          code: {
            file: "CustomException.cs",
            content: `public class InsufficientFundsException(decimal shortfall)
    : Exception($"Missing {shortfall:F2} to complete withdrawal.")
{
    public decimal Shortfall { get; } = shortfall;
}`
          }
        }
      ]
    },
    {
      id: "generics",
      category: "modern",
      title: "Generics (<T>) & Constraints",
      summary: "Write reusable, type-safe classes and methods without boxing.",
      sections: [
        {
          heading: "Generic Types and Methods",
          paragraphs: [
            "Generics let you parameterize classes and methods by type <T>, preserving compile-time type safety and high performance."
          ],
          code: {
            file: "Generics.cs",
            content: `public class Box<T>(T value)
{
    public T Value { get; set; } = value;
}

var intBox = new Box<int>(42);
var strBox = new Box<string>("Hello");

// Generic method with a constraint
T Max<T>(T a, T b) where T : IComparable<T>
{
    return a.CompareTo(b) >= 0 ? a : b;
}

Console.WriteLine(Max(10, 25)); // 25`
          }
        },
        {
          heading: "Common Constraints",
          paragraphs: [
            "where T : class (reference type), where T : struct (value type), where T : new() (parameterless constructor), or any interface/base type."
          ]
        }
      ]
    },
    {
      id: "delegates-lambdas",
      category: "modern",
      title: "Delegates, Lambdas & Events",
      summary: "Pass behavior as data using Action, Func, lambdas, and events.",
      sections: [
        {
          heading: "Func, Action, and Lambda Expressions",
          paragraphs: [
            "A delegate is a type-safe function reference. Built-in Action<...> (void return) and Func<..., TResult> cover almost all cases."
          ],
          code: {
            file: "Lambdas.cs",
            content: `Func<int, int, int> add = (a, b) => a + b;
Action<string> log = msg => Console.WriteLine($"[INFO] {msg}");

log($"Result: {add(3, 4)}");

void Repeat(int n, Action<int> step)
{
    for (int i = 0; i < n; i++) step(i);
}

Repeat(3, i => Console.WriteLine($"Step {i}"));`
          }
        },
        {
          heading: "Events",
          paragraphs: [
            "The event modifier lets subscribers attach callbacks (+=) while restricting invocation strictly to the owning class."
          ],
          code: {
            file: "Events.cs",
            content: `public class Sensor
{
    public event Action<double>? TemperatureChanged;

    public void Measure(double value)
    {
        TemperatureChanged?.Invoke(value);
    }
}

var sensor = new Sensor();
sensor.TemperatureChanged += t => Console.WriteLine($"{t} °C");
sensor.Measure(22.5);`
          }
        }
      ]
    },
    {
      id: "linq",
      category: "modern",
      title: "LINQ in Depth",
      summary: "Filter, project, group, and aggregate sequences declaratively.",
      sections: [
        {
          heading: "Core Operators",
          paragraphs: [
            "LINQ (Language Integrated Query) provides a unified way to query collections and databases (EF Core). Queries use deferred execution until enumerated or materialized with ToList()."
          ],
          code: {
            file: "Linq.cs",
            content: `record Student(string Name, string Major, int Grade);

List<Student> students =
[
    new("Camille", "CS", 17),
    new("Lucas", "Math", 9),
    new("Sarah", "CS", 15),
    new("Hugo", "Math", 18)
];

var topCs = students
    .Where(s => s.Major == "CS" && s.Grade >= 10)
    .OrderByDescending(s => s.Grade)
    .Select(s => s.Name)
    .ToList();

double average = students.Average(s => s.Grade);
bool allPassed = students.All(s => s.Grade >= 10);`
          }
        },
        {
          heading: "GroupBy and FirstOrDefault",
          paragraphs: [
            "GroupBy partitions elements by key; FirstOrDefault returns the first matching item or null if none exists."
          ],
          code: {
            file: "GroupBy.cs",
            content: `var byMajor = students.GroupBy(s => s.Major);
foreach (var group in byMajor)
{
    Console.WriteLine($"{group.Key}: avg {group.Average(s => s.Grade):F1}");
}

Student? best = students.OrderByDescending(s => s.Grade).FirstOrDefault();`
          }
        }
      ]
    },
    {
      id: "async-await",
      category: "modern",
      title: "Async Programming (async / await)",
      summary: "Task, Task<T>, concurrency with Task.WhenAll, and CancellationToken.",
      sections: [
        {
          heading: "Non-Blocking I/O",
          paragraphs: [
            "async and await let I/O operations (HTTP, disk, database) run without blocking threads. Avoid .Result or .Wait(), which can cause deadlocks."
          ],
          code: {
            file: "Async.cs",
            content: `using System.Net.Http;

async Task<int> FetchSizeAsync(HttpClient client, string url)
{
    string html = await client.GetStringAsync(url);
    return html.Length;
}

using var http = new HttpClient();
int size = await FetchSizeAsync(http, "https://example.com");
Console.WriteLine($"{size} characters");`
          }
        },
        {
          heading: "Concurrency and Cancellation",
          paragraphs: [
            "Use Task.WhenAll to await multiple independent operations concurrently, and pass CancellationToken so callers can cancel cleanly."
          ],
          code: {
            file: "ParallelAsync.cs",
            content: `async Task<string> LoadAsync(string name, CancellationToken ct)
{
    await Task.Delay(300, ct);
    return $"Loaded: {name}";
}

using var cts = new CancellationTokenSource(TimeSpan.FromSeconds(2));
string[] results = await Task.WhenAll(
    LoadAsync("Profile", cts.Token),
    LoadAsync("Orders", cts.Token)
);`
          }
        }
      ]
    },
    {
      id: "files-json",
      category: "modern",
      title: "Files, JSON & IDisposable",
      summary: "Read/write files, serialize JSON with System.Text.Json, and dispose resources.",
      sections: [
        {
          heading: "Files and using Declarations",
          paragraphs: [
            "The using declaration automatically calls Dispose() at the end of the enclosing scope for unmanaged resources like file handles and streams."
          ],
          code: {
            file: "Files.cs",
            content: `string path = "notes.txt";
await File.WriteAllTextAsync(path, "First line\nSecond line");

string content = await File.ReadAllTextAsync(path);
Console.WriteLine(content);

// Stream is disposed automatically when leaving scope
using var reader = new StreamReader(path);
string? firstLine = await reader.ReadLineAsync();`
          }
        },
        {
          heading: "Built-in JSON Serialization",
          paragraphs: [
            "System.Text.Json is built into .NET and provides fast serialization and deserialization with zero external packages."
          ],
          code: {
            file: "JsonDemo.cs",
            content: `using System.Text.Json;

record AppConfig(string Theme, int Volume);

var options = new JsonSerializerOptions { WriteIndented = true };
string json = JsonSerializer.Serialize(new AppConfig("dark", 80), options);

AppConfig? loaded = JsonSerializer.Deserialize<AppConfig>(json);
Console.WriteLine(loaded?.Theme); // dark`
          }
        }
      ]
    },
    {
      id: "best-practices",
      category: "modern",
      title: ".NET Architecture & Best Practices",
      summary: "File-scoped namespaces, dependency injection, and unit testing.",
      sections: [
        {
          heading: "Namespaces & Dependency Injection",
          paragraphs: [
            "File-scoped namespaces (namespace MyApp.Services;) keep indentation flat. Inject dependencies via constructors so classes stay decoupled and testable."
          ],
          code: {
            file: "Service.cs",
            content: `namespace MyApp.Services;

public interface IClock
{
    DateTime Now { get; }
}

public sealed class GreetingService(IClock clock)
{
    public string Greet(string name) =>
        clock.Now.Hour < 18
            ? $"Hello {name}"
            : $"Good evening {name}";
}`
          }
        },
        {
          heading: "Unit Testing with xUnit",
          paragraphs: [
            "With interfaces and constructor injection, business logic can be verified deterministically using dotnet test."
          ],
          code: {
            file: "GreetingTests.cs",
            content: `public class GreetingTests
{
    [Fact]
    public void Greet_Before18h_ReturnsHello()
    {
        var fakeClock = new FixedClock(new DateTime(2026, 1, 1, 10, 0, 0));
        var service = new GreetingService(fakeClock);

        Assert.Equal("Hello Alice", service.Greet("Alice"));
    }
}`
          }
        }
      ]
    }
  ]
};
