// Contenu pédagogique du cours interactif C# (.NET)
const CSHARP_LESSONS = [
  {
    id: "intro",
    number: 1,
    title: "Introduction à C# et .NET",
    shortTitle: "Introduction & Premier programme",
    level: "Débutant",
    duration: "10 min",
    summary: "Découvrez l'écosystème .NET, la structure d'un programme C# moderne et l'affichage dans la console.",
    sections: [
      {
        heading: "Qu'est-ce que C# ?",
        paragraphs: [
          "C# (prononcé « C sharp ») est un langage moderne, fortement typé et orienté objet créé par Microsoft et exécuté sur la plateforme open-source et multiplateforme .NET.",
          "Il est utilisé pour créer des applications web (ASP.NET Core), des jeux vidéo (Unity, Godot), des applications desktop/mobiles (MAUI, Avalonia) et des API haute performance."
        ],
        bullets: [
          "Typage statique fort : la majorité des erreurs sont détectées dès la compilation.",
          "Gestion automatique de la mémoire grâce au Garbage Collector.",
          "Syntaxe expressive et moderne (top-level statements, pattern matching, LINQ, async/await)."
        ]
      },
      {
        heading: "Votre premier programme : Hello World",
        paragraphs: [
          "Depuis C# 9 et .NET 6+, les instructions de niveau supérieur (top-level statements) permettent d'écrire un programme complet en quelques lignes seulement, sans boilerplate inutile :"
        ],
        code: {
          filename: "Program.cs",
          content: `// Programme C# moderne (.NET 8+)
Console.WriteLine("Bonjour, monde !");

string prenom = "Alice";
Console.WriteLine($"Bienvenue dans le cours C#, {prenom} !");`
        },
        callout: {
          type: "tip",
          title: "Interpolation de chaînes ($)",
          text: "Préfixer une chaîne par $ permet d'insérer directement des variables ou expressions C# entre accolades { }."
        }
      },
      {
        heading: "Créer et lancer un projet avec le CLI .NET",
        paragraphs: [
          "Une fois le SDK .NET installé, trois commandes suffisent dans votre terminal :"
        ],
        code: {
          filename: "Terminal",
          content: `dotnet new console -n MonProjet
cd MonProjet
dotnet run`
        }
      }
    ],
    challenge: {
      prompt: "Complétez la ligne pour afficher « Bonjour C# » dans la console :",
      snippet: `Console.________("Bonjour C#");`,
      placeholder: "Nom de la méthode...",
      answers: ["WriteLine", "WriteLine()"],
      hint: "La méthode commence par Write et ajoute un retour à la ligne.",
      solution: `Console.WriteLine("Bonjour C#");`
    },
    quiz: [
      {
        question: "Quelle méthode affiche un texte suivi d'un retour à la ligne dans la console ?",
        options: ["Console.Print()", "Console.WriteLine()", "System.out.println()", "Console.Log()"],
        correctIndex: 1,
        explanation: "En C#, la classe Console expose WriteLine() pour écrire une ligne complète, et Write() pour écrire sans saut de ligne."
      },
      {
        question: "À quoi sert le préfixe $ devant une chaîne de caractères comme $\"Salut {nom}\" ?",
        options: [
          "À déclarer une variable globale",
          "À convertir un nombre en devise",
          "À activer l'interpolation de chaînes",
          "À rendre la chaîne modifiable"
        ],
        correctIndex: 2,
        explanation: "L'interpolation de chaînes ($\"...\") permet d'évaluer des expressions directement à l'intérieur des accolades { }."
      }
    ]
  },
  {
    id: "variables-types",
    number: 2,
    title: "Variables, Types et Nullabilité",
    shortTitle: "Variables & Types",
    level: "Débutant",
    duration: "12 min",
    summary: "Maîtrisez les types fondamentaux de C#, l'inférence de type avec var et la gestion sûre des valeurs nulles.",
    sections: [
      {
        heading: "Les types essentiels en C#",
        paragraphs: [
          "En C#, chaque variable possède un type connu à la compilation. On distingue principalement les types valeur (stockés directement) et les types référence (comme string ou les classes)."
        ],
        code: {
          filename: "Types.cs",
          content: `int age = 21;                  // Entier 32 bits
double moyenne = 15.75;        // Nombre à virgule flottante
decimal prix = 19.99m;         // Précision exacte (finance)
bool estEtudiant = true;       // Booléen (true / false)
char note = 'A';               // Caractère unique
string ville = "Grenoble";     // Chaîne de caractères

// Inférence de type : le compilateur déduit 'string'
var langage = "C#";
const double Pi = 3.14159;`
        },
        callout: {
          type: "info",
          title: "var n'est pas du typage dynamique",
          text: "Contrairement à JavaScript, var reste strictement typé : une fois initialisée en int, la variable ne pourra jamais recevoir un string."
        }
      },
      {
        heading: "Nullabilité explicite (? et ??)",
        paragraphs: [
          "Les projets C# modernes activent les types référence nullables pour éviter les fameuses NullReferenceException. On ajoute ? après un type pour indiquer explicitement qu'une valeur peut être null."
        ],
        code: {
          filename: "Nullabilite.cs",
          content: `string? surnom = null;

// Opérateur de coalescence nulle (??) : valeur par défaut si null
string affichage = surnom ?? "Anonyme";

// Opérateur conditionnel nul (?.) : évite le crash si null
int longueur = surnom?.Length ?? 0;

Console.WriteLine($"{affichage} ({longueur} caractères)");`
        }
      }
    ],
    challenge: {
      prompt: "Quel opérateur utilise-t-on pour fournir une valeur par défaut lorsqu'une expression vaut null ?",
      snippet: `string nomFinal = nomUtilisateur ___ "Invité";`,
      placeholder: "Opérateur (2 caractères)...",
      answers: ["??"],
      hint: "Il s'agit de deux points d'interrogation consécutifs.",
      solution: `string nomFinal = nomUtilisateur ?? "Invité";`
    },
    quiz: [
      {
        question: "Quel type est le plus adapté pour stocker un prix en euros sans erreur d'arrondi binaire ?",
        options: ["float", "double", "decimal", "int"],
        correctIndex: 2,
        explanation: "Le type decimal (suffixe m, ex: 12.50m) offre une précision décimale exacte, idéale pour les montants financiers."
      },
      {
        question: "Que signifie la déclaration « int? score = null; » ?",
        options: [
          "Une erreur de syntaxe",
          "Un entier qui peut contenir une valeur entière ou null",
          "Un entier aléatoire",
          "Un entier en lecture seule"
        ],
        correctIndex: 1,
        explanation: "Le suffixe ? rend un type valeur nullable (Nullable<int>), ce qui autorise l'absence de valeur."
      }
    ]
  },
  {
    id: "controle-flux",
    number: 3,
    title: "Conditions, Switch et Boucles",
    shortTitle: "Contrôle de flux",
    level: "Débutant",
    duration: "15 min",
    summary: "Structurez la logique de vos programmes avec if/else, les expressions switch modernes et les boucles.",
    sections: [
      {
        heading: "Conditions et expression switch moderne",
        paragraphs: [
          "En plus du classique if / else if / else, C# propose des expressions switch très lisibles avec le filtrage par motif (pattern matching)."
        ],
        code: {
          filename: "Conditions.cs",
          content: `int note = 16;

string mention = note switch
{
    >= 16 => "Très Bien",
    >= 14 => "Bien",
    >= 12 => "Assez Bien",
    >= 10 => "Passable",
    _     => "Ajourné"
};

Console.WriteLine($"Mention : {mention}");`
        }
      },
      {
        heading: "Boucles for, foreach et while",
        paragraphs: [
          "Utilisez foreach dès que vous parcourez tous les éléments d'une collection sans avoir besoin de l'indice, et for quand vous maîtrisez les bornes numériques."
        ],
        code: {
          filename: "Boucles.cs",
          content: `// Boucle for classique
for (int i = 1; i <= 5; i++)
{
    Console.Write($"{i} ");
}

// Boucle foreach sur un tableau
string[] modules = { "Bases", "POO", "LINQ" };
foreach (string module in modules)
{
    Console.WriteLine($"Module : {module}");
}`
        }
      }
    ],
    challenge: {
      prompt: "Dans une expression switch C#, quel motif sert de cas par défaut (« tout le reste ») ?",
      snippet: `string etat = code switch { 200 => "OK", ___ => "Erreur" };`,
      placeholder: "Caractère du motif par défaut...",
      answers: ["_"],
      hint: "C'est le caractère « discard » (tiret bas).",
      solution: `string etat = code switch { 200 => "OK", _ => "Erreur" };`
    },
    quiz: [
      {
        question: "Quelle boucle est la plus idiomatique pour parcourir chaque élément d'une liste sans utiliser d'indice ?",
        options: ["while", "do...while", "foreach", "goto"],
        correctIndex: 2,
        explanation: "foreach parcourt proprement tout objet implémentant IEnumerable sans risque de dépassement d'indice."
      },
      {
        question: "Que retourne l'expression switch si note = 14 dans l'exemple du cours ?",
        options: ["Très Bien", "Bien", "Assez Bien", "Ajourné"],
        correctIndex: 1,
        explanation: "Les branches sont évaluées dans l'ordre : >= 16 est faux, puis >= 14 correspond et retourne « Bien »."
      }
    ]
  },
  {
    id: "methodes-collections",
    number: 4,
    title: "Méthodes et Collections Génériques",
    shortTitle: "Méthodes & Collections",
    level: "Intermédiaire",
    duration: "15 min",
    summary: "Découpez votre code en méthodes réutilisables et manipulez List<T> et Dictionary<K, V>.",
    sections: [
      {
        heading: "Déclarer des méthodes propres",
        paragraphs: [
          "Une méthode précise son type de retour (ou void si elle ne renvoie rien), son nom en PascalCase et ses paramètres typés. Les méthodes courtes peuvent utiliser la syntaxe fléchée =>."
        ],
        code: {
          filename: "Methodes.cs",
          content: `// Méthode classique avec paramètre optionnel
double CalculerTTC(double prixHT, double tva = 0.20)
{
    return prixHT * (1 + tva);
}

// Syntaxe concise (expression-bodied)
bool EstMajeur(int age) => age >= 18;

Console.WriteLine(CalculerTTC(100));       // 120
Console.WriteLine(CalculerTTC(100, 0.055)); // 105.5`
        }
      },
      {
        heading: "List<T> et Dictionary<TKey, TValue>",
        paragraphs: [
          "Contrairement aux tableaux (taille fixe), List<T> s'agrandit dynamiquement. Dictionary<K, V> associe rapidement une clé unique à une valeur."
        ],
        code: {
          filename: "Collections.cs",
          content: `List<string> langages = ["C#", "Rust", "Python"];
langages.Add("TypeScript");
langages.Remove("Python");

Dictionary<string, int> notes = new()
{
    ["Alice"] = 17,
    ["Bob"] = 14
};

if (notes.TryGetValue("Alice", out int noteAlice))
{
    Console.WriteLine($"Alice a eu {noteAlice}/20");
}`
        },
        callout: {
          type: "tip",
          title: "Bonne pratique : TryGetValue",
          text: "Préférez TryGetValue() à notes[cle] lorsqu'une clé peut être absente : vous évitez ainsi une KeyNotFoundException."
        }
      }
    ],
    challenge: {
      prompt: "Quelle méthode ajoute un élément à la fin d'une List<string> appelée « noms » ?",
      snippet: `noms._____("Clara");`,
      placeholder: "Nom de la méthode...",
      answers: ["Add", "Add()"],
      hint: "En anglais, « ajouter » avec une majuscule (PascalCase).",
      solution: `noms.Add("Clara");`
    },
    quiz: [
      {
        question: "Quelle est la convention de nommage standard pour les méthodes en C# ?",
        options: ["snake_case (calculer_ttc)", "camelCase (calculerTtc)", "PascalCase (CalculerTTC)", "UPPER_CASE (CALCULER_TTC)"],
        correctIndex: 2,
        explanation: "En C#/.NET, les classes, méthodes et propriétés publiques utilisent la convention PascalCase."
      },
      {
        question: "Pourquoi utiliser Dictionary<string, int> plutôt que List<int> pour associer un nom d'étudiant à sa note ?",
        options: [
          "Dictionary permet un accès rapide par clé (le nom)",
          "List ne peut pas contenir de nombres entiers",
          "Dictionary trie automatiquement les éléments",
          "List est limité à 10 éléments"
        ],
        correctIndex: 0,
        explanation: "Un dictionnaire est une table de hachage offrant une recherche en temps moyen O(1) à partir de la clé."
      }
    ]
  },
  {
    id: "poo",
    number: 5,
    title: "Programmation Orientée Objet (POO)",
    shortTitle: "Classes, Interfaces & POO",
    level: "Intermédiaire",
    duration: "20 min",
    summary: "Concevez des architectures robustes avec les classes, propriétés, héritage, interfaces et records.",
    sections: [
      {
        heading: "Classes, propriétés et encapsulation",
        paragraphs: [
          "Les propriétés ({ get; set; }) remplacent les getters/setters verbeux d'autres langages tout en préservant l'encapsulation. Les constructeurs principaux (C# 12) rendent les classes encore plus concises."
        ],
        code: {
          filename: "CompteBancaire.cs",
          content: `public class CompteBancaire(string titulaire, decimal soldeInitial)
{
    public string Titulaire { get; } = titulaire;
    public decimal Solde { get; private set; } = soldeInitial;

    public void Deposer(decimal montant)
    {
        if (montant <= 0)
            throw new ArgumentException("Le montant doit être positif.");
        Solde += montant;
    }
}

var compte = new CompteBancaire("Léo", 150m);
compte.Deposer(50m);
Console.WriteLine($"{compte.Titulaire} : {compte.Solde} €");`
        }
      },
      {
        heading: "Interfaces, polymorphisme et records",
        paragraphs: [
          "Une interface définit un contrat (les méthodes qu'une classe doit fournir). Par convention en C#, le nom d'une interface commence toujours par la lettre I.",
          "Pour les simples objets de données immuables, le mot-clé record génère automatiquement le constructeur, ToString() et l'égalité par valeur."
        ],
        code: {
          filename: "Formes.cs",
          content: `public interface IForme
{
    double CalculerAire();
}

public record Cercle(double Rayon) : IForme
{
    public double CalculerAire() => Math.PI * Rayon * Rayon;
}

public record Rectangle(double Largeur, double Hauteur) : IForme
{
    public double CalculerAire() => Largeur * Hauteur;
}

List<IForme> formes = [new Cercle(3), new Rectangle(4, 5)];
foreach (IForme f in formes)
{
    Console.WriteLine($"{f} -> Aire = {f.CalculerAire():F2}");
}`
        }
      }
    ],
    challenge: {
      prompt: "Quel modificateur empêche le code extérieur de modifier une propriété tout en autorisant la classe à la modifier ?",
      snippet: `public decimal Solde { get; _______ set; }`,
      placeholder: "Modificateur d'accès...",
      answers: ["private"],
      hint: "Le modificateur le plus restrictif en POO.",
      solution: `public decimal Solde { get; private set; }`
    },
    quiz: [
      {
        question: "Quelle est la convention de nommage des interfaces en C# ?",
        options: ["Elles se terminent par Interface", "Elles commencent par I (ex: IRepository)", "Elles sont tout en minuscules", "Elles commencent par _"],
        correctIndex: 1,
        explanation: "Toutes les interfaces .NET commencent par un I majuscule : IEnumerable, IDisposable, IForme..."
      },
      {
        question: "Quel est l'avantage principal d'un record par rapport à une class classique ?",
        options: [
          "Il s'exécute sur la carte graphique",
          "Il fournit l'égalité par valeur et une syntaxe immuable concise",
          "Il ne peut pas contenir de méthodes",
          "Il remplace complètement les interfaces"
        ],
        correctIndex: 1,
        explanation: "Deux instances de record ayant les mêmes valeurs de propriétés sont considérées égales avec ==."
      }
    ]
  },
  {
    id: "linq-async",
    number: 6,
    title: "LINQ et Programmation Asynchrone",
    shortTitle: "LINQ & async / await",
    level: "Avancé",
    duration: "18 min",
    summary: "Transformez vos collections avec élégance grâce à LINQ et écrivez du code non-bloquant avec async/await.",
    sections: [
      {
        heading: "Requêtes de données avec LINQ",
        paragraphs: [
          "LINQ (Language Integrated Query) est l'un des plus grands atouts de C#. Combiné aux expressions lambda (x => ...), il permet de filtrer, projeter, trier et agréger des données de manière déclarative."
        ],
        code: {
          filename: "LinqDemo.cs",
          content: `record Etudiant(string Nom, int Note);

List<Etudiant> promo =
[
    new("Camille", 17),
    new("Lucas", 9),
    new("Sarah", 15),
    new("Hugo", 18)
];

// Filtrer, trier par note décroissante et projeter les noms
var admis = promo
    .Where(e => e.Note >= 10)
    .OrderByDescending(e => e.Note)
    .Select(e => $"{e.Nom} ({e.Note}/20)")
    .ToList();

double moyenne = promo.Average(e => e.Note);
Console.WriteLine($"Moyenne : {moyenne:F1} | Admis : {string.Join(", ", admis)}");`
        }
      },
      {
        heading: "Asynchronisme avec async et await",
        paragraphs: [
          "Les opérations réseau, fichiers ou base de données ne doivent pas bloquer le thread principal. Les mots-clés async et await permettent d'écrire du code asynchrone aussi lisible que du code synchrone."
        ],
        code: {
          filename: "AsyncDemo.cs",
          content: `using System.Net.Http;

async Task<string> TelechargerPageAsync(string url)
{
    using var client = new HttpClient();
    // await libère le thread pendant l'attente réseau
    string contenu = await client.GetStringAsync(url);
    return contenu;
}

Console.WriteLine("Téléchargement en cours...");
string html = await TelechargerPageAsync("https://example.com");
Console.WriteLine($"Reçu : {html.Length} caractères.");`
        },
        callout: {
          type: "info",
          title: "Convention Async",
          text: "Par convention en .NET, les méthodes asynchrones retournent Task ou Task<T> et se terminent par le suffixe Async."
        }
      }
    ],
    challenge: {
      prompt: "Quelle méthode LINQ permet de filtrer les éléments d'une collection selon une condition ?",
      snippet: `var pairs = nombres._____(n => n % 2 == 0);`,
      placeholder: "Méthode LINQ...",
      answers: ["Where", "Where()"],
      hint: "Le même mot-clé qu'en SQL pour filtrer les lignes.",
      solution: `var pairs = nombres.Where(n => n % 2 == 0);`
    },
    quiz: [
      {
        question: "Quelle méthode LINQ transforme chaque élément d'une collection en une nouvelle forme (projection) ?",
        options: ["Where()", "Select()", "Any()", "Count()"],
        correctIndex: 1,
        explanation: "Select() projette chaque élément vers une nouvelle valeur, de la même façon que map() en JavaScript."
      },
      {
        question: "Que retourne généralement une méthode async qui renvoie un entier ?",
        options: ["int", "Future<int>", "Task<int>", "Promise<int>"],
        correctIndex: 2,
        explanation: "En C#, une méthode asynchrone retourne Task (si aucun résultat) ou Task<T> (pour un résultat de type T)."
      }
    ]
  }
];

const CSHARP_CHEATSHEET = [
  {
    title: "Variables & Interpolation",
    code: `int x = 42;
double pi = 3.14;
string? nom = null;
var msg = $"Salut {nom ?? "toi"} !";`
  },
  {
    title: "Switch Expression",
    code: `string jour = n switch
{
    1 => "Lundi",
    6 or 7 => "Week-end",
    _ => "Semaine"
};`
  },
  {
    title: "Collections (C# 12)",
    code: `List<int> nums = [1, 2, 3];
nums.Add(4);
Dictionary<string, int> map = new()
{
    ["a"] = 1, ["b"] = 2
};`
  },
  {
    title: "Record & Classe",
    code: `public record Produit(string Nom, decimal Prix);

public class Panier
{
    public List<Produit> Articles { get; } = [];
}`
  },
  {
    title: "LINQ Indispensable",
    code: `var top = items
    .Where(x => x.Actif)
    .OrderByDescending(x => x.Score)
    .Select(x => x.Nom)
    .FirstOrDefault();`
  },
  {
    title: "Async / Await",
    code: `async Task<int> CompterAsync()
{
    await Task.Delay(500);
    return 42;
}`
  }
];
