window.CSHARP_CONTENT = window.CSHARP_CONTENT || {};

window.CSHARP_CONTENT.fr = {
  ui: {
    siteTitle: "Apprendre le C#",
    searchPlaceholder: "Filtrer les leçons...",
    noResults: "Aucune leçon trouvée.",
    copy: "Copier",
    copied: "Copié",
    previous: "Précédent",
    next: "Suivant",
    menuLabel: "Menu des leçons",
    themeLabel: "Changer de thème"
  },
  categories: [
    { id: "basics", label: "1. Fondamentaux" },
    { id: "flow", label: "2. Contrôle, Méthodes & Données" },
    { id: "oop", label: "3. Programmation Orientée Objet" },
    { id: "modern", label: "4. C# Moderne & .NET" },
    { id: "blazor", label: "5. Blazor Server" },
    { id: "efcore-postgres", label: "6. PostgreSQL & Entity Framework" }
  ],
  lessons: [
    {
      id: "intro",
      category: "basics",
      title: "Introduction à C# et .NET",
      summary: "Premier programme, structure minimale et commandes CLI essentielles.",
      sections: [
        {
          heading: "L'essentiel",
          paragraphs: [
            "C# est un langage compilé, fortement typé et multiplateforme exécuté sur .NET. Il sert à développer des API web (ASP.NET Core), des applications desktop/mobiles et des jeux (Unity, Godot).",
            "Depuis .NET 6+, les instructions de niveau supérieur permettent d'écrire un point d'entrée sans déclarer manuellement de classe Program ni de méthode Main."
          ],
          code: {
            file: "Program.cs",
            content: `Console.WriteLine("Bonjour, C# !");

string nom = "Alice";
Console.WriteLine($"Bienvenue, {nom}.");`
          }
        },
        {
          heading: "Créer et exécuter un projet",
          paragraphs: [
            "Le SDK .NET fournit l'outil en ligne de commande dotnet pour créer, compiler et lancer un projet."
          ],
          code: {
            file: "Terminal",
            content: `dotnet new console -n MonApp
cd MonApp
dotnet run`
          }
        }
      ]
    },
    {
      id: "variables-types",
      category: "basics",
      title: "Variables, Types et Opérateurs",
      summary: "Types primitifs, inférence avec var, constantes et conversions.",
      sections: [
        {
          heading: "Types de base",
          paragraphs: [
            "Chaque variable possède un type fixe vérifié à la compilation. Le mot-clé var laisse le compilateur déduire le type sans jamais le rendre dynamique."
          ],
          code: {
            file: "Types.cs",
            content: `int entier = 42;
long grandEntier = 9_000_000_000L;
double flottant = 3.14159;
decimal prix = 19.99m;       // Précision exacte (monnaie)
bool actif = true;
char lettre = 'C';
string texte = "Paris";

var compteur = 0;            // Déduit : int
const double Tva = 0.20;     // Constante de compilation`
          }
        },
        {
          heading: "Conversions de types",
          paragraphs: [
            "Les conversions sans perte sont implicites (int vers double). Les conversions risquées demandent un cast explicite ou TryParse pour convertir une chaîne en sécurité."
          ],
          code: {
            file: "Conversions.cs",
            content: `double d = 9.8;
int tronque = (int)d; // 9

string saisie = "123";
if (int.TryParse(saisie, out int nombre))
{
    Console.WriteLine(nombre * 2); // 246
}`
          }
        }
      ]
    },
    {
      id: "strings",
      category: "basics",
      title: "Chaînes de caractères et Formatage",
      summary: "Interpolation, chaînes brutes, immuabilité et StringBuilder.",
      sections: [
        {
          heading: "Interpolation et littéraux bruts",
          paragraphs: [
            "Les chaînes C# (string) sont immuables : chaque concaténation crée un nouvel objet en mémoire. L'interpolation ($\"...\") et les chaînes brutes (\"\"\"...\"\"\") simplifient le formatage."
          ],
          code: {
            file: "Strings.cs",
            content: `string produit = "Clavier";
decimal prix = 79.5m;

// Interpolation avec spécificateur de format (2 décimales)
Console.WriteLine($"{produit} : {prix:F2} €");

// Chaîne brute multiligne (C# 11+)
string json = """
{
  "langage": "C#",
  "version": 12
}
""";`
          }
        },
        {
          heading: "Méthodes courantes et StringBuilder",
          paragraphs: [
            "Pour construire une chaîne dans une boucle, utilisez StringBuilder afin d'éviter les allocations répétées."
          ],
          code: {
            file: "Manipulation.cs",
            content: `using System.Text;

string phrase = "  Apprendre le C#  ".Trim().ToUpper();
bool contient = phrase.Contains("C#");
string[] mots = phrase.Split(' ');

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
      title: "Nullabilité (?, ?? et ?.)",
      summary: "Prévenir les NullReferenceException grâce aux types nullables.",
      sections: [
        {
          heading: "Déclarer explicitement null",
          paragraphs: [
            "Dans les projets .NET modernes, un type sans ? ne devrait jamais contenir null. Ajouter ? indique explicitement qu'une valeur peut être absente."
          ],
          code: {
            file: "Nullabilite.cs",
            content: `string obligatoire = "C#";
string? optionnel = null;
int? score = null;

// Coalescence nulle (??) : valeur de secours
string nom = optionnel ?? "Invité";

// Affectation si null (??=)
optionnel ??= "Valeur par défaut";

// Accès sécurisé (?.)
int longueur = optionnel?.Length ?? 0;`
          }
        },
        {
          heading: "Vérification par motif",
          paragraphs: [
            "Préférez is null et is not null à == null pour garantir une comparaison de référence fiable."
          ],
          code: {
            file: "NullCheck.cs",
            content: `void Afficher(string? message)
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
      title: "Conditions et Pattern Matching",
      summary: "if/else, opérateur ternaire et expressions switch modernes.",
      sections: [
        {
          heading: "if / else et opérateur ternaire",
          paragraphs: [
            "Les conditions attendent strictement un booléen (contrairement à C ou JavaScript, un entier n'est jamais évalué comme vrai ou faux)."
          ],
          code: {
            file: "Conditions.cs",
            content: `int age = 20;

if (age < 18)
{
    Console.WriteLine("Mineur");
}
else if (age < 65)
{
    Console.WriteLine("Adulte");
}
else
{
    Console.WriteLine("Senior");
}

string statut = age >= 18 ? "Majeur" : "Mineur";`
          }
        },
        {
          heading: "Expressions switch et motifs",
          paragraphs: [
            "L'expression switch retourne directement une valeur et supporte les comparaisons relationnelles (<, >=), logiques (and, or, not) et le cas par défaut (_)."
          ],
          code: {
            file: "SwitchExpr.cs",
            content: `int note = 15;

string mention = note switch
{
    < 0 or > 20 => "Invalide",
    >= 16 => "Très Bien",
    >= 14 => "Bien",
    >= 12 => "Assez Bien",
    >= 10 => "Passable",
    _ => "Ajourné"
};`
          }
        }
      ]
    },
    {
      id: "loops",
      category: "flow",
      title: "Boucles (for, foreach, while)",
      summary: "Répéter des traitements et parcourir des séquences efficacement.",
      sections: [
        {
          heading: "for et foreach",
          paragraphs: [
            "Utilisez foreach pour lire chaque élément d'une collection sans manipuler d'indice, et for lorsque vous avez besoin de l'indice ou d'un pas précis."
          ],
          code: {
            file: "Boucles.cs",
            content: `for (int i = 0; i < 5; i++)
{
    Console.WriteLine($"Itération {i}");
}

string[] villes = ["Paris", "Londres", "Tokyo"];
foreach (string ville in villes)
{
    Console.WriteLine(ville);
}`
          }
        },
        {
          heading: "while, do-while, break et continue",
          paragraphs: [
            "break interrompt immédiatement la boucle ; continue passe directement à l'itération suivante."
          ],
          code: {
            file: "While.cs",
            content: `int essais = 0;
while (essais < 10)
{
    essais++;
    if (essais % 2 == 0) continue; // Ignore les pairs
    if (essais == 7) break;        // Arrête la boucle
    Console.WriteLine(essais);     // 1, 3, 5
}`
          }
        }
      ]
    },
    {
      id: "methods",
      category: "flow",
      title: "Méthodes, Paramètres et Tuples",
      summary: "Signatures, valeurs par défaut, out/ref/params et retours multiples.",
      sections: [
        {
          heading: "Déclaration et surcharge",
          paragraphs: [
            "Les noms de méthodes suivent la convention PascalCase. Une méthode peut avoir des paramètres optionnels, nommés ou être surchargée avec différentes signatures."
          ],
          code: {
            file: "Methodes.cs",
            content: `double CalculerTTC(double ht, double tva = 0.20)
{
    return ht * (1 + tva);
}

// Méthode à corps d'expression
int Carre(int x) => x * x;

// Nombre variable d'arguments
int Somme(params int[] valeurs)
{
    int total = 0;
    foreach (int v in valeurs) total += v;
    return total;
}

Console.WriteLine(CalculerTTC(ht: 50, tva: 0.10));
Console.WriteLine(Somme(1, 2, 3, 4)); // 10`
          }
        },
        {
          heading: "Tuples et paramètres out / ref",
          paragraphs: [
            "Les tuples nommés permettent de retourner plusieurs valeurs proprement sans créer de classe dédiée."
          ],
          code: {
            file: "Tuples.cs",
            content: `(int Min, int Max) Bornes(int[] tab)
{
    return (tab.Min(), tab.Max());
}

var (min, max) = Bornes([4, 9, 2, 7]);
Console.WriteLine($"Min={min}, Max={max}");

void Incrementer(ref int valeur) => valeur++;`
          }
        }
      ]
    },
    {
      id: "collections",
      category: "flow",
      title: "Tableaux, List<T> et Dictionary<K, V>",
      summary: "Stocker, indexer et rechercher des collections en mémoire.",
      sections: [
        {
          heading: "Tableaux et List<T>",
          paragraphs: [
            "Un tableau a une taille fixe, tandis que List<T> s'ajuste dynamiquement. C# 12 introduit les expressions de collection [ ... ] unifiées."
          ],
          code: {
            file: "Listes.cs",
            content: `int[] fixe = [10, 20, 30];
Console.WriteLine(fixe[^1]); // Dernier élément : 30

List<string> langages = ["C#", "Python"];
langages.Add("Rust");
langages.Remove("Python");
Console.WriteLine(langages.Count); // 2`
          }
        },
        {
          heading: "Dictionary<TKey, TValue> et HashSet<T>",
          paragraphs: [
            "Dictionary associe une clé unique à une valeur avec un accès moyen en O(1). HashSet garantit l'unicité des éléments."
          ],
          code: {
            file: "Dictionnaires.cs",
            content: `Dictionary<string, int> notes = new()
{
    ["Alice"] = 17,
    ["Bob"] = 14
};

if (notes.TryGetValue("Alice", out int note))
{
    Console.WriteLine($"Note : {note}");
}

HashSet<string> tags = ["dotnet", "csharp", "dotnet"];
Console.WriteLine(tags.Count); // 2 (sans doublon)`
          }
        }
      ]
    },
    {
      id: "classes",
      category: "oop",
      title: "Classes, Constructeurs et Propriétés",
      summary: "Encapsulation, auto-propriétés, init et constructeurs principaux.",
      sections: [
        {
          heading: "Définir une classe proprement",
          paragraphs: [
            "Les propriétés contrôlent l'accès aux données d'un objet sans exposer directement ses champs internes. Le modificateur private set protège l'invariant de la classe."
          ],
          code: {
            file: "CompteBancaire.cs",
            content: `public class CompteBancaire(string titulaire, decimal soldeInitial)
{
    public string Titulaire { get; } = titulaire;
    public decimal Solde { get; private set; } = soldeInitial;

    public void Deposer(decimal montant)
    {
        if (montant <= 0)
            throw new ArgumentOutOfRangeException(nameof(montant));
        Solde += montant;
    }
}

var compte = new CompteBancaire("Léo", 100m);
compte.Deposer(50m);`
          }
        },
        {
          heading: "Propriétés required et init",
          paragraphs: [
            "Combinez required et init pour créer des objets configurables à l'initialisation puis immuables ensuite."
          ],
          code: {
            file: "Utilisateur.cs",
            content: `public class Utilisateur
{
    public required string Email { get; init; }
    public string Role { get; init; } = "Membre";
}

var u = new Utilisateur { Email = "alice@example.com" };`
          }
        }
      ]
    },
    {
      id: "inheritance",
      category: "oop",
      title: "Héritage, Polymorphisme et Abstract",
      summary: "virtual, override, classes abstraites et sealed.",
      sections: [
        {
          heading: "Redéfinir un comportement",
          paragraphs: [
            "En C#, une méthode n'est redéfinissable dans une classe dérivée que si elle est marquée virtual ou abstract dans la classe mère. La classe fille utilise override."
          ],
          code: {
            file: "Animaux.cs",
            content: `public abstract class Animal(string nom)
{
    public string Nom { get; } = nom;
    public abstract string Parler();
}

public class Chien(string nom) : Animal(nom)
{
    public override string Parler() => $"{Nom} aboie.";
}

public sealed class Chat(string nom) : Animal(nom)
{
    public override string Parler() => $"{Nom} miaule.";
}

List<Animal> animaux = [new Chien("Rex"), new Chat("Mimi")];
foreach (Animal a in animaux)
{
    Console.WriteLine(a.Parler());
}`
          }
        },
        {
          heading: "Pourquoi sealed ?",
          paragraphs: [
            "Marquer une classe sealed empêche d'en hériter. Cela clarifie l'intention de conception et permet au runtime .NET d'optimiser les appels de méthodes."
          ]
        }
      ]
    },
    {
      id: "interfaces-records",
      category: "oop",
      title: "Interfaces, Records et Structs",
      summary: "Contrats (I...), modèles immuables par valeur et types valeur.",
      sections: [
        {
          heading: "Interfaces",
          paragraphs: [
            "Une classe ne peut hériter que d'une seule classe mère, mais peut implémenter autant d'interfaces que nécessaire. Par convention, les interfaces commencent par I."
          ],
          code: {
            file: "Interfaces.cs",
            content: `public interface IForme
{
    double CalculerAire();
}

public class Rectangle(double l, double h) : IForme
{
    public double CalculerAire() => l * h;
}`
          }
        },
        {
          heading: "Records et Structs",
          paragraphs: [
            "Un record génère automatiquement l'égalité par valeur, ToString() et l'opérateur with pour copier un objet en modifiant une propriété. Un struct est un type valeur léger (stocké sur la pile)."
          ],
          code: {
            file: "Records.cs",
            content: `public record Produit(string Nom, decimal Prix);

var p1 = new Produit("Souris", 25m);
var p2 = p1 with { Prix = 30m };

Console.WriteLine(p1 == new Produit("Souris", 25m)); // True
Console.WriteLine(p2); // Produit { Nom = Souris, Prix = 30 }

public readonly record struct Point(double X, double Y);`
          }
        }
      ]
    },
    {
      id: "exceptions",
      category: "oop",
      title: "Gestion des Exceptions",
      summary: "try, catch, finally, filtres when et exceptions personnalisées.",
      sections: [
        {
          heading: "Capturer les erreurs ciblées",
          paragraphs: [
            "Capturez uniquement les types d'exceptions que vous savez réellement traiter. Le bloc finally s'exécute toujours, qu'une exception soit levée ou non."
          ],
          code: {
            file: "Exceptions.cs",
            content: `try
{
    int resultat = int.Parse("abc");
    Console.WriteLine(resultat);
}
catch (FormatException ex)
{
    Console.WriteLine($"Format invalide : {ex.Message}");
}
finally
{
    Console.WriteLine("Nettoyage terminé.");
}`
          }
        },
        {
          heading: "Créer et relancer une exception",
          paragraphs: [
            "Pour relancer l'exception courante sans perdre sa pile d'appels (stack trace), écrivez simplement throw; et non throw ex;."
          ],
          code: {
            file: "CustomException.cs",
            content: `public class SoldeInsuffisantException(decimal manque)
    : Exception($"Il manque {manque:F2} € sur le compte.")
{
    public decimal Manque { get; } = manque;
}`
          }
        }
      ]
    },
    {
      id: "generics",
      category: "modern",
      title: "Génériques (<T>) et Contraintes",
      summary: "Écrire des classes et méthodes réutilisables sans perdre la sûreté de type.",
      sections: [
        {
          heading: "Classes et méthodes génériques",
          paragraphs: [
            "Les génériques évitent la duplication de code et le boxing. Ils paramètrent une classe ou une méthode par un ou plusieurs types <T>."
          ],
          code: {
            file: "Generics.cs",
            content: `public class Boite<T>(T contenu)
{
    public T Contenu { get; set; } = contenu;
}

var boiteInt = new Boite<int>(42);
var boiteStr = new Boite<string>("Bonjour");

// Méthode générique avec contrainte where
T Maximum<T>(T a, T b) where T : IComparable<T>
{
    return a.CompareTo(b) >= 0 ? a : b;
}

Console.WriteLine(Maximum(10, 25)); // 25`
          }
        },
        {
          heading: "Contraintes courantes",
          paragraphs: [
            "where T : class (type référence), where T : struct (type valeur), where T : new() (constructeur sans paramètre), ou une interface spécifique."
          ]
        }
      ]
    },
    {
      id: "delegates-lambdas",
      category: "modern",
      title: "Délégués, Lambdas et Événements",
      summary: "Passer des fonctions en paramètres avec Action, Func et event.",
      sections: [
        {
          heading: "Func, Action et expressions lambda",
          paragraphs: [
            "Un délégué est une référence typée vers une méthode. En pratique, .NET fournit Action<...> (sans retour) et Func<..., TResult> (avec retour)."
          ],
          code: {
            file: "Lambdas.cs",
            content: `Func<int, int, int> addition = (a, b) => a + b;
Action<string> afficher = msg => Console.WriteLine($"[INFO] {msg}");

afficher($"Résultat : {addition(3, 4)}");

void Repeter(int n, Action<int> operation)
{
    for (int i = 0; i < n; i++) operation(i);
}

Repeter(3, i => Console.WriteLine($"Étape {i}"));`
          }
        },
        {
          heading: "Événements (event)",
          paragraphs: [
            "Le mot-clé event permet à une classe de notifier des abonnés sans que l'extérieur puisse déclencher l'événement directement."
          ],
          code: {
            file: "Events.cs",
            content: `public class Capteur
{
    public event Action<double>? TemperatureChangee;

    public void Mesurer(double valeur)
    {
        TemperatureChangee?.Invoke(valeur);
    }
}

var capteur = new Capteur();
capteur.TemperatureChangee += t => Console.WriteLine($"{t} °C");
capteur.Mesurer(22.5);`
          }
        }
      ]
    },
    {
      id: "linq",
      category: "modern",
      title: "LINQ en profondeur",
      summary: "Filtrer, projeter, regrouper et agréger des données avec élégance.",
      sections: [
        {
          heading: "Opérations essentielles",
          paragraphs: [
            "LINQ (Language Integrated Query) offre une API uniforme pour interroger collections, bases de données (EF Core) ou XML. L'exécution est différée : la requête ne tourne que lors de l'itération ou d'un appel comme ToList()."
          ],
          code: {
            file: "Linq.cs",
            content: `record Etudiant(string Nom, string Filiere, int Note);

List<Etudiant> promo =
[
    new("Camille", "Info", 17),
    new("Lucas", "Maths", 9),
    new("Sarah", "Info", 15),
    new("Hugo", "Maths", 18)
];

var topInfo = promo
    .Where(e => e.Filiere == "Info" && e.Note >= 10)
    .OrderByDescending(e => e.Note)
    .Select(e => e.Nom)
    .ToList();

double moyenne = promo.Average(e => e.Note);
bool tousAdmis = promo.All(e => e.Note >= 10);`
          }
        },
        {
          heading: "GroupBy et FirstOrDefault",
          paragraphs: [
            "GroupBy regroupe les éléments selon une clé ; FirstOrDefault retourne le premier élément correspondant ou null si aucun ne correspond."
          ],
          code: {
            file: "GroupBy.cs",
            content: `var parFiliere = promo.GroupBy(e => e.Filiere);
foreach (var groupe in parFiliere)
{
    Console.WriteLine($"{groupe.Key} : moyenne {groupe.Average(e => e.Note):F1}");
}

Etudiant? meilleur = promo.OrderByDescending(e => e.Note).FirstOrDefault();`
          }
        }
      ]
    },
    {
      id: "async-await",
      category: "modern",
      title: "Programmation Asynchrone (async / await)",
      summary: "Task, Task<T>, concurrence avec Task.WhenAll et CancellationToken.",
      sections: [
        {
          heading: "Comprendre async et await",
          paragraphs: [
            "async et await permettent d'exécuter des opérations d'entrée/sortie (HTTP, disque, base de données) sans bloquer le thread appelant. Évitez .Result ou .Wait() qui risquent de provoquer des deadlocks."
          ],
          code: {
            file: "Async.cs",
            content: `using System.Net.Http;

async Task<int> TaillePageAsync(HttpClient client, string url)
{
    string html = await client.GetStringAsync(url);
    return html.Length;
}

using var http = new HttpClient();
int taille = await TaillePageAsync(http, "https://example.com");
Console.WriteLine($"{taille} caractères");`
          }
        },
        {
          heading: "Exécuter en parallèle et annuler",
          paragraphs: [
            "Utilisez Task.WhenAll pour lancer plusieurs tâches indépendantes en parallèle, et CancellationToken pour autoriser l'annulation propre."
          ],
          code: {
            file: "ParallelAsync.cs",
            content: `async Task<string> ChargerAsync(string nom, CancellationToken ct)
{
    await Task.Delay(300, ct);
    return $"Chargé : {nom}";
}

using var cts = new CancellationTokenSource(TimeSpan.FromSeconds(2));
string[] resultats = await Task.WhenAll(
    ChargerAsync("Profil", cts.Token),
    ChargerAsync("Commandes", cts.Token)
);`
          }
        }
      ]
    },
    {
      id: "files-json",
      category: "modern",
      title: "Fichiers, JSON et IDisposable",
      summary: "Lire/écrire des fichiers, sérialiser en JSON et libérer les ressources.",
      sections: [
        {
          heading: "Fichiers et déclaration using",
          paragraphs: [
            "Le mot-clé using appelle automatiquement Dispose() à la fin de la portée sur les objets gérant des ressources externes (fichiers, sockets, connexions SQL)."
          ],
          code: {
            file: "Fichiers.cs",
            content: `string chemin = "notes.txt";
await File.WriteAllTextAsync(chemin, "Première ligne\nDeuxième ligne");

string contenu = await File.ReadAllTextAsync(chemin);
Console.WriteLine(contenu);

// Libération automatique du flux à la fin du bloc
using var reader = new StreamReader(chemin);
string? premiereLigne = await reader.ReadLineAsync();`
          }
        },
        {
          heading: "Sérialisation JSON intégrée",
          paragraphs: [
            "System.Text.Json est intégré directement dans .NET et offre d'excellentes performances sans dépendance externe."
          ],
          code: {
            file: "JsonDemo.cs",
            content: `using System.Text.Json;

record Config(string Theme, int Volume);

var options = new JsonSerializerOptions { WriteIndented = true };
string json = JsonSerializer.Serialize(new Config("dark", 80), options);

Config? chargee = JsonSerializer.Deserialize<Config>(json);
Console.WriteLine(chargee?.Theme); // dark`
          }
        }
      ]
    },
    {
      id: "best-practices",
      category: "modern",
      title: "Architecture .NET & Bonnes Pratiques",
      summary: "Injection de dépendances, organisation en namespaces et tests unitaires.",
      sections: [
        {
          heading: "Namespaces et conventions",
          paragraphs: [
            "Les namespaces à portée de fichier (namespace MonApp.Services;) évitent un niveau d'indentation inutile. Respectez PascalCase pour les types/méthodes/propriétés et camelCase pour les variables locales."
          ],
          code: {
            file: "Service.cs",
            content: `namespace MonApp.Services;

public interface IHorloge
{
    DateTime Maintenant { get; }
}

// Injection de dépendance par constructeur
public sealed class SalutationService(IHorloge horloge)
{
    public string Saluer(string nom) =>
        horloge.Maintenant.Hour < 18
            ? $"Bonjour {nom}"
            : $"Bonsoir {nom}";
}`
          }
        },
        {
          heading: "Tester son code avec xUnit",
          paragraphs: [
            "Grâce aux interfaces et à l'injection de dépendances, chaque logique métier se teste facilement de manière déterministe avec dotnet test."
          ],
          code: {
            file: "SalutationTests.cs",
            content: `// Exemple de test unitaire (xUnit)
public class SalutationTests
{
    [Fact]
    public void Saluer_Avant18h_RetourneBonjour()
    {
        var fausseHorloge = new HorlogeFixe(new DateTime(2026, 1, 1, 10, 0, 0));
        var service = new SalutationService(fausseHorloge);

        Assert.Equal("Bonjour Alice", service.Saluer("Alice"));
    }
}`
          }
        }
      ]
    },
    {
      id: "blazor-intro",
      category: "blazor",
      title: "Introduction à Blazor Server & Razor",
      summary: "Architecture SignalR, composants .razor et mode de rendu InteractiveServer.",
      sections: [
        {
          heading: "Comment fonctionne Blazor Server ?",
          paragraphs: [
            "Blazor permet de construire des interfaces web interactives en C# plutôt qu'en JavaScript. Avec Blazor Server (InteractiveServer dans .NET 8+), le code C# s'exécute côté serveur et met à jour le DOM du navigateur en temps réel via une connexion WebSocket (SignalR).",
            "Chaque interaction utilisateur envoie un petit message binaire au serveur, qui recalcule uniquement le diff HTML minimal à appliquer dans le navigateur."
          ],
          code: {
            file: "Terminal",
            content: `dotnet new blazor -n MonSiteBlazor --interactivity Server
cd MonSiteBlazor
dotnet watch`
          }
        },
        {
          heading: "Votre premier composant Razor (.razor)",
          paragraphs: [
            "Un fichier .razor combine du balisage HTML, des directives (@page, @rendermode) et un bloc @code contenant la logique C# du composant."
          ],
          code: {
            file: "Compteur.razor",
            content: `@page "/compteur"
@rendermode InteractiveServer

<h1>Compteur : @compte</h1>
<button @onclick="Incrementer">+1</button>

@code {
    private int compte = 0;

    private void Incrementer()
    {
        compte++;
    }
}`
          }
        }
      ]
    },
    {
      id: "blazor-binding-events",
      category: "blazor",
      title: "Data Binding, Événements & Paramètres",
      summary: "Liaison bidirectionnelle @bind, [Parameter] et communication parent-enfant.",
      sections: [
        {
          heading: "Data Binding bidirectionnel (@bind)",
          paragraphs: [
            "La directive @bind synchronise automatiquement un champ HTML avec une variable C#. Ajoutez @bind:event=\"oninput\" pour mettre à jour à chaque frappe au lieu d'attendre la perte de focus."
          ],
          code: {
            file: "Recherche.razor",
            content: `@rendermode InteractiveServer

<input @bind="terme" @bind:event="oninput" placeholder="Rechercher..." />
<p>Vous tapez : @terme</p>

@code {
    private string terme = "";
}`
          }
        },
        {
          heading: "Paramètres et EventCallback<T>",
          paragraphs: [
            "Un composant parent transmet des données à un enfant via [Parameter], et l'enfant notifie le parent via EventCallback<T>. RenderFragment permet de passer du contenu HTML imbriqué."
          ],
          code: {
            file: "CarteProduit.razor",
            content: `<div class="carte">
    <h3>@Nom</h3>
    <button @onclick="() => OnSupprimer.InvokeAsync(Id)">Supprimer</button>
</div>

@code {
    [Parameter, EditorRequired] public int Id { get; set; }
    [Parameter, EditorRequired] public string Nom { get; set; } = "";
    [Parameter] public EventCallback<int> OnSupprimer { get; set; }
}`
          }
        }
      ]
    },
    {
      id: "blazor-lifecycle-routing",
      category: "blazor",
      title: "Cycle de vie, Routage & Layouts",
      summary: "Routes paramétrées, OnInitializedAsync, NavigationManager et mises en page.",
      sections: [
        {
          heading: "Routage et cycle de vie asynchrone",
          paragraphs: [
            "Les paramètres d'URL sont typés directement dans @page (ex: {Id:int}). Utilisez OnInitializedAsync pour charger des données au montage et OnParametersSetAsync lorsque les paramètres changent."
          ],
          code: {
            file: "DetailCours.razor",
            content: `@page "/cours/{Id:int}"
@rendermode InteractiveServer
@inject NavigationManager Nav

@if (titre is null)
{
    <p>Chargement...</p>
}
else
{
    <h1>@titre</h1>
    <button @onclick='() => Nav.NavigateTo("/cours")'>Retour</button>
}

@code {
    [Parameter] public int Id { get; set; }
    private string? titre;

    protected override async Task OnParametersSetAsync()
    {
        await Task.Delay(100);
        titre = $"Cours #{Id}";
    }
}`
          }
        },
        {
          heading: "Layouts et NavLink",
          paragraphs: [
            "Un Layout hérite de LayoutComponentBase et affiche la page courante à l'emplacement @Body. Le composant NavLink ajoute automatiquement la classe CSS active sur le lien correspondant à l'URL courante."
          ],
          code: {
            file: "MainLayout.razor",
            content: `@inherits LayoutComponentBase

<nav>
    <NavLink href="/" Match="NavLinkMatch.All">Accueil</NavLink>
    <NavLink href="/compteur">Compteur</NavLink>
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
      title: "Formulaires & Validation (EditForm)",
      summary: "EditForm, DataAnnotationsValidator, InputText et soumission validée.",
      sections: [
        {
          heading: "Modèle avec Data Annotations",
          paragraphs: [
            "Les attributs de System.ComponentModel.DataAnnotations déclarent les règles de validation directement sur le modèle C# : elles s'appliquent autant côté interface Blazor que côté serveur."
          ],
          code: {
            file: "EtudiantForm.cs",
            content: `using System.ComponentModel.DataAnnotations;

public class EtudiantForm
{
    [Required(ErrorMessage = "Le nom est obligatoire.")]
    [StringLength(60, MinimumLength = 2)]
    public string Nom { get; set; } = "";

    [Required, EmailAddress(ErrorMessage = "Email invalide.")]
    public string Email { get; set; } = "";
}`
          }
        },
        {
          heading: "Composant EditForm",
          paragraphs: [
            "OnValidSubmit n'est déclenché que si toutes les règles du modèle sont satisfaites. ValidationMessage affiche l'erreur propre à chaque champ."
          ],
          code: {
            file: "Inscription.razor",
            content: `@page "/inscription"
@rendermode InteractiveServer

<EditForm Model="form" OnValidSubmit="EnregistrerAsync">
    <DataAnnotationsValidator />

    <label>Nom</label>
    <InputText @bind-Value="form.Nom" />
    <ValidationMessage For="() => form.Nom" />

    <label>Email</label>
    <InputText @bind-Value="form.Email" />
    <ValidationMessage For="() => form.Email" />

    <button type="submit">Valider</button>
</EditForm>

@code {
    private EtudiantForm form = new();

    private async Task EnregistrerAsync()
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
      title: "Injection de dépendances & État (SignalR)",
      summary: "Durées de vie Scoped vs Singleton en Blazor Server et partage d'état.",
      sections: [
        {
          heading: "Durée de vie des services dans Blazor Server",
          paragraphs: [
            "Attention à une subtilité majeure de Blazor Server : un service Scoped vit aussi longtemps que le circuit SignalR de l'onglet utilisateur (et non une seule requête HTTP). Un service Singleton est partagé entre tous les utilisateurs connectés."
          ],
          code: {
            file: "Program.cs",
            content: `var builder = WebApplication.CreateBuilder(args);

builder.Services.AddRazorComponents()
    .AddInteractiveServerComponents();

// Un panier par onglet/session utilisateur
builder.Services.AddScoped<PanierState>();

// Un cache global partagé par tous les utilisateurs
builder.Services.AddSingleton<CatalogueCache>();`
          }
        },
        {
          heading: "Partager un état réactif entre composants",
          paragraphs: [
            "Un service Scoped exposant un événement OnChange permet à plusieurs composants (ex: barre de navigation et page produit) de se rafraîchir ensemble via StateHasChanged() et en se désabonnant dans Dispose()."
          ],
          code: {
            file: "PanierState.cs",
            content: `public sealed class PanierState
{
    public int NombreArticles { get; private set; }
    public event Action? OnChange;

    public void Ajouter()
    {
        NombreArticles++;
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
      title: "Configurer EF Core avec PostgreSQL (Npgsql)",
      summary: "Packages NuGet, DbContext, chaîne de connexion et Program.cs.",
      sections: [
        {
          heading: "Installer le fournisseur PostgreSQL",
          paragraphs: [
            "Entity Framework Core (EF Core) est l'ORM officiel de .NET. Pour communiquer avec PostgreSQL, on utilise le pilote officiel Npgsql.EntityFrameworkCore.PostgreSQL."
          ],
          code: {
            file: "Terminal",
            content: `dotnet add package Npgsql.EntityFrameworkCore.PostgreSQL
dotnet add package Microsoft.EntityFrameworkCore.Design
dotnet tool install --global dotnet-ef`
          }
        },
        {
          heading: "DbContext et configuration dans Program.cs",
          paragraphs: [
            "Le DbContext représente votre session avec PostgreSQL et expose vos tables via des DbSet<T>. Enregistrez la chaîne de connexion dans appsettings.json (et en User Secrets en production)."
          ],
          code: {
            file: "AppDbContext.cs",
            content: `using Microsoft.EntityFrameworkCore;

public class AppDbContext(DbContextOptions<AppDbContext> options)
    : DbContext(options)
{
    public DbSet<Cours> Cours => Set<Cours>();
    public DbSet<Etudiant> Etudiants => Set<Etudiant>();
}`
          }
        },
        {
          heading: "Chaîne de connexion PostgreSQL",
          paragraphs: [
            "Dans Program.cs, préférez AddDbContextFactory pour Blazor Server (nous verrons pourquoi dans la leçon d'intégration)."
          ],
          code: {
            file: "Program.cs",
            content: `// appsettings.json :
// "ConnectionStrings": {
//   "Default": "Host=localhost;Port=5432;Database=mon_app;Username=postgres;Password=secret"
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
      title: "Entités, Relations & Migrations",
      summary: "Relations 1-N, Fluent API dans OnModelCreating et migrations PostgreSQL.",
      sections: [
        {
          heading: "Modéliser les entités et relations",
          paragraphs: [
            "EF Core détecte automatiquement les clés primaires (Id) et les clés étrangères par convention. La Fluent API (OnModelCreating) permet de configurer finement contraintes, longueurs et comportements de suppression."
          ],
          code: {
            file: "Entities.cs",
            content: `public class Filiere
{
    public int Id { get; set; }
    public required string Nom { get; set; }
    public List<Etudiant> Etudiants { get; set; } = [];
}

public class Etudiant
{
    public int Id { get; set; }
    public required string Nom { get; set; }
    public required string Email { get; set; }

    public int FiliereId { get; set; }
    public Filiere? Filiere { get; set; }
}`
          }
        },
        {
          heading: "Fluent API et commandes de migration",
          paragraphs: [
            "Les migrations versionnent l'évolution de votre schéma SQL PostgreSQL directement dans votre dépôt Git."
          ],
          code: {
            file: "Migrations",
            content: `// Dans AppDbContext.cs
protected override void OnModelCreating(ModelBuilder modelBuilder)
{
    modelBuilder.Entity<Etudiant>(entity =>
    {
        entity.HasIndex(e => e.Email).IsUnique();
        entity.Property(e => e.Nom).HasMaxLength(100);
    });
}

// Dans le terminal :
// dotnet ef migrations add InitialCreate
// dotnet ef database update`
          }
        }
      ]
    },
    {
      id: "ef-crud-linq",
      category: "efcore-postgres",
      title: "Requêtes LINQ & Opérations CRUD",
      summary: "Créer, lire avec AsNoTracking/Include, modifier et supprimer efficacement.",
      sections: [
        {
          heading: "Lecture optimisée et jointures",
          paragraphs: [
            "Utilisez AsNoTracking() pour les requêtes en lecture seule afin d'éviter la surcharge du Change Tracker d'EF Core. Include() charge explicitement les relations (JOIN SQL)."
          ],
          code: {
            file: "Lecture.cs",
            content: `// Liste paginée avec jointure sur Filiere
var page = await db.Etudiants
    .AsNoTracking()
    .Include(e => e.Filiere)
    .Where(e => e.Filiere!.Nom == "Informatique")
    .OrderBy(e => e.Nom)
    .Skip(0)
    .Take(20)
    .ToListAsync();`
          }
        },
        {
          heading: "Création, mise à jour et suppression",
          paragraphs: [
            "Depuis EF Core 7+, ExecuteUpdateAsync et ExecuteDeleteAsync exécutent directement un UPDATE ou DELETE SQL sans charger les entités en mémoire."
          ],
          code: {
            file: "Crud.cs",
            content: `// Create
db.Etudiants.Add(new Etudiant { Nom = "Camille", Email = "camille@example.com", FiliereId = 1 });
await db.SaveChangesAsync();

// Update classique
var etu = await db.Etudiants.FindAsync(1);
if (etu is not null)
{
    etu.Nom = "Camille Martin";
    await db.SaveChangesAsync();
}

// Delete direct en SQL (très rapide)
await db.Etudiants
    .Where(e => e.Id == 1)
    .ExecuteDeleteAsync();`
          }
        }
      ]
    },
    {
      id: "ef-blazor-integration",
      category: "efcore-postgres",
      title: "Connecter Blazor Server à EF Core & PostgreSQL",
      summary: "Pourquoi utiliser IDbContextFactory<T> et exemple complet de composant CRUD.",
      sections: [
        {
          heading: "Éviter l'erreur de concurrence du DbContext",
          paragraphs: [
            "Un DbContext n'est pas thread-safe. Or, dans Blazor Server, un service Scoped dure toute la vie du circuit SignalR : si deux événements ou composants accèdent au même DbContext simultanément, EF Core lève une InvalidOperationException.",
            "La bonne pratique officielle consiste à injecter IDbContextFactory<AppDbContext> et à créer un DbContext courte durée (using await var db = ...) par opération."
          ],
          code: {
            file: "EtudiantsPage.razor",
            content: `@page "/etudiants"
@rendermode InteractiveServer
@inject IDbContextFactory<AppDbContext> DbFactory

<h1>Étudiants</h1>

<input @bind="nouveauNom" placeholder="Nom" />
<button @onclick="AjouterAsync">Ajouter</button>

<ul>
    @foreach (var e in etudiants)
    {
        <li>
            @e.Nom
            <button @onclick="() => SupprimerAsync(e.Id)">×</button>
        </li>
    }
</ul>

@code {
    private List<Etudiant> etudiants = [];
    private string nouveauNom = "";

    protected override async Task OnInitializedAsync() => await ChargerAsync();

    private async Task ChargerAsync()
    {
        await using var db = await DbFactory.CreateDbContextAsync();
        etudiants = await db.Etudiants
            .AsNoTracking()
            .OrderBy(e => e.Nom)
            .ToListAsync();
    }

    private async Task AjouterAsync()
    {
        if (string.IsNullOrWhiteSpace(nouveauNom)) return;
        await using var db = await DbFactory.CreateDbContextAsync();
        db.Etudiants.Add(new Etudiant { Nom = nouveauNom.Trim(), Email = $"{Guid.NewGuid():N}@ex.fr", FiliereId = 1 });
        await db.SaveChangesAsync();
        nouveauNom = "";
        await ChargerAsync();
    }

    private async Task SupprimerAsync(int id)
    {
        await using var db = await DbFactory.CreateDbContextAsync();
        await db.Etudiants.Where(e => e.Id == id).ExecuteDeleteAsync();
        await ChargerAsync();
    }
}`
          }
        }
      ]
    },
    {
      id: "postgres-perf-security",
      category: "efcore-postgres",
      title: "Index, Transactions & Sécurité PostgreSQL",
      summary: "Transactions atomiques, protection SQL, User Secrets et bonnes pratiques.",
      sections: [
        {
          heading: "Transactions et requêtes SQL sûres",
          paragraphs: [
            "EF Core paramétrise automatiquement les requêtes LINQ (protégeant contre les injections SQL). Si vous devez écrire du SQL brut PostgreSQL, utilisez FromSql avec une chaîne interpolée : EF Core convertit les variables en vrais paramètres SQL ($1, $2), jamais par concaténation."
          ],
          code: {
            file: "Transactions.cs",
            content: `await using var db = await DbFactory.CreateDbContextAsync();
await using var tx = await db.Database.BeginTransactionAsync();

try
{
    // Plusieurs opérations atomiques
    await db.SaveChangesAsync();
    await tx.CommitAsync();
}
catch
{
    await tx.RollbackAsync();
    throw;
}

// SQL brut sécurisé (paramétré automatiquement par EF Core)
string recherche = "Alice";
var liste = await db.Etudiants
    .FromSql($"SELECT * FROM \"Etudiants\" WHERE \"Nom\" ILIKE {recherche}")
    .ToListAsync();`
          }
        },
        {
          heading: "Ne jamais commiter ses mots de passe",
          paragraphs: [
            "En développement local, stockez la chaîne de connexion PostgreSQL avec dotnet user-secrets plutôt que dans appsettings.json. En production, injectez-la par variable d'environnement (ConnectionStrings__Default)."
          ],
          code: {
            file: "Terminal",
            content: `dotnet user-secrets init
dotnet user-secrets set "ConnectionStrings:Default" "Host=localhost;Database=mon_app;Username=postgres;Password=mon_mdp"`
          }
        }
      ]
    }
  ]
};
