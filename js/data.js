const CHAPTERS = [
  {
    id: 1,
    title: "Getting Started with Go",
    summary: "Install Go, understand the toolchain, and write your first program.",
    sections: [
      {
        heading: "Why Go?",
        body: `Go (or Golang) is a statically typed, compiled language designed at Google for building reliable, efficient software. It combines the ease of dynamic languages with the performance of compiled languages.

Key strengths:
- **Fast compilation** — edit-run cycles feel instant
- **Built-in concurrency** — goroutines and channels are first-class
- **Simple syntax** — small language spec, easy to learn
- **Strong standard library** — batteries included for networking, I/O, and more`
      },
      {
        heading: "Your First Program",
        body: `Every Go program starts with a \`package\` declaration. The \`main\` package is the entry point for executables.`,
        code: `package main

import "fmt"

func main() {
    fmt.Println("Hello, Go!")
}`
      },
      {
        heading: "Running Go Code",
        body: `Save your file as \`main.go\`, then run it directly without compiling:

\`\`\`
go run main.go
\`\`\`

To build a standalone binary:

\`\`\`
go build -o myapp main.go
./myapp
\`\`\``
      }
    ],
    quiz: [
      {
        question: "Which package declaration makes a Go file an executable?",
        options: ["package app", "package main", "package exec", "package go"],
        answer: 1
      },
      {
        question: "Which command runs a Go file without creating a binary?",
        options: ["go exec", "go start", "go run", "go launch"],
        answer: 2
      },
      {
        question: "Which package is used for formatted I/O like Println?",
        options: ["io", "os", "fmt", "print"],
        answer: 2
      }
    ],
    exercises: [
      {
        title: "Hello, Your Name",
        prompt: "Write a program that prints 'Hello, <your name>!' using fmt.Println.",
        starter: `package main

import "fmt"

func main() {
    // Your code here
}`,
        hint: "Pass a string literal to fmt.Println, e.g. fmt.Println(\"Hello, Alice!\")",
        solution: `package main

import "fmt"

func main() {
    fmt.Println("Hello, Alice!")
}`
      },
      {
        title: "Two Lines of Output",
        prompt: "Print two separate lines: a greeting and the current year on the next line.",
        starter: `package main

import "fmt"

func main() {
    // Print "Welcome to Go!"
    // Print "Year: 2026"
}`,
        hint: "Call fmt.Println twice — once per line.",
        solution: `package main

import "fmt"

func main() {
    fmt.Println("Welcome to Go!")
    fmt.Println("Year: 2026")
}`
      }
    ]
  },
  {
    id: 2,
    title: "Variables & Types",
    summary: "Learn how Go declares variables, infers types, and handles basic data.",
    sections: [
      {
        heading: "Declaring Variables",
        body: `Go offers several ways to declare variables:

\`\`\`go
var name string = "Go"   // explicit type
var age = 13             // type inferred
city := "Zurich"         // short declaration (inside functions)
\`\`\`

Short declaration (\`:=\`) is the most common inside functions.`
      },
      {
        heading: "Basic Types",
        body: `| Type | Example | Description |
|------|---------|-------------|
| \`bool\` | \`true\` | true or false |
| \`string\` | \`"hello"\` | UTF-8 text |
| \`int\` | \`42\` | platform-sized integer |
| \`float64\` | \`3.14\` | 64-bit floating point |`
      },
      {
        heading: "Constants",
        body: `Constants are declared with \`const\` and cannot be reassigned:

\`\`\`go
const Pi = 3.14159
const Greeting = "Hello"
\`\`\`

You can group constants:

\`\`\`go
const (
    StatusOK    = 200
    StatusError = 500
)
\`\`\``
      }
    ],
    quiz: [
      {
        question: "Which operator declares and initializes a variable inside a function?",
        options: ["=", ":=", "==", "->"],
        answer: 1
      },
      {
        question: "What is the zero value of an int in Go?",
        options: ["nil", "undefined", "0", "-1"],
        answer: 2
      },
      {
        question: "Which keyword declares a compile-time constant?",
        options: ["let", "final", "const", "static"],
        answer: 2
      },
      {
        question: "What type does Go infer for x := 3.14?",
        options: ["float32", "float64", "decimal", "number"],
        answer: 1
      }
    ],
    exercises: [
      {
        title: "Swap Two Variables",
        prompt: "Declare two int variables a and b, assign them 10 and 20, then swap their values and print both.",
        starter: `package main

import "fmt"

func main() {
    a := 10
    b := 20
    // Swap a and b, then print them
}`,
        hint: "Use a temporary variable: tmp := a; a = b; b = tmp",
        solution: `package main

import "fmt"

func main() {
    a := 10
    b := 20
    tmp := a
    a = b
    b = tmp
    fmt.Println(a, b) // 20 10
}`
      },
      {
        title: "Temperature Converter",
        prompt: "Convert 100°C to Fahrenheit using the formula F = C*9/5 + 32 and print the result.",
        starter: `package main

import "fmt"

func main() {
    celsius := 100.0
    // Calculate and print fahrenheit
}`,
        hint: "Use float64 for the calculation: fahrenheit := celsius*9/5 + 32",
        solution: `package main

import "fmt"

func main() {
    celsius := 100.0
    fahrenheit := celsius*9/5 + 32
    fmt.Println(fahrenheit) // 212
}`
      }
    ]
  },
  {
    id: 3,
    title: "Control Flow",
    summary: "Master if/else, for loops, and switch statements in Go.",
    sections: [
      {
        heading: "If Statements",
        body: `Go's \`if\` can include an initialization statement:

\`\`\`go
if n := len(items); n == 0 {
    fmt.Println("empty")
} else {
    fmt.Println(n, "items")
}
\`\`\`

Braces are required — no single-line if without braces.`
      },
      {
        heading: "For Loops",
        body: `Go has one loop keyword: \`for\`. It covers classic, while-style, and infinite loops:

\`\`\`go
// Classic
for i := 0; i < 5; i++ { fmt.Println(i) }

// While-style
for count < 10 { count++ }

// Range over a slice
for i, val := range nums { fmt.Println(i, val) }
\`\`\``
      },
      {
        heading: "Switch",
        body: `\`switch\` in Go doesn't fall through by default:

\`\`\`go
switch day {
case "Mon":
    fmt.Println("Start of week")
case "Fri":
    fmt.Println("Almost weekend")
default:
    fmt.Println("Midweek")
}
\`\`\`

Tagless switch can replace if-else chains:

\`\`\`go
switch {
case score >= 90:
    grade = "A"
case score >= 80:
    grade = "B"
default:
    grade = "C"
}
\`\`\``
      }
    ],
    quiz: [
      {
        question: "How many loop keywords does Go have?",
        options: ["3 (for, while, do)", "2 (for, range)", "1 (for)", "4"],
        answer: 2
      },
      {
        question: "Does Go's switch fall through to the next case by default?",
        options: ["Yes, always", "No, unless fallthrough is used", "Only for strings", "Only in main package"],
        answer: 1
      },
      {
        question: "What does 'for i, v := range slice' give you?",
        options: ["Only values", "Index and value", "Only index", "A copy of the slice"],
        answer: 1
      }
    ],
    exercises: [
      {
        title: "FizzBuzz",
        prompt: "Print numbers 1–15. For multiples of 3 print 'Fizz', multiples of 5 print 'Buzz', and multiples of both print 'FizzBuzz'.",
        starter: `package main

import "fmt"

func main() {
    for i := 1; i <= 15; i++ {
        // Your logic here
    }
}`,
        hint: "Check i%15 == 0 first, then i%3 and i%5 separately.",
        solution: `package main

import "fmt"

func main() {
    for i := 1; i <= 15; i++ {
        switch {
        case i%15 == 0:
            fmt.Println("FizzBuzz")
        case i%3 == 0:
            fmt.Println("Fizz")
        case i%5 == 0:
            fmt.Println("Buzz")
        default:
            fmt.Println(i)
        }
    }
}`
      },
      {
        title: "Sum of Slice",
        prompt: "Given a slice of ints, compute and print the sum using a for-range loop.",
        starter: `package main

import "fmt"

func main() {
    nums := []int{3, 7, 2, 9, 4}
    // Compute sum and print it
}`,
        hint: "Declare sum := 0, then for _, n := range nums { sum += n }",
        solution: `package main

import "fmt"

func main() {
    nums := []int{3, 7, 2, 9, 4}
    sum := 0
    for _, n := range nums {
        sum += n
    }
    fmt.Println(sum) // 25
}`
      }
    ]
  },
  {
    id: 4,
    title: "Functions",
    summary: "Define reusable functions, handle multiple return values, and use closures.",
    sections: [
      {
        heading: "Function Basics",
        body: `\`\`\`go
func greet(name string) string {
    return "Hello, " + name
}
\`\`\`

Go functions can return multiple values — a hallmark of the language:

\`\`\`go
func divide(a, b float64) (float64, error) {
    if b == 0 {
        return 0, fmt.Errorf("division by zero")
    }
    return a / b, nil
}
\`\`\``
      },
      {
        heading: "Named Return Values",
        body: `Return values can be named in the signature:

\`\`\`go
func rectangleStats(w, h float64) (area, perimeter float64) {
    area = w * h
    perimeter = 2 * (w + h)
    return // naked return
}
\`\`\`

Named returns act as variables in the function body.`
      },
      {
        heading: "Closures",
        body: `Functions can close over variables from their enclosing scope:

\`\`\`go
func counter() func() int {
    n := 0
    return func() int {
        n++
        return n
    }
}

next := counter()
fmt.Println(next()) // 1
fmt.Println(next()) // 2
\`\`\``
      }
    ],
    quiz: [
      {
        question: "Can Go functions return more than one value?",
        options: ["No", "Yes", "Only in main package", "Only with generics"],
        answer: 1
      },
      {
        question: "What is a 'naked return' in Go?",
        options: [
          "Returning without a type",
          "Using return without specifying values when return values are named",
          "Returning nil",
          "A function with no body"
        ],
        answer: 1
      },
      {
        question: "What does a closure capture?",
        options: [
          "Only global variables",
          "Variables from its enclosing scope",
          "Only constants",
          "Nothing — closures don't exist in Go"
        ],
        answer: 1
      }
    ],
    exercises: [
      {
        title: "Max of Two",
        prompt: "Write a function max(a, b int) int that returns the larger value. Call it from main and print the result.",
        starter: `package main

import "fmt"

// Write max function here

func main() {
    fmt.Println(max(14, 9))
}`,
        hint: "if a > b { return a }; return b",
        solution: `package main

import "fmt"

func max(a, b int) int {
    if a > b {
        return a
    }
    return b
}

func main() {
    fmt.Println(max(14, 9)) // 14
}`
      },
      {
        title: "Fibonacci Generator",
        prompt: "Write a closure fib() that returns a function; each call returns the next Fibonacci number starting from 0, 1, 1, 2, 3...",
        starter: `package main

import "fmt"

// Write fib closure here

func main() {
    next := fib()
    for i := 0; i < 8; i++ {
        fmt.Print(next(), " ")
    }
}`,
        hint: "Keep two variables a, b in the outer function. Each call returns a and updates a, b = b, a+b.",
        solution: `package main

import "fmt"

func fib() func() int {
    a, b := 0, 1
    return func() int {
        result := a
        a, b = b, a+b
        return result
    }
}

func main() {
    next := fib()
    for i := 0; i < 8; i++ {
        fmt.Print(next(), " ") // 0 1 1 2 3 5 8 13
    }
}`
      }
    ]
  },
  {
    id: 5,
    title: "Structs & Methods",
    summary: "Model data with structs and attach behavior with methods.",
    sections: [
      {
        heading: "Defining Structs",
        body: `\`\`\`go
type Person struct {
    Name string
    Age  int
}

p := Person{Name: "Alice", Age: 30}
p.City = "Berlin" // zero value for missing fields
\`\`\`

Structs are value types — assigning copies the data.`
      },
      {
        heading: "Methods",
        body: `Attach functions to types with a receiver:

\`\`\`go
func (p Person) Greet() string {
    return "Hi, I'm " + p.Name
}

// Pointer receiver — can modify the struct
func (p *Person) HaveBirthday() {
    p.Age++
}
\`\`\`

Use pointer receivers when the method needs to mutate the receiver or the struct is large.`
      },
      {
        heading: "Embedding",
        body: `Go supports composition over inheritance via embedding:

\`\`\`go
type Employee struct {
    Person        // embedded — fields promoted
    EmployeeID int
}

e := Employee{Person: Person{Name: "Bob"}, EmployeeID: 42}
fmt.Println(e.Name) // "Bob" — promoted field
\`\`\``
      }
    ],
    quiz: [
      {
        question: "Are Go structs passed by value or reference by default?",
        options: ["Reference", "Value (copied)", "Pointer", "Depends on size"],
        answer: 1
      },
      {
        question: "When should you use a pointer receiver?",
        options: [
          "Always",
          "When the method needs to modify the receiver",
          "Never",
          "Only for interfaces"
        ],
        answer: 1
      },
      {
        question: "What does embedding a struct achieve?",
        options: [
          "Inheritance like Java",
          "Field promotion — embedded fields are accessible on the outer type",
          "Multiple inheritance",
          "Nothing — it's just syntax sugar for comments"
        ],
        answer: 1
      }
    ],
    exercises: [
      {
        title: "Rectangle Area",
        prompt: "Define a Rectangle struct with Width and Height fields. Add a method Area() float64. Create a rectangle 4×5 and print its area.",
        starter: `package main

import "fmt"

// Define Rectangle and Area method

func main() {
    r := Rectangle{Width: 4, Height: 5}
    fmt.Println(r.Area())
}`,
        hint: "func (r Rectangle) Area() float64 { return r.Width * r.Height }",
        solution: `package main

import "fmt"

type Rectangle struct {
    Width, Height float64
}

func (r Rectangle) Area() float64 {
    return r.Width * r.Height
}

func main() {
    r := Rectangle{Width: 4, Height: 5}
    fmt.Println(r.Area()) // 20
}`
      },
      {
        title: "Bank Account",
        prompt: "Create an Account struct with Balance float64. Add Deposit(amount float64) and Withdraw(amount float64) pointer-receiver methods. Start with $100, deposit $50, withdraw $30, print balance.",
        starter: `package main

import "fmt"

// Define Account and methods

func main() {
    acc := Account{Balance: 100}
    acc.Deposit(50)
    acc.Withdraw(30)
    fmt.Println(acc.Balance)
}`,
        hint: "Use pointer receivers: func (a *Account) Deposit(amount float64) { a.Balance += amount }",
        solution: `package main

import "fmt"

type Account struct {
    Balance float64
}

func (a *Account) Deposit(amount float64) {
    a.Balance += amount
}

func (a *Account) Withdraw(amount float64) {
    a.Balance -= amount
}

func main() {
    acc := Account{Balance: 100}
    acc.Deposit(50)
    acc.Withdraw(30)
    fmt.Println(acc.Balance) // 120
}`
      }
    ]
  },
  {
    id: 6,
    title: "Error Handling",
    summary: "Handle errors idiomatically with Go's explicit error values.",
    sections: [
      {
        heading: "The error Interface",
        body: `Errors in Go are values, not exceptions:

\`\`\`go
result, err := doSomething()
if err != nil {
    return err
}
\`\`\`

The \`error\` interface has one method: \`Error() string\`.`
      },
      {
        heading: "Creating Errors",
        body: `\`\`\`go
import "errors"
import "fmt"

// Static error
var ErrNotFound = errors.New("not found")

// Formatted error
return fmt.Errorf("parse %q: %w", input, ErrNotFound)
\`\`\`

\`%w\` wraps an error so callers can use \`errors.Is\` and \`errors.As\`.`
      },
      {
        heading: "Defer, Panic, Recover",
        body: `\`defer\` schedules a function call for when the surrounding function returns:

\`\`\`go
f, err := os.Open("file.txt")
if err != nil { return err }
defer f.Close() // runs when function exits
\`\`\`

\`panic\` stops normal execution; \`recover\` catches panics inside deferred functions. Use panic only for truly unrecoverable situations.`
      }
    ],
    quiz: [
      {
        question: "How do Go functions typically signal failure?",
        options: [
          "Throwing exceptions",
          "Returning an error as the last value",
          "Setting a global errno",
          "Printing to stderr"
        ],
        answer: 1
      },
      {
        question: "What does defer do?",
        options: [
          "Runs immediately",
          "Schedules a call for when the function returns",
          "Creates a goroutine",
          "Skips error checking"
        ],
        answer: 1
      },
      {
        question: "What does %w in fmt.Errorf enable?",
        options: [
          "Wide strings",
          "Error wrapping for errors.Is/As",
          "Warning level logs",
          "Web socket errors"
        ],
        answer: 1
      }
    ],
    exercises: [
      {
        title: "Safe Division",
        prompt: "Write safeDiv(a, b float64) (float64, error) that returns an error if b is 0. Call it from main with (10, 0) and handle the error.",
        starter: `package main

import (
    "errors"
    "fmt"
)

// Write safeDiv here

func main() {
    _, err := safeDiv(10, 0)
    if err != nil {
        fmt.Println("Error:", err)
    }
}`,
        hint: "if b == 0 { return 0, errors.New(\"division by zero\") }",
        solution: `package main

import (
    "errors"
    "fmt"
)

func safeDiv(a, b float64) (float64, error) {
    if b == 0 {
        return 0, errors.New("division by zero")
    }
    return a / b, nil
}

func main() {
    _, err := safeDiv(10, 0)
    if err != nil {
        fmt.Println("Error:", err)
    }
}`
      },
      {
        title: "Defer Cleanup",
        prompt: "Write a function process() that uses defer to print 'cleanup done' after printing 'processing'. Call process from main.",
        starter: `package main

import "fmt"

// Write process with defer

func main() {
    process()
}`,
        hint: "defer fmt.Println(\"cleanup done\") at the start of process, then fmt.Println(\"processing\")",
        solution: `package main

import "fmt"

func process() {
    defer fmt.Println("cleanup done")
    fmt.Println("processing")
}

func main() {
    process()
    // Output:
    // processing
    // cleanup done
}`
      }
    ]
  },
  {
    id: 7,
    title: "Concurrency Basics",
    summary: "Run concurrent tasks with goroutines and coordinate with channels.",
    sections: [
      {
        heading: "Goroutines",
        body: `A goroutine is a lightweight thread managed by the Go runtime:

\`\`\`go
go fetchData()   // runs concurrently
go fmt.Println("async")
\`\`\`

Goroutines are cheap — you can run thousands of them.`
      },
      {
        heading: "Channels",
        body: `Channels pass data between goroutines:

\`\`\`go
ch := make(chan string)

go func() {
    ch <- "result"  // send
}()

msg := <-ch         // receive
\`\`\`

Buffered channels have capacity:

\`\`\`go
ch := make(chan int, 3) // buffer of 3
\`\`\``
      },
      {
        heading: "Select",
        body: `\`select\` waits on multiple channel operations:

\`\`\`go
select {
case msg := <-ch1:
    fmt.Println("from ch1:", msg)
case msg := <-ch2:
    fmt.Println("from ch2:", msg)
case <-time.After(1 * time.Second):
    fmt.Println("timeout")
}
\`\`\`

This is Go's way of multiplexing concurrent I/O.`
      }
    ],
    quiz: [
      {
        question: "How do you start a goroutine?",
        options: ["thread(fetchData)", "async fetchData()", "go fetchData()", "spawn fetchData()"],
        answer: 2
      },
      {
        question: "What does make(chan int, 5) create?",
        options: [
          "An unbuffered channel",
          "A buffered channel with capacity 5",
          "A slice of 5 ints",
          "A mutex"
        ],
        answer: 1
      },
      {
        question: "What is select used for?",
        options: [
          "SQL queries",
          "Choosing between multiple channel operations",
          "Type switching",
          "Package imports"
        ],
        answer: 1
      },
      {
        question: "What happens if you send on an unbuffered channel with no receiver?",
        options: [
          "The value is dropped",
          "The send blocks until a receiver is ready",
          "A panic occurs immediately",
          "The channel auto-buffers"
        ],
        answer: 1
      }
    ],
    exercises: [
      {
        title: "Hello Goroutine",
        prompt: "Launch a goroutine that prints 'Hello from goroutine!' and use a channel to wait for it to finish before main exits.",
        starter: `package main

import "fmt"

func main() {
    done := make(chan struct{})
    // Launch goroutine, signal done, then wait
}`,
        hint: "go func() { fmt.Println(...); close(done) }(); <-done",
        solution: `package main

import "fmt"

func main() {
    done := make(chan struct{})
    go func() {
        fmt.Println("Hello from goroutine!")
        close(done)
    }()
    <-done
}`
      },
      {
        title: "Sum Workers",
        prompt: "Split a slice into two halves. Sum each half in a separate goroutine and combine the results via a channel.",
        starter: `package main

import "fmt"

func sum(nums []int) int {
    total := 0
    for _, n := range nums {
        total += n
    }
    return total
}

func main() {
    nums := []int{1, 2, 3, 4, 5, 6, 7, 8}
    // Split, sum in goroutines, print combined result
}`,
        hint: "ch := make(chan int, 2); go func() { ch <- sum(nums[:4]) }(); go func() { ch <- sum(nums[4:]) }(); total := <-ch + <-ch",
        solution: `package main

import "fmt"

func sum(nums []int) int {
    total := 0
    for _, n := range nums {
        total += n
    }
    return total
}

func main() {
    nums := []int{1, 2, 3, 4, 5, 6, 7, 8}
    ch := make(chan int, 2)
    go func() { ch <- sum(nums[:4]) }()
    go func() { ch <- sum(nums[4:]) }()
    fmt.Println(<-ch + <-ch) // 36
}`
      }
    ]
  }
];

const PASS_THRESHOLD = 0.7;
