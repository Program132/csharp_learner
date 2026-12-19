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
    { id: "modern", label: "4. Modern C# & .NET" },
    { id: "blazor", label: "5. Blazor Server" },
    { id: "efcore-postgres", label: "6. PostgreSQL & Entity Framework" }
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
string city = "Paris";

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

string[] cities = ["Paris", "London", "Tokyo"];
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
    },
    {
      id: "blazor-intro",
      category: "blazor",
      title: "Introduction to Blazor Server & Razor",
      summary: "SignalR architecture, .razor components, and InteractiveServer rendering.",
      sections: [
        {
          heading: "How Blazor Server Works",
          paragraphs: [
            "Blazor lets you build interactive web UIs in C# instead of JavaScript. With Blazor Server (InteractiveServer in .NET 8+), C# runs on the server and pushes minimal DOM diffs to the browser in real time over a SignalR WebSocket connection.",
            "Every user interaction sends a small binary message to the server, which recalculates only the changed HTML fragment."
          ],
          code: {
            file: "Terminal",
            content: `dotnet new blazor -n MyBlazorApp --interactivity Server
cd MyBlazorApp
dotnet watch`
          }
        },
        {
          heading: "Your First Razor Component (.razor)",
          paragraphs: [
            "A .razor file combines HTML markup, Razor directives (@page, @rendermode), and a @code block holding the component's C# state and methods."
          ],
          code: {
            file: "Counter.razor",
            content: `@page "/counter"
@rendermode InteractiveServer

<h1>Count: @count</h1>
<button @onclick="Increment">+1</button>

@code {
    private int count = 0;

    private void Increment()
    {
        count++;
    }
}`
          }
        }
      ]
    },
    {
      id: "blazor-binding-events",
      category: "blazor",
      title: "Data Binding, Events & Parameters",
      summary: "Two-way @bind, [Parameter], and parent-child EventCallback communication.",
      sections: [
        {
          heading: "Two-Way Data Binding (@bind)",
          paragraphs: [
            "The @bind directive keeps an HTML input synchronized with a C# field. Add @bind:event=\"oninput\" to update on every keystroke instead of waiting for blur."
          ],
          code: {
            file: "Search.razor",
            content: `@rendermode InteractiveServer

<input @bind="query" @bind:event="oninput" placeholder="Search..." />
<p>You typed: @query</p>

@code {
    private string query = "";
}`
          }
        },
        {
          heading: "Parameters and EventCallback<T>",
          paragraphs: [
            "Parent components pass data down via [Parameter], while child components notify parents via EventCallback<T>. Use RenderFragment to accept nested HTML content."
          ],
          code: {
            file: "ProductCard.razor",
            content: `<div class="card">
    <h3>@Name</h3>
    <button @onclick="() => OnDelete.InvokeAsync(Id)">Delete</button>
</div>

@code {
    [Parameter, EditorRequired] public int Id { get; set; }
    [Parameter, EditorRequired] public string Name { get; set; } = "";
    [Parameter] public EventCallback<int> OnDelete { get; set; }
}`
          }
        }
      ]
    },
    {
      id: "blazor-lifecycle-routing",
      category: "blazor",
      title: "Lifecycle, Routing & Layouts",
      summary: "Typed routes, OnInitializedAsync, NavigationManager, and shared layouts.",
      sections: [
        {
          heading: "Routing and Async Lifecycle",
          paragraphs: [
            "Route parameters are strongly typed right inside @page (e.g. {Id:int}). Use OnInitializedAsync for initial data loading and OnParametersSetAsync when route parameters update."
          ],
          code: {
            file: "CourseDetail.razor",
            content: `@page "/courses/{Id:int}"
@rendermode InteractiveServer
@inject NavigationManager Nav

@if (title is null)
{
    <p>Loading...</p>
}
else
{
    <h1>@title</h1>
    <button @onclick='() => Nav.NavigateTo("/courses")'>Back</button>
}

@code {
    [Parameter] public int Id { get; set; }
    private string? title;

    protected override async Task OnParametersSetAsync()
    {
        await Task.Delay(100);
        title = $"Course #{Id}";
    }
}`
          }
        },
        {
          heading: "Layouts and NavLink",
          paragraphs: [
            "A layout inherits from LayoutComponentBase and renders the active page at @Body. NavLink automatically toggles the active CSS class when the current URL matches."
          ],
          code: {
            file: "MainLayout.razor",
            content: `@inherits LayoutComponentBase

<nav>
    <NavLink href="/" Match="NavLinkMatch.All">Home</NavLink>
    <NavLink href="/counter">Counter</NavLink>
</nav>

<main>
    @Body
</main>`
          }
        }
      ]
    },
    {
      id: "blazor-forms-validation",
      category: "blazor",
      title: "Forms & Validation (EditForm)",
      summary: "EditForm, DataAnnotationsValidator, InputText, and validated submissions.",
      sections: [
        {
          heading: "Model with Data Annotations",
          paragraphs: [
            "Attributes from System.ComponentModel.DataAnnotations define validation rules directly on your C# model so both the Blazor UI and server logic share the same rules."
          ],
          code: {
            file: "StudentForm.cs",
            content: `using System.ComponentModel.DataAnnotations;

public class StudentForm
{
    [Required(ErrorMessage = "Name is required.")]
    [StringLength(60, MinimumLength = 2)]
    public string Name { get; set; } = "";

    [Required, EmailAddress(ErrorMessage = "Invalid email address.")]
    public string Email { get; set; } = "";
}`
          }
        },
        {
          heading: "EditForm Component",
          paragraphs: [
            "OnValidSubmit only runs when every validation rule passes. ValidationMessage displays field-specific errors."
          ],
          code: {
            file: "Register.razor",
            content: `@page "/register"
@rendermode InteractiveServer

<EditForm Model="form" OnValidSubmit="SaveAsync">
    <DataAnnotationsValidator />

    <label>Name</label>
    <InputText @bind-Value="form.Name" />
    <ValidationMessage For="() => form.Name" />

    <label>Email</label>
    <InputText @bind-Value="form.Email" />
    <ValidationMessage For="() => form.Email" />

    <button type="submit">Submit</button>
</EditForm>

@code {
    private StudentForm form = new();

    private async Task SaveAsync()
    {
        await Task.CompletedTask;
    }
}`
          }
        }
      ]
    },
    {
      id: "blazor-di-state",
      category: "blazor",
      title: "Dependency Injection & State (SignalR)",
      summary: "Scoped vs Singleton lifetimes in Blazor Server and reactive state containers.",
      sections: [
        {
          heading: "Service Lifetimes in Blazor Server",
          paragraphs: [
            "Key Blazor Server detail: a Scoped service lives for the entire duration of the user's SignalR circuit (browser tab), not a single HTTP request. A Singleton service is shared across every connected user."
          ],
          code: {
            file: "Program.cs",
            content: `var builder = WebApplication.CreateBuilder(args);

builder.Services.AddRazorComponents()
    .AddInteractiveServerComponents();

// One cart per user tab / SignalR circuit
builder.Services.AddScoped<CartState>();

// Shared global cache across all users
builder.Services.AddSingleton<CatalogCache>();`
          }
        },
        {
          heading: "Sharing Reactive State Across Components",
          paragraphs: [
            "A Scoped service exposing an OnChange event lets multiple components (such as a header badge and a product page) re-render together via StateHasChanged() while unsubscribing in Dispose()."
          ],
          code: {
            file: "CartState.cs",
            content: `public sealed class CartState
{
    public int ItemCount { get; private set; }
    public event Action? OnChange;

    public void AddItem()
    {
        ItemCount++;
        OnChange?.Invoke();
    }
}`
          }
        }
      ]
    },
    {
      id: "ef-postgres-setup",
      category: "efcore-postgres",
      title: "Setting Up EF Core with PostgreSQL (Npgsql)",
      summary: "NuGet packages, DbContext, connection string, and Program.cs setup.",
      sections: [
        {
          heading: "Install the PostgreSQL Provider",
          paragraphs: [
            "Entity Framework Core (EF Core) is .NET's official ORM. To talk to PostgreSQL, install the Npgsql.EntityFrameworkCore.PostgreSQL provider."
          ],
          code: {
            file: "Terminal",
            content: `dotnet add package Npgsql.EntityFrameworkCore.PostgreSQL
dotnet add package Microsoft.EntityFrameworkCore.Design
dotnet tool install --global dotnet-ef`
          }
        },
        {
          heading: "DbContext Definition",
          paragraphs: [
            "Your DbContext represents a session with PostgreSQL and exposes tables as DbSet<T> properties."
          ],
          code: {
            file: "AppDbContext.cs",
            content: `using Microsoft.EntityFrameworkCore;

public class AppDbContext(DbContextOptions<AppDbContext> options)
    : DbContext(options)
{
    public DbSet<Course> Courses => Set<Course>();
    public DbSet<Student> Students => Set<Student>();
}`
          }
        },
        {
          heading: "PostgreSQL Connection String",
          paragraphs: [
            "In Program.cs, register AddDbContextFactory when using Blazor Server so each component operation gets a fresh, short-lived DbContext."
          ],
          code: {
            file: "Program.cs",
            content: `// appsettings.json:
// "ConnectionStrings": {
//   "Default": "Host=localhost;Port=5432;Database=my_app;Username=postgres;Password=secret"
// }

var connStr = builder.Configuration.GetConnectionString("Default");
builder.Services.AddDbContextFactory<AppDbContext>(opt =>
    opt.UseNpgsql(connStr));`
          }
        }
      ]
    },
    {
      id: "ef-models-migrations",
      category: "efcore-postgres",
      title: "Entities, Relationships & Migrations",
      summary: "One-to-many relations, Fluent API in OnModelCreating, and PostgreSQL migrations.",
      sections: [
        {
          heading: "Modeling Entities and Relationships",
          paragraphs: [
            "EF Core automatically infers primary keys (Id) and foreign keys by convention. Use the Fluent API in OnModelCreating for unique indexes, max lengths, and cascade rules."
          ],
          code: {
            file: "Entities.cs",
            content: `public class Department
{
    public int Id { get; set; }
    public required string Name { get; set; }
    public List<Student> Students { get; set; } = [];
}

public class Student
{
    public int Id { get; set; }
    public required string Name { get; set; }
    public required string Email { get; set; }

    public int DepartmentId { get; set; }
    public Department? Department { get; set; }
}`
          }
        },
        {
          heading: "Fluent API and Migration Commands",
          paragraphs: [
            "Migrations track every PostgreSQL schema change as versioned C# code inside your Git repository."
          ],
          code: {
            file: "Migrations",
            content: `// Inside AppDbContext.cs
protected override void OnModelCreating(ModelBuilder modelBuilder)
{
    modelBuilder.Entity<Student>(entity =>
    {
        entity.HasIndex(s => s.Email).IsUnique();
        entity.Property(s => s.Name).HasMaxLength(100);
    });
}

// In the terminal:
// dotnet ef migrations add InitialCreate
// dotnet ef database update`
          }
        }
      ]
    },
    {
      id: "ef-crud-linq",
      category: "efcore-postgres",
      title: "LINQ Queries & CRUD Operations",
      summary: "AsNoTracking, Include joins, SaveChangesAsync, and bulk ExecuteDeleteAsync.",
      sections: [
        {
          heading: "Optimized Reads and Joins",
          paragraphs: [
            "Add AsNoTracking() on read-only queries to skip change-tracking overhead. Use Include() to eagerly load related entities via SQL JOIN."
          ],
          code: {
            file: "Queries.cs",
            content: `// Paginated list with Department join
var page = await db.Students
    .AsNoTracking()
    .Include(s => s.Department)
    .Where(s => s.Department!.Name == "Computer Science")
    .OrderBy(s => s.Name)
    .Skip(0)
    .Take(20)
    .ToListAsync();`
          }
        },
        {
          heading: "Create, Update, and Delete",
          paragraphs: [
            "Since EF Core 7+, ExecuteUpdateAsync and ExecuteDeleteAsync run direct SQL UPDATE/DELETE statements without loading entities into memory first."
          ],
          code: {
            file: "Crud.cs",
            content: `// Create
db.Students.Add(new Student { Name = "Camille", Email = "camille@example.com", DepartmentId = 1 });
await db.SaveChangesAsync();

// Standard Update
var student = await db.Students.FindAsync(1);
if (student is not null)
{
    student.Name = "Camille Martin";
    await db.SaveChangesAsync();
}

// Direct SQL Delete (fast)
await db.Students
    .Where(s => s.Id == 1)
    .ExecuteDeleteAsync();`
          }
        }
      ]
    },
    {
      id: "ef-blazor-integration",
      category: "efcore-postgres",
      title: "Connecting Blazor Server to EF Core & PostgreSQL",
      summary: "Why IDbContextFactory<T> is essential and a full CRUD Razor component.",
      sections: [
        {
          heading: "Avoiding DbContext Concurrency Errors",
          paragraphs: [
            "DbContext is not thread-safe. Because a Scoped service in Blazor Server lives for the entire SignalR circuit, sharing one DbContext across overlapping UI events throws an InvalidOperationException.",
            "The official best practice is to inject IDbContextFactory<AppDbContext> and create a short-lived context (await using var db = ...) per operation."
          ],
          code: {
            file: "StudentsPage.razor",
            content: `@page "/students"
@rendermode InteractiveServer
@inject IDbContextFactory<AppDbContext> DbFactory

<h1>Students</h1>

<input @bind="newName" placeholder="Name" />
<button @onclick="AddAsync">Add</button>

<ul>
    @foreach (var s in students)
    {
        <li>
            @s.Name
            <button @onclick="() => DeleteAsync(s.Id)">×</button>
        </li>
    }
</ul>

@code {
    private List<Student> students = [];
    private string newName = "";

    protected override async Task OnInitializedAsync() => await LoadAsync();

    private async Task LoadAsync()
    {
        await using var db = await DbFactory.CreateDbContextAsync();
        students = await db.Students
            .AsNoTracking()
            .OrderBy(s => s.Name)
            .ToListAsync();
    }

    private async Task AddAsync()
    {
        if (string.IsNullOrWhiteSpace(newName)) return;
        await using var db = await DbFactory.CreateDbContextAsync();
        db.Students.Add(new Student { Name = newName.Trim(), Email = $"{Guid.NewGuid():N}@ex.com", DepartmentId = 1 });
        await db.SaveChangesAsync();
        newName = "";
        await LoadAsync();
    }

    private async Task DeleteAsync(int id)
    {
        await using var db = await DbFactory.CreateDbContextAsync();
        await db.Students.Where(s => s.Id == id).ExecuteDeleteAsync();
        await LoadAsync();
    }
}`
          }
        }
      ]
    },
    {
      id: "postgres-perf-security",
      category: "efcore-postgres",
      title: "PostgreSQL Indexes, Transactions & Security",
      summary: "Atomic transactions, parameterized SQL, User Secrets, and production safety.",
      sections: [
        {
          heading: "Transactions and Safe Raw SQL",
          paragraphs: [
            "EF Core automatically parameterizes LINQ queries to prevent SQL injection. If you need raw PostgreSQL SQL, use FromSql with an interpolated string: EF Core turns variables into real SQL parameters ($1, $2), never string concatenation."
          ],
          code: {
            file: "Transactions.cs",
            content: `await using var db = await DbFactory.CreateDbContextAsync();
await using var tx = await db.Database.BeginTransactionAsync();

try
{
    // Multiple atomic database changes
    await db.SaveChangesAsync();
    await tx.CommitAsync();
}
catch
{
    await tx.RollbackAsync();
    throw;
}

// Safe parameterized raw PostgreSQL query
string query = "Alice";
var results = await db.Students
    .FromSql($"SELECT * FROM \"Students\" WHERE \"Name\" ILIKE {query}")
    .ToListAsync();`
          }
        },
        {
          heading: "Never Commit Database Passwords",
          paragraphs: [
            "In local development, store your PostgreSQL connection string with dotnet user-secrets instead of appsettings.json. In production, provide it via environment variables (ConnectionStrings__Default)."
          ],
          code: {
            file: "Terminal",
            content: `dotnet user-secrets init
dotnet user-secrets set "ConnectionStrings:Default" "Host=localhost;Database=my_app;Username=postgres;Password=my_password"`
          }
        }
      ]
    }
  ]
};
