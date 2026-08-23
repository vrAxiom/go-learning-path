const CHAPTERS = [
  {
    id: 1,
    phase: 1,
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
        body: `Every Go program starts with a \`package\` declaration. The \`main\` package is the entry point for executables. You **import** packages such as fmt to use their functions.`,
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
    phase: 1,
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
| \`float64\` | \`3.14\` | 64-bit floating point |

Every type has a **zero value** until you assign something: 0, false, empty string, or nil.`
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
    phase: 1,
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
    phase: 1,
    title: "Functions",
    summary: "Define reusable functions, handle multiple return values, and use closures.",
    sections: [
      {
        heading: "Function Basics",
        body: `A **function** is a reusable block of code:

\`\`\`go
func greet(name string) string {
    return "Hello, " + name
}
\`\`\`

Go functions can return **multiple values** — a hallmark of the language (often a result plus an error, which may be nil on success):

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
    phase: 1,
    title: "Structs & Methods",
    summary: "Model data with structs and attach behavior with methods.",
    sections: [
      {
        heading: "Defining Structs",
        body: `A **struct** is a collection of named fields. Structs are **value types** — assigning copies the data.

\`\`\`go
type Person struct {
    Name string
    Age  int
}

p := Person{Name: "Alice", Age: 30}
p.City = "Berlin" // zero value for missing fields
\`\`\``,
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
    phase: 1,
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
    phase: 1,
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
  },
  {
    id: 8,
    phase: 2,
    title: "Interfaces",
    summary: "Define behavior with interfaces, satisfy them implicitly, and use the empty interface and type switches.",
    sections: [
      {
        heading: "What Is an Interface?",
        body: `An interface describes a set of methods. Any type that implements those methods satisfies the interface — there is no \`implements\` keyword.

\`\`\`go
type Speaker interface {
    Speak() string
}

type Dog struct{ Name string }

func (d Dog) Speak() string {
    return d.Name + " says woof"
}

var s Speaker = Dog{Name: "Rex"}
fmt.Println(s.Speak())
\`\`\``
      },
      {
        heading: "io.Reader and Small Interfaces",
        body: `Go favors small interfaces. \`io.Reader\` has a single method:

\`\`\`go
type Reader interface {
    Read(p []byte) (n int, err error)
}
\`\`\`

Functions that accept \`io.Reader\` work with files, network connections, strings (\`strings.NewReader\`), and more.`
      },
      {
        heading: "Type Assertions and Type Switches",
        body: `When you have an interface value, you can recover the concrete type:

\`\`\`go
dog, ok := s.(Dog)
if ok {
    fmt.Println(dog.Name)
}

switch v := s.(type) {
case Dog:
    fmt.Println("dog", v.Name)
default:
    fmt.Printf("other %T\\n", v)
}
\`\`\`

\`any\` (alias for \`interface{}\`) holds a value of any type.`
      }
    ],
    quiz: [
      {
        question: "How does a type satisfy an interface in Go?",
        options: [
          "By declaring implements Interface",
          "By implementing the interface's methods",
          "By embedding the interface type only",
          "By registering it in init()"
        ],
        answer: 1
      },
      {
        question: "What is any an alias for?",
        options: ["interface{}", "struct{}", "comparable", "error"],
        answer: 0
      },
      {
        question: "What does the comma-ok form of a type assertion return when the assertion fails?",
        options: [
          "It panics",
          "The zero value and ok == false",
          "nil only",
          "An error as the second value"
        ],
        answer: 1
      }
    ],
    exercises: [
      {
        title: "Shape Interface",
        prompt: "Define a Shape interface with Area() float64. Implement it on Circle (Radius float64) using math.Pi * r * r. Create a Circle with radius 2 and print its area.",
        starter: `package main

import (
    "fmt"
    "math"
)

// Define Shape, Circle, and Area

func main() {
    var s Shape = Circle{Radius: 2}
    fmt.Println(s.Area())
}`,
        hint: "type Shape interface { Area() float64 }; func (c Circle) Area() float64 { return math.Pi * c.Radius * c.Radius }",
        solution: `package main

import (
    "fmt"
    "math"
)

type Shape interface {
    Area() float64
}

type Circle struct {
    Radius float64
}

func (c Circle) Area() float64 {
    return math.Pi * c.Radius * c.Radius
}

func main() {
    var s Shape = Circle{Radius: 2}
    fmt.Println(s.Area())
}`
      },
      {
        title: "Stringer",
        prompt: "Give Person a String() string method so fmt.Println prints 'Name (age)'. fmt.Stringer is satisfied automatically.",
        starter: `package main

import "fmt"

type Person struct {
    Name string
    Age  int
}

// Add String method

func main() {
    fmt.Println(Person{Name: "Ada", Age: 36})
}`,
        hint: "func (p Person) String() string { return fmt.Sprintf(\"%s (%d)\", p.Name, p.Age) }",
        solution: `package main

import "fmt"

type Person struct {
    Name string
    Age  int
}

func (p Person) String() string {
    return fmt.Sprintf("%s (%d)", p.Name, p.Age)
}

func main() {
    fmt.Println(Person{Name: "Ada", Age: 36}) // Ada (36)
}`
      }
    ]
  },
  {
    id: 9,
    phase: 2,
    title: "Generics",
    summary: "Write type-parameterized functions and types with constraints like comparable.",
    sections: [
      {
        heading: "Type Parameters",
        body: `Generics let you write functions that work for many types without \`any\` and type assertions:

\`\`\`go
func Max[T ~int | ~float64](a, b T) T {
    if a > b {
        return a
    }
    return b
}

fmt.Println(Max(3, 9))
fmt.Println(Max(2.5, 1.1))
\`\`\`

The \`~\` prefix matches a type and any defined type with that underlying type.`
      },
      {
        heading: "Constraints",
        body: `Constraints limit which types are allowed. \`comparable\` is the constraint for types that support \`==\`:

\`\`\`go
func Contains[T comparable](list []T, target T) bool {
    for _, v := range list {
        if v == target {
            return true
        }
    }
    return false
}
\`\`\`

You can name a constraint as an interface of types:

\`\`\`go
type Number interface {
    ~int | ~int64 | ~float64
}
\`\`\``
      },
      {
        heading: "Generic Types",
        body: `Structs can have type parameters too:

\`\`\`go
type Stack[T any] struct {
    items []T
}

func (s *Stack[T]) Push(v T) { s.items = append(s.items, v) }

func (s *Stack[T]) Pop() (T, bool) {
    var zero T
    if len(s.items) == 0 {
        return zero, false
    }
    v := s.items[len(s.items)-1]
    s.items = s.items[:len(s.items)-1]
    return v, true
}
\`\`\``
      }
    ],
    quiz: [
      {
        question: "What does the constraint comparable allow?",
        options: [
          "Only numeric types",
          "Types that support == and !=",
          "Only structs",
          "Only pointers"
        ],
        answer: 1
      },
      {
        question: "What does ~int in a constraint mean?",
        options: [
          "Approximately int",
          "int and defined types whose underlying type is int",
          "A pointer to int",
          "An optional int"
        ],
        answer: 1
      },
      {
        question: "Which predeclared constraint accepts every type?",
        options: ["comparable", "any", "ordered", "numeric"],
        answer: 1
      }
    ],
    exercises: [
      {
        title: "Generic Min",
        prompt: "Write Min[T ~int | ~float64](a, b T) T that returns the smaller value. Print Min(4, 2) and Min(1.5, 3.0).",
        starter: `package main

import "fmt"

// Write Min here

func main() {
    fmt.Println(Min(4, 2))
    fmt.Println(Min(1.5, 3.0))
}`,
        hint: "func Min[T ~int | ~float64](a, b T) T { if a < b { return a }; return b }",
        solution: `package main

import "fmt"

func Min[T ~int | ~float64](a, b T) T {
    if a < b {
        return a
    }
    return b
}

func main() {
    fmt.Println(Min(4, 2))     // 2
    fmt.Println(Min(1.5, 3.0)) // 1.5
}`
      },
      {
        title: "Map Keys",
        prompt: "Write Keys[K comparable, V any](m map[K]V) []K that returns all keys. Print the keys of map[string]int{\"a\": 1, \"b\": 2} (order may vary).",
        starter: `package main

import "fmt"

// Write Keys here

func main() {
    m := map[string]int{"a": 1, "b": 2}
    fmt.Println(Keys(m))
}`,
        hint: "Allocate a slice, range over the map, append each key.",
        solution: `package main

import "fmt"

func Keys[K comparable, V any](m map[K]V) []K {
    keys := make([]K, 0, len(m))
    for k := range m {
        keys = append(keys, k)
    }
    return keys
}

func main() {
    m := map[string]int{"a": 1, "b": 2}
    fmt.Println(Keys(m))
}`
      }
    ]
  },
  {
    id: 10,
    phase: 2,
    title: "Packages & Modules",
    summary: "Organize code into packages, initialize modules with go.mod, and import third-party libraries.",
    sections: [
      {
        heading: "Modules",
        body: `A module is a versioned collection of packages. Create one with:

\`\`\`
go mod init github.com/you/myapp
\`\`\`

This writes \`go.mod\` with the module path and Go version. Add dependencies with \`go get\` and tidy unused ones with \`go mod tidy\`.`
      },
      {
        heading: "Packages and Visibility",
        body: `Every directory is a package. Files in the same folder share the same \`package\` name.

**Exported** names start with a capital letter and are visible to other packages. Unexported names stay private to the package.

\`\`\`go
package greet

func Hello(name string) string { // exported
    return prefix() + name
}

func prefix() string { // unexported
    return "Hello, "
}
\`\`\``
      },
      {
        heading: "Import Paths",
        body: `Imports use the module path plus the package directory:

\`\`\`go
import (
    "fmt"
    "github.com/you/myapp/greet"
)

fmt.Println(greet.Hello("Go"))
\`\`\`

The last element of the import path is the default package name unless the package declares otherwise.`
      }
    ],
    quiz: [
      {
        question: "Which command creates a new module (go.mod)?",
        options: ["go new", "go mod init", "go module", "go init"],
        answer: 1
      },
      {
        question: "Which name is exported to other packages?",
        options: ["hello", "Hello", "_Hello", "helloWorld"],
        answer: 1
      },
      {
        question: "What does go mod tidy do?",
        options: [
          "Formats all Go files",
          "Adds missing modules and removes unused ones from go.mod/go.sum",
          "Runs tests",
          "Builds a binary"
        ],
        answer: 1
      }
    ],
    exercises: [
      {
        title: "Exported Helper",
        prompt: "In a single file, write an exported function Double(n int) int in package main and print Double(21).",
        starter: `package main

import "fmt"

// Write Double

func main() {
    fmt.Println(Double(21))
}`,
        hint: "Capital D makes it exported. return n * 2",
        solution: `package main

import "fmt"

func Double(n int) int {
    return n * 2
}

func main() {
    fmt.Println(Double(21)) // 42
}`
      },
      {
        title: "Module Path Recall",
        prompt: "Write a program that prints a sample go.mod first line: 'module github.com/you/myapp'. This stands in for running go mod init.",
        starter: `package main

import "fmt"

func main() {
    // Print the module directive line
}`,
        hint: "fmt.Println(\"module github.com/you/myapp\")",
        solution: `package main

import "fmt"

func main() {
    fmt.Println("module github.com/you/myapp")
}`
      }
    ]
  },
  {
    id: 11,
    phase: 2,
    title: "Testing",
    summary: "Write table-driven tests, use subtests, and run the go test toolchain.",
    sections: [
      {
        heading: "Test Functions",
        body: `Put tests in files named \`*_test.go\`. A test is a function with this signature:

\`\`\`go
func TestSum(t *testing.T) {
    got := Sum(2, 3)
    if got != 5 {
        t.Errorf("Sum(2, 3) = %d; want 5", got)
    }
}
\`\`\`

Run them with \`go test\` or \`go test ./...\` for all packages.`
      },
      {
        heading: "Table-Driven Tests",
        body: `Go style prefers a slice of cases and a loop:

\`\`\`go
func TestMax(t *testing.T) {
    cases := []struct {
        a, b, want int
    }{
        {1, 2, 2},
        {5, 3, 5},
        {0, 0, 0},
    }
    for _, tc := range cases {
        got := Max(tc.a, tc.b)
        if got != tc.want {
            t.Errorf("Max(%d, %d) = %d; want %d", tc.a, tc.b, got, tc.want)
        }
    }
}
\`\`\``
      },
      {
        heading: "Subtests and Helpers",
        body: `\`t.Run\` names each case. \`t.Helper()\` marks helper functions so failures point at the caller:

\`\`\`go
t.Run("positive", func(t *testing.T) {
    if Max(-1, 4) != 4 {
        t.Fatal("expected 4")
    }
})
\`\`\`

\`t.Fatal\` stops the current test; \`t.Error\` records a failure and continues.`
      }
    ],
    quiz: [
      {
        question: "Where do Go tests live?",
        options: [
          "In test/ directories only",
          "In files named *_test.go",
          "In main.go",
          "In Makefile"
        ],
        answer: 1
      },
      {
        question: "What is the signature of a test function?",
        options: [
          "func TestXxx(t *testing.T)",
          "func Test(t Test)",
          "func testXxx()",
          "func MainTest()"
        ],
        answer: 0
      },
      {
        question: "How do t.Fatal and t.Error differ?",
        options: [
          "They are identical",
          "Fatal stops the current test; Error continues",
          "Error stops the package; Fatal continues",
          "Fatal is only for benchmarks"
        ],
        answer: 1
      }
    ],
    exercises: [
      {
        title: "Test Abs",
        prompt: "Implement Abs(n int) int and a TestAbs that checks Abs(-3) == 3 and Abs(4) == 4. In this app, put both in main so you can still run the file; in a real project TestAbs lives in abs_test.go.",
        starter: `package main

import (
    "fmt"
    "testing"
)

func Abs(n int) int {
    // implement
    return n
}

func TestAbs(t *testing.T) {
    // assert Abs(-3)==3 and Abs(4)==4
}

func main() {
    t := &testing.T{}
    TestAbs(t)
    if t.Failed() {
        fmt.Println("FAIL")
        return
    }
    fmt.Println("PASS")
}`,
        hint: "if n < 0 { return -n }; in TestAbs use t.Errorf on mismatch",
        solution: `package main

import (
    "fmt"
    "testing"
)

func Abs(n int) int {
    if n < 0 {
        return -n
    }
    return n
}

func TestAbs(t *testing.T) {
    if Abs(-3) != 3 {
        t.Errorf("Abs(-3) = %d; want 3", Abs(-3))
    }
    if Abs(4) != 4 {
        t.Errorf("Abs(4) = %d; want 4", Abs(4))
    }
}

func main() {
    t := &testing.T{}
    TestAbs(t)
    if t.Failed() {
        fmt.Println("FAIL")
        return
    }
    fmt.Println("PASS")
}`
      },
      {
        title: "Table-Driven Prefix",
        prompt: "Write HasPrefix(s, pre string) bool. In TestHasPrefix, loop over cases: (\"gopher\", \"go\", true) and (\"gopher\", \"py\", false).",
        starter: `package main

import (
    "fmt"
    "strings"
    "testing"
)

func HasPrefix(s, pre string) bool {
    return strings.HasPrefix(s, pre)
}

func TestHasPrefix(t *testing.T) {
    // table-driven cases
}

func main() {
    t := &testing.T{}
    TestHasPrefix(t)
    if t.Failed() {
        fmt.Println("FAIL")
        return
    }
    fmt.Println("PASS")
}`,
        hint: "cases := []struct{ s, pre string; want bool }{...}; for _, tc := range cases { if HasPrefix(tc.s, tc.pre) != tc.want { t.Errorf(...) } }",
        solution: `package main

import (
    "fmt"
    "strings"
    "testing"
)

func HasPrefix(s, pre string) bool {
    return strings.HasPrefix(s, pre)
}

func TestHasPrefix(t *testing.T) {
    cases := []struct {
        s, pre string
        want   bool
    }{
        {"gopher", "go", true},
        {"gopher", "py", false},
    }
    for _, tc := range cases {
        if got := HasPrefix(tc.s, tc.pre); got != tc.want {
            t.Errorf("HasPrefix(%q, %q) = %v; want %v", tc.s, tc.pre, got, tc.want)
        }
    }
}

func main() {
    t := &testing.T{}
    TestHasPrefix(t)
    if t.Failed() {
        fmt.Println("FAIL")
        return
    }
    fmt.Println("PASS")
}`
      }
    ]
  },
  {
    id: 12,
    phase: 2,
    title: "Context",
    summary: "Propagate cancellation, deadlines, and request-scoped values with context.Context.",
    sections: [
      {
        heading: "Why Context?",
        body: `\`context.Context\` carries deadlines, cancellation signals, and request-scoped data across API boundaries and goroutines. Incoming requests in servers should create a Context; outgoing calls should accept one.

The empty parent is \`context.Background()\`. Tests and main often start there.`
      },
      {
        heading: "Cancel and Timeout",
        body: `\`\`\`go
ctx, cancel := context.WithCancel(context.Background())
defer cancel()

ctx, cancel = context.WithTimeout(context.Background(), 2*time.Second)
defer cancel()

select {
case <-ctx.Done():
    fmt.Println(ctx.Err()) // context.Canceled or context.DeadlineExceeded
case result := <-work:
    fmt.Println(result)
}
\`\`\`

Always call the cancel function to release resources, even after a timeout fires.`
      },
      {
        heading: "Derived Contexts",
        body: `Child contexts inherit cancellation from their parent. When the parent is canceled, children are canceled too.

\`ctx.Value(key)\` stores request-scoped values — use it sparingly (typically for trace IDs), not as an optional-parameter bag. Keys should be unexported custom types to avoid collisions.`
      }
    ],
    quiz: [
      {
        question: "Which function returns a non-nil, empty Context used as a root?",
        options: ["context.TODO()", "context.Background()", "context.New()", "context.Root()"],
        answer: 1
      },
      {
        question: "What should you always do with the cancel function from WithCancel/WithTimeout?",
        options: [
          "Ignore it",
          "Call it (typically with defer) to release resources",
          "Pass it to other packages instead of ctx",
          "Store it in context.Value"
        ],
        answer: 1
      },
      {
        question: "When a parent context is canceled, child contexts are:",
        options: [
          "Unaffected",
          "Also canceled",
          "Restarted",
          "Converted to Background"
        ],
        answer: 1
      }
    ],
    exercises: [
      {
        title: "Timeout Message",
        prompt: "Create a context that times out immediately (0 delay), wait on ctx.Done(), and print ctx.Err().",
        starter: `package main

import (
    "context"
    "fmt"
    "time"
)

func main() {
    ctx, cancel := context.WithTimeout(context.Background(), 0)
    defer cancel()
    // Wait for Done, then print Err
    _ = time.Second
}`,
        hint: "<-ctx.Done(); fmt.Println(ctx.Err())",
        solution: `package main

import (
    "context"
    "fmt"
)

func main() {
    ctx, cancel := context.WithTimeout(context.Background(), 0)
    defer cancel()
    <-ctx.Done()
    fmt.Println(ctx.Err()) // context deadline exceeded
}`
      },
      {
        title: "Cancel a Worker",
        prompt: "Start a goroutine that loops until ctx.Done(), then prints 'stopped'. Cancel the context from main and wait via a done channel.",
        starter: `package main

import (
    "context"
    "fmt"
)

func main() {
    ctx, cancel := context.WithCancel(context.Background())
    done := make(chan struct{})
    // Start worker, cancel, wait
    _ = cancel
    _ = ctx
    _ = done
}`,
        hint: "go func() { defer close(done); <-ctx.Done(); fmt.Println(\"stopped\") }(); cancel(); <-done",
        solution: `package main

import (
    "context"
    "fmt"
)

func main() {
    ctx, cancel := context.WithCancel(context.Background())
    done := make(chan struct{})
    go func() {
        defer close(done)
        <-ctx.Done()
        fmt.Println("stopped")
    }()
    cancel()
    <-done
}`
      }
    ]
  },
  {
    id: 13,
    phase: 2,
    title: "HTTP Servers & Clients",
    summary: "Serve HTTP with net/http, register handlers, and make client requests.",
    sections: [
      {
        heading: "A Minimal Server",
        body: `\`\`\`go
http.HandleFunc("/hello", func(w http.ResponseWriter, r *http.Request) {
    fmt.Fprintln(w, "hello")
})
log.Fatal(http.ListenAndServe(":8080", nil))
\`\`\`

\`http.ResponseWriter\` writes the response. \`*http.Request\` holds method, URL, headers, and body.`
      },
      {
        heading: "ServeMux and Methods",
        body: `Go 1.22+ ServeMux patterns can include a method and path:

\`\`\`go
mux := http.NewServeMux()
mux.HandleFunc("GET /items/{id}", func(w http.ResponseWriter, r *http.Request) {
    id := r.PathValue("id")
    fmt.Fprintln(w, id)
})
http.ListenAndServe(":8080", mux)
\`\`\`

Prefer an explicit mux over the global DefaultServeMux in libraries.`
      },
      {
        heading: "The Client",
        body: `\`\`\`go
resp, err := http.Get("https://example.com")
if err != nil {
    log.Fatal(err)
}
defer resp.Body.Close()
body, err := io.ReadAll(resp.Body)
\`\`\`

Use \`http.Client\` with a timeout for production:

\`\`\`go
client := &http.Client{Timeout: 10 * time.Second}
req, _ := http.NewRequestWithContext(ctx, http.MethodGet, url, nil)
resp, err := client.Do(req)
\`\`\``
      }
    ],
    quiz: [
      {
        question: "Which function starts an HTTP server on a TCP address?",
        options: ["http.ListenAndServe", "http.Start", "net.ListenHTTP", "http.Run"],
        answer: 0
      },
      {
        question: "What should you do with resp.Body after http.Get?",
        options: [
          "Nothing",
          "Close it (typically defer resp.Body.Close())",
          "Only close on error",
          "Pass it to http.Handle"
        ],
        answer: 1
      },
      {
        question: "Why set http.Client.Timeout?",
        options: [
          "It is required by the compiler",
          "To avoid hanging forever on a slow or stuck request",
          "To enable HTTP/2",
          "To set the listen port"
        ],
        answer: 1
      }
    ],
    exercises: [
      {
        title: "Handler Function",
        prompt: "Write hello(w http.ResponseWriter, r *http.Request) that writes 'ok'. Call it with httptest to print the body (or write 'ok' via a buffer to simulate).",
        starter: `package main

import (
    "fmt"
    "net/http"
    "net/http/httptest"
)

func hello(w http.ResponseWriter, r *http.Request) {
    // write "ok"
}

func main() {
    rec := httptest.NewRecorder()
    req := httptest.NewRequest(http.MethodGet, "/", nil)
    hello(rec, req)
    fmt.Print(rec.Body.String())
}`,
        hint: "fmt.Fprint(w, \"ok\")",
        solution: `package main

import (
    "fmt"
    "net/http"
    "net/http/httptest"
)

func hello(w http.ResponseWriter, r *http.Request) {
    fmt.Fprint(w, "ok")
}

func main() {
    rec := httptest.NewRecorder()
    req := httptest.NewRequest(http.MethodGet, "/", nil)
    hello(rec, req)
    fmt.Print(rec.Body.String()) // ok
}`
      },
      {
        title: "Path Echo",
        prompt: "Write a handler that writes r.URL.Path. Test it with httptest.NewRequest GET /alpha.",
        starter: `package main

import (
    "fmt"
    "net/http"
    "net/http/httptest"
)

func echoPath(w http.ResponseWriter, r *http.Request) {
    // write the path
}

func main() {
    rec := httptest.NewRecorder()
    req := httptest.NewRequest(http.MethodGet, "/alpha", nil)
    echoPath(rec, req)
    fmt.Print(rec.Body.String())
}`,
        hint: "fmt.Fprint(w, r.URL.Path)",
        solution: `package main

import (
    "fmt"
    "net/http"
    "net/http/httptest"
)

func echoPath(w http.ResponseWriter, r *http.Request) {
    fmt.Fprint(w, r.URL.Path)
}

func main() {
    rec := httptest.NewRecorder()
    req := httptest.NewRequest(http.MethodGet, "/alpha", nil)
    echoPath(rec, req)
    fmt.Print(rec.Body.String()) // /alpha
}`
      }
    ]
  },
  {
    id: 14,
    phase: 2,
    title: "JSON, Files & Encoding",
    summary: "Encode and decode JSON, use struct tags, and read and write files.",
    sections: [
      {
        heading: "JSON Struct Tags",
        body: `\`encoding/json\` maps struct fields to JSON object keys. Tags control names:

\`\`\`go
type User struct {
    Name string \`json:"name"\`
    Age  int    \`json:"age"\`
    Secret string \`json:"-"\`
}

b, err := json.Marshal(User{Name: "Ada", Age: 36})
// {"name":"Ada","age":36}
\`\`\`

\`json.Unmarshal\` fills a pointer to a struct from bytes.`
      },
      {
        heading: "Streaming Encoder",
        body: `For large values or http.ResponseWriter, use \`json.NewEncoder(w).Encode(v)\` instead of Marshal + Write.

\`json.NewDecoder(r).Decode(&v)\` reads from an \`io.Reader\` (a file or request body).`
      },
      {
        heading: "Files",
        body: `\`\`\`go
err := os.WriteFile("out.txt", []byte("hello"), 0644)
data, err := os.ReadFile("out.txt")
\`\`\`

For more control, \`os.Open\` / \`os.Create\` return files that implement \`io.Reader\` and \`io.Writer\`. Always check errors and close files you open (or use WriteFile/ReadFile for small files).`
      }
    ],
    quiz: [
      {
        question: "Which tag omits a field from JSON?",
        options: ["json:\"omit\"", "json:\"-\"", "json:\"skip\"", "json:\"false\""],
        answer: 1
      },
      {
        question: "What does json.Unmarshal require as its second argument?",
        options: [
          "A struct value",
          "A pointer to the value to fill",
          "A map only",
          "An io.Writer"
        ],
        answer: 1
      },
      {
        question: "Which pair writes and reads a whole small file?",
        options: [
          "fmt.Print / fmt.Scan",
          "os.WriteFile / os.ReadFile",
          "json.Marshal / json.Unmarshal only",
          "http.Get / http.Post"
        ],
        answer: 1
      }
    ],
    exercises: [
      {
        title: "Marshal User",
        prompt: "Define User with Name string tagged json:\"name\". Marshal User{Name: \"Go\"} and print the JSON string.",
        starter: `package main

import (
    "encoding/json"
    "fmt"
)

type User struct {
    Name string \`json:"name"\`
}

func main() {
    // Marshal and print
}`,
        hint: "b, _ := json.Marshal(User{Name: \"Go\"}); fmt.Println(string(b))",
        solution: `package main

import (
    "encoding/json"
    "fmt"
)

type User struct {
    Name string \`json:"name"\`
}

func main() {
    b, err := json.Marshal(User{Name: "Go"})
    if err != nil {
        panic(err)
    }
    fmt.Println(string(b)) // {"name":"Go"}
}`
      },
      {
        title: "Unmarshal Count",
        prompt: "Unmarshal the JSON {\"n\": 7} into a struct with field N int tagged json:\"n\" and print N.",
        starter: `package main

import (
    "encoding/json"
    "fmt"
)

func main() {
    data := []byte("{\\"n\\": 7}")
    // Unmarshal into a struct and print N
}`,
        hint: "var out struct { N int `json:\"n\"` }; json.Unmarshal(data, &out); fmt.Println(out.N)",
        solution: `package main

import (
    "encoding/json"
    "fmt"
)

func main() {
    data := []byte("{\\"n\\": 7}")
    var out struct {
        N int \`json:"n"\`
    }
    if err := json.Unmarshal(data, &out); err != nil {
        panic(err)
    }
    fmt.Println(out.N) // 7
}`
      }
    ]
  }
];

const PHASES = [
  { id: 1, title: "Foundations", label: "Phase 1" },
  { id: 2, title: "Advanced Topics", label: "Phase 2" }
];

const PASS_THRESHOLD = 0.7;
