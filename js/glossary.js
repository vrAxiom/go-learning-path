/**
 * Production glossary for first-time Go learners.
 * firstChapter = chapter where the idea is introduced.
 * Hover shows summary + diagram + official docs / video or interactive tour.
 */
const GLOSSARY = {
  golang: {
    title: "Go (Golang)",
    firstChapter: 1,
    patterns: ["Golang", "Go (or Golang)"],
    summary:
      "Go is an open-source language from Google. People also say “Golang” because the domain was golang.org. The language’s official name is Go.",
    diagram: "Source (.go)  →  compiler  →  one binary\nNo JVM / no interpreter on the server.",
    docs: "https://go.dev/doc/",
    video: "https://go.dev/doc/tutorial/getting-started",
  },
  "statically-typed": {
    title: "Statically typed",
    firstChapter: 1,
    patterns: ["statically typed"],
    summary:
      "Every variable has a type the compiler knows before the program runs. Mixing types by accident (int + string) fails at compile time, not later in production.",
    diagram: "var age int = 30     // OK\nage = \"thirty\"      // compile error",
    docs: "https://go.dev/tour/basics/11",
    video: "https://go.dev/tour/basics/11",
  },
  "compiled-language": {
    title: "Compiled language",
    firstChapter: 1,
    patterns: ["compiled language", "compiled languages"],
    summary:
      "The compiler turns your .go files into machine code. You ship a single executable. Users do not need Go installed to run it.",
    diagram: "main.go ──go build──► myapp\n                 └── run on the OS",
    docs: "https://go.dev/doc/tutorial/getting-started",
    video: "https://go.dev/doc/tutorial/getting-started",
  },
  concurrency: {
    title: "Concurrency",
    firstChapter: 1,
    patterns: ["concurrency", "concurrent"],
    word: true,
    summary:
      "Doing more than one thing at overlapping times (waiting on the network while other work continues). In Go the usual tools are goroutines and channels — not OS threads you manage yourself.",
    diagram: "main ─┬─ goroutine: fetch A\n      ├─ goroutine: fetch B\n      └─ channel: wait for both",
    docs: "https://go.dev/doc/effective_go#concurrency",
    video: "https://www.youtube.com/watch?v=YS4e4q9oBaU",
  },
  "standard-library": {
    title: "Standard library",
    firstChapter: 1,
    patterns: ["standard library"],
    summary:
      "Packages that ship with Go: fmt, net/http, encoding/json, os, and many more. You import them; you do not download them separately.",
    diagram: "import \"fmt\"      // printing\nimport \"net/http\" // web\nimport \"os\"       // files",
    docs: "https://pkg.go.dev/std",
    video: "https://pkg.go.dev/std",
  },
  package: {
    title: "Package",
    firstChapter: 1,
    patterns: ["package", "packages"],
    word: true,
    summary:
      "A folder of .go files that share one package name. It is how Go groups related code. Executables use package main; libraries use other names.",
    diagram: "greet/\n  hello.go   →  package greet\n  format.go  →  package greet",
    docs: "https://go.dev/tour/basics/1",
    video: "https://go.dev/tour/basics/1",
  },
  "main-package": {
    title: "main package",
    firstChapter: 1,
    patterns: ["main package", "`main` package", "package main"],
    summary:
      "The special package for programs you can run. It must define func main() — that is where execution starts.",
    diagram: "package main\n\nfunc main() {\n    // program starts here\n}",
    docs: "https://go.dev/tour/basics/1",
    video: "https://go.dev/doc/tutorial/getting-started",
  },
  import: {
    title: "import",
    firstChapter: 1,
    patterns: ["import"],
    word: true,
    summary:
      "Brings another package into this file so you can call its exported names (fmt.Println, os.Open, …).",
    diagram: "import \"fmt\"\nimport (\n    \"os\"\n    \"strings\"\n)",
    docs: "https://go.dev/tour/basics/1",
    video: "https://go.dev/tour/basics/1",
  },
  fmt: {
    title: "fmt",
    firstChapter: 1,
    patterns: ["fmt", "Println"],
    word: true,
    summary:
      "The formatting package. Println writes values to standard output and adds a newline. Printf uses format verbs like %s and %d.",
    diagram: "fmt.Println(\"Hi\")     →  Hi\nfmt.Printf(\"%d\", 7)  →  7",
    docs: "https://pkg.go.dev/fmt",
    video: "https://go.dev/tour/basics/1",
  },
  executable: {
    title: "Executable / binary",
    firstChapter: 1,
    patterns: ["executable", "executables", "binary", "standalone binary"],
    word: true,
    summary:
      "A file the operating system can run directly (./myapp). go build produces it; go run compiles to a temp file and runs it without keeping that binary.",
    diagram: "go run  →  run now, no leftover file\ngo build →  keep ./myapp",
    docs: "https://pkg.go.dev/cmd/go#hdr-Compile_packages_and_dependencies",
    video: "https://go.dev/doc/tutorial/getting-started",
  },
  "go-run": {
    title: "go run",
    firstChapter: 1,
    patterns: ["go run"],
    summary:
      "Compile and run in one step. Perfect while learning. It does not leave a binary in your folder.",
    diagram: "$ go run main.go\nHello, Go!",
    docs: "https://go.dev/doc/tutorial/getting-started",
    video: "https://go.dev/doc/tutorial/getting-started",
  },
  "go-build": {
    title: "go build",
    firstChapter: 1,
    patterns: ["go build"],
    summary:
      "Compile a package into a binary you can copy to a server. -o sets the output name.",
    diagram: "$ go build -o myapp main.go\n$ ./myapp",
    docs: "https://pkg.go.dev/cmd/go#hdr-Compile_packages_and_dependencies",
    video: "https://go.dev/doc/tutorial/getting-started",
  },
  variable: {
    title: "Variable",
    firstChapter: 2,
    patterns: ["variable", "variables"],
    word: true,
    summary:
      "A named box that holds a value. In Go you declare it with var or :=. Its type is fixed; you cannot store a string in an int variable.",
    diagram: "var name string = \"Go\"\nage := 13   // type inferred as int",
    docs: "https://go.dev/tour/basics/8",
    video: "https://go.dev/tour/basics/8",
  },
  "type-inference": {
    title: "Type inference",
    firstChapter: 2,
    patterns: ["type inferred", "inferred", "type inference"],
    summary:
      "The compiler figures out the type from the value. var age = 13 is an int. x := 3.14 is float64 (not float32).",
    diagram: "age := 13      // int\npi := 3.14     // float64\nok := true     // bool",
    docs: "https://go.dev/tour/basics/14",
    video: "https://go.dev/tour/basics/14",
  },
  "short-declaration": {
    title: "Short declaration (:=)",
    firstChapter: 2,
    patterns: [":=", "short declaration"],
    summary:
      "Inside a function, := declares and assigns in one step. You cannot use := at package level (use var or const there).",
    diagram: "func main() {\n    city := \"Zurich\"  // new variable\n    city = \"Bern\"     // later: just =\n}",
    docs: "https://go.dev/tour/basics/10",
    video: "https://go.dev/tour/basics/10",
  },
  "zero-value": {
    title: "Zero value",
    firstChapter: 2,
    patterns: ["zero value", "zero values"],
    summary:
      "If you declare a variable and do not assign yet, Go still gives it a safe default: 0, \"\", false, or nil — never “undefined”.",
    diagram: "var n int      // 0\nvar s string   // \"\"\nvar ok bool    // false\nvar p *int     // nil",
    docs: "https://go.dev/tour/basics/12",
    video: "https://go.dev/tour/basics/12",
  },
  bool: {
    title: "bool",
    firstChapter: 2,
    patterns: ["`bool`", "bool"],
    word: true,
    summary: "True or false. Used in if and for conditions. Zero value is false.",
    diagram: "var ready bool     // false\nready = true",
    docs: "https://go.dev/tour/basics/11",
    video: "https://go.dev/tour/basics/11",
  },
  string: {
    title: "string",
    firstChapter: 2,
    patterns: ["`string`", "UTF-8"],
    summary:
      "Immutable text. Go strings are UTF-8 bytes. Indexing a string gives a byte, not always a full character — use for range for runes.",
    diagram: "s := \"hello\"\nlen(s) == 5   // bytes",
    docs: "https://go.dev/blog/strings",
    video: "https://go.dev/blog/strings",
  },
  int: {
    title: "int",
    firstChapter: 2,
    patterns: ["`int`", "platform-sized integer"],
    summary:
      "Default integer type. Size is 32 or 64 bits depending on the machine. Prefer int unless you need a fixed size (int32, int64).",
    diagram: "var n int = 42\n// 64-bit PC → 64-bit int",
    docs: "https://go.dev/tour/basics/11",
    video: "https://go.dev/tour/basics/11",
  },
  float64: {
    title: "float64",
    firstChapter: 2,
    patterns: ["`float64`", "float64", "floating point"],
    summary:
      "64-bit floating-point number (like double in other languages). Literal 3.14 is inferred as float64. Use float32 only when you must save memory.",
    diagram: "x := 3.14          // float64\nF := C*9/5 + 32    // keep floats",
    docs: "https://go.dev/tour/basics/11",
    video: "https://go.dev/tour/basics/11",
  },
  const: {
    title: "const",
    firstChapter: 2,
    patterns: ["`const`", "Constants", "constants", "constant"],
    word: true,
    summary:
      "A name whose value is fixed at compile time. You cannot reassign it. Group related constants in parentheses.",
    diagram: "const Pi = 3.14159\nconst (\n    StatusOK    = 200\n    StatusError = 500\n)",
    docs: "https://go.dev/tour/basics/15",
    video: "https://go.dev/tour/basics/15",
  },
  "if-init": {
    title: "if with init",
    firstChapter: 3,
    patterns: ["initialization statement", "`if`"],
    summary:
      "Go’s if can declare a short-lived variable before the condition: if n := len(x); n == 0. That n is only in scope inside the if/else.",
    diagram: "if n := len(items); n == 0 {\n    // empty\n} else {\n    // n is visible here too\n}",
    docs: "https://go.dev/tour/flowcontrol/6",
    video: "https://go.dev/tour/flowcontrol/6",
  },
  for: {
    title: "for (the only loop)",
    firstChapter: 3,
    patterns: ["`for`", "for loops", "loop keyword"],
    summary:
      "Go has no while or do-while. for covers a C-style loop, a while-style condition, an infinite loop, and range.",
    diagram: "for i := 0; i < n; i++ { }\nfor condition { }\nfor { }              // forever\nfor i, v := range xs { }",
    docs: "https://go.dev/tour/flowcontrol/1",
    video: "https://go.dev/tour/flowcontrol/1",
  },
  slice: {
    title: "Slice",
    firstChapter: 3,
    patterns: ["slice", "slices"],
    word: true,
    summary:
      "A view over an array: length + capacity + pointer to elements. []int{1,2,3} is a slice literal. You almost always use slices, not arrays.",
    diagram: "nums := []int{3, 7, 2}\nnums[0]          // 3\nappend(nums, 9)  // grow",
    docs: "https://go.dev/tour/moretypes/7",
    video: "https://go.dev/blog/slices-intro",
  },
  range: {
    title: "range",
    firstChapter: 3,
    patterns: ["range", "for-range"],
    word: true,
    summary:
      "Walks a slice, map, string, or channel. for i, v := range s gives index and copy of the element. Use _ to ignore the index: for _, v := range s.",
    diagram: "for i, v := range nums {\n    fmt.Println(i, v)\n}",
    docs: "https://go.dev/tour/moretypes/16",
    video: "https://go.dev/tour/moretypes/16",
  },
  switch: {
    title: "switch",
    firstChapter: 3,
    patterns: ["`switch`", "switch", "Tagless switch"],
    word: true,
    summary:
      "Pick one of several cases. Cases do not fall through (unlike C). A switch with no expression is a cleaner if/else chain.",
    diagram: "switch {\ncase score >= 90: grade = \"A\"\ncase score >= 80: grade = \"B\"\ndefault:          grade = \"C\"\n}",
    docs: "https://go.dev/tour/flowcontrol/9",
    video: "https://go.dev/tour/flowcontrol/9",
  },
  fallthrough: {
    title: "fallthrough",
    firstChapter: 3,
    patterns: ["fallthrough", "fall through"],
    summary:
      "Opt-in to run the next case. Almost never needed. Go’s default is “stop after a matching case” so you do not forget a break.",
    diagram: "switch x {\ncase 1:\n    f()\n    fallthrough  // also run case 2\ncase 2:\n    g()\n}",
    docs: "https://go.dev/ref/spec#Switch_statements",
    video: "https://go.dev/tour/flowcontrol/9",
  },
  function: {
    title: "Function",
    firstChapter: 4,
    patterns: ["function", "functions", "func "],
    word: true,
    summary:
      "A named block of code you can call. Starts with func, then name, parameters, and optional return types.",
    diagram: "func greet(name string) string {\n    return \"Hello, \" + name\n}",
    docs: "https://go.dev/tour/basics/4",
    video: "https://go.dev/tour/basics/4",
  },
  "multiple-return": {
    title: "Multiple return values",
    firstChapter: 4,
    patterns: ["multiple values", "multiple return", "more than one value"],
    summary:
      "A function can return several results. The last is often error. Callers check if err != nil before using the value.",
    diagram: "q, r := div(10, 3)\nv, err := os.Open(path)\nif err != nil { return err }",
    docs: "https://go.dev/tour/basics/6",
    video: "https://go.dev/tour/basics/6",
  },
  nil: {
    title: "nil",
    firstChapter: 4,
    patterns: ["nil"],
    word: true,
    summary:
      "The zero value for pointers, slices, maps, channels, functions, and interfaces. For errors, nil means success: if err != nil { handle it }.",
    diagram: "var err error  // nil\nif err != nil {\n    log.Fatal(err)\n}",
    docs: "https://go.dev/tour/methods/12",
    video: "https://go.dev/tour/methods/12",
  },
  "named-return": {
    title: "Named / naked return",
    firstChapter: 4,
    patterns: ["named in the signature", "Named returns", "naked return"],
    summary:
      "Return slots can have names in the signature. A bare return sends those current values. Use sparingly — named returns can hide bugs in long functions.",
    diagram: "func rect(w, h float64) (area float64) {\n    area = w * h\n    return\n}",
    docs: "https://go.dev/tour/basics/7",
    video: "https://go.dev/tour/basics/7",
  },
  closure: {
    title: "Closure",
    firstChapter: 4,
    patterns: ["closure", "closures", "close over"],
    word: true,
    summary:
      "A function that remembers variables from the function that created it. Each call to counter() gets its own n.",
    diagram: "func counter() func() int {\n    n := 0\n    return func() int { n++; return n }\n}",
    docs: "https://go.dev/tour/moretypes/25",
    video: "https://go.dev/tour/moretypes/25",
  },
  struct: {
    title: "struct",
    firstChapter: 5,
    patterns: ["struct", "structs"],
    word: true,
    summary:
      "A bundle of named fields (like a form). Person{Name, Age}. Assignment copies the whole struct unless you use a pointer.",
    diagram: "type Person struct {\n    Name string\n    Age  int\n}\np := Person{Name: \"Ada\", Age: 36}",
    docs: "https://go.dev/tour/moretypes/2",
    video: "https://go.dev/tour/moretypes/2",
  },
  "value-type": {
    title: "Value type (copy)",
    firstChapter: 5,
    patterns: ["value types", "passed by value", "assignment copies"],
    summary:
      "Structs and ints are copied when assigned or passed to a function. Changing a copy does not change the original — unless you pass a pointer.",
    diagram: "a := Account{100}\nb := a          // copy\nb.Balance = 0   // a still 100",
    docs: "https://go.dev/tour/moretypes/4",
    video: "https://go.dev/tour/moretypes/4",
  },
  method: {
    title: "Method & receiver",
    firstChapter: 5,
    patterns: ["method", "methods", "receiver"],
    word: true,
    summary:
      "A function tied to a type: func (p Person) Greet(). The part in parentheses is the receiver — the value the method runs on.",
    diagram: "func (p Person) Greet() string {\n    return \"Hi, \" + p.Name\n}\np.Greet()",
    docs: "https://go.dev/tour/methods/1",
    video: "https://go.dev/tour/methods/1",
  },
  "pointer-receiver": {
    title: "Pointer receiver",
    firstChapter: 5,
    patterns: ["pointer receiver", "pointer-receiver", "Pointer receiver"],
    summary:
      "func (p *Person) … receives a pointer so the method can change p and skip copying a large struct. Go lets you call it on a value or pointer.",
    diagram: "func (a *Account) Deposit(n float64) {\n    a.Balance += n   // mutates original\n}",
    docs: "https://go.dev/tour/methods/4",
    video: "https://go.dev/tour/methods/8",
  },
  embedding: {
    title: "Embedding",
    firstChapter: 5,
    patterns: ["embedding", "embedded", "composition", "promoted"],
    word: true,
    summary:
      "Put one type inside another without a field name. Inner fields/methods are promoted (e.Employee.Name works as e.Name). This is composition, not class inheritance.",
    diagram: "type Employee struct {\n    Person      // embedded\n    ID int\n}\ne.Name  // promoted from Person",
    docs: "https://go.dev/doc/effective_go#embedding",
    video: "https://go.dev/tour/methods/10",
  },
  error: {
    title: "error",
    firstChapter: 6,
    patterns: ["error interface", "`error`", "Errors in Go", "error values"],
    summary:
      "Failure is a value, not an exception. The error interface is Error() string. Idiom: if err != nil { return err }.",
    diagram: "f, err := os.Open(path)\nif err != nil {\n    return err\n}\ndefer f.Close()",
    docs: "https://go.dev/blog/error-handling-and-go",
    video: "https://go.dev/blog/error-handling-and-go",
  },
  exceptions: {
    title: "No exceptions",
    firstChapter: 6,
    patterns: ["exceptions", "throwing exceptions"],
    summary:
      "Go does not use try/catch for normal failures. Return an error. panic is only for “this should never happen” bugs.",
    diagram: "Java: try { } catch { }\nGo:   v, err := f(); if err != nil",
    docs: "https://go.dev/doc/faq#exceptions",
    video: "https://go.dev/blog/error-handling-and-go",
  },
  defer: {
    title: "defer",
    firstChapter: 6,
    patterns: ["`defer`", "defer"],
    word: true,
    summary:
      "Run this call when the surrounding function returns (even on error). Stacks: last defer runs first. Perfect for Close and Unlock.",
    diagram: "f, err := os.Open(name)\nif err != nil { return err }\ndefer f.Close()   // always runs",
    docs: "https://go.dev/blog/defer-panic-and-recover",
    video: "https://go.dev/tour/flowcontrol/12",
  },
  panic: {
    title: "panic",
    firstChapter: 6,
    patterns: ["`panic`", "panic"],
    word: true,
    summary:
      "Aborts the current goroutine after running defers. Do not panic for user errors (file missing, bad JSON) — return error.",
    diagram: "if impossible {\n    panic(\"bug: never happens\")\n}",
    docs: "https://go.dev/blog/defer-panic-and-recover",
    video: "https://go.dev/blog/defer-panic-and-recover",
  },
  recover: {
    title: "recover",
    firstChapter: 6,
    patterns: ["`recover`", "recover"],
    word: true,
    summary:
      "Only works inside a deferred function. Stops a panic and returns the panic value so a server can log and keep serving other requests.",
    diagram: "defer func() {\n    if r := recover(); r != nil {\n        log.Println(\"panic\", r)\n    }\n}()",
    docs: "https://go.dev/blog/defer-panic-and-recover",
    video: "https://go.dev/blog/defer-panic-and-recover",
  },
  "error-wrapping": {
    title: "Error wrapping (%w)",
    firstChapter: 6,
    patterns: ["%w", "errors.Is", "errors.As", "wraps an error"],
    summary:
      "%w in fmt.Errorf wraps the cause. Callers use errors.Is(err, ErrNotFound) to test the chain without string matching.",
    diagram: "return fmt.Errorf(\"load config: %w\", err)\nerrors.Is(err, os.ErrNotExist)",
    docs: "https://pkg.go.dev/errors#Is",
    video: "https://go.dev/blog/go1.13-errors",
  },
  goroutine: {
    title: "Goroutine",
    firstChapter: 7,
    patterns: ["goroutine", "goroutines"],
    word: true,
    summary:
      "A function running independently, started with go. Much cheaper than OS threads. main exiting kills them — wait with a channel or WaitGroup.",
    diagram: "go work()     // starts work, does not wait\n// main must wait or the process exits",
    docs: "https://go.dev/tour/concurrency/1",
    video: "https://www.youtube.com/watch?v=YS4e4q9oBaU",
  },
  channel: {
    title: "Channel",
    firstChapter: 7,
    patterns: ["channel", "channels"],
    word: true,
    summary:
      "A typed pipe between goroutines. ch <- v sends. v := <-ch receives. Unbuffered send waits until someone receives (handshake).",
    diagram: "ch := make(chan string)\ngo func() { ch <- \"hi\" }()\nmsg := <-ch   // \"hi\"",
    docs: "https://go.dev/tour/concurrency/2",
    video: "https://go.dev/tour/concurrency/2",
  },
  "unbuffered-channel": {
    title: "Unbuffered channel",
    firstChapter: 7,
    patterns: ["unbuffered", "no receiver"],
    summary:
      "make(chan T) with no size. Send blocks until a receiver is ready. That is how goroutines synchronize without a mutex for this pattern.",
    diagram: "sender ──[ wait ]──► receiver\nBoth proceed only after the handoff.",
    docs: "https://go.dev/tour/concurrency/2",
    video: "https://go.dev/tour/concurrency/2",
  },
  "buffered-channel": {
    title: "Buffered channel",
    firstChapter: 7,
    patterns: ["Buffered channels", "buffered channel", "buffer of"],
    summary:
      "make(chan T, n) can hold n values. Send does not block until the buffer is full. Receive does not block until it is empty.",
    diagram: "ch := make(chan int, 2)\nch <- 1\nch <- 2   // still OK\nch <- 3   // blocks until a receive",
    docs: "https://go.dev/tour/concurrency/3",
    video: "https://go.dev/tour/concurrency/3",
  },
  select: {
    title: "select",
    firstChapter: 7,
    patterns: ["`select`", "select"],
    word: true,
    summary:
      "Wait on several channel ops at once (like switch for channels). Used for timeouts: case <-time.After(d).",
    diagram: "select {\ncase v := <-ch1:\ncase v := <-ch2:\ncase <-time.After(time.Second):\n}",
    docs: "https://go.dev/tour/concurrency/5",
    video: "https://go.dev/tour/concurrency/2",
  },
  interface: {
    title: "Interface",
    firstChapter: 8,
    patterns: ["interface", "interfaces"],
    word: true,
    summary:
      "A set of methods. Any type with those methods satisfies it automatically — no implements line. Small interfaces (one or two methods) are Go style.",
    diagram: "type Shape interface {\n    Area() float64\n}\n// Circle has Area() → it is a Shape",
    docs: "https://go.dev/tour/methods/9",
    video: "https://go.dev/tour/methods/9",
  },
  implicit: {
    title: "Implicit satisfaction",
    firstChapter: 8,
    patterns: ["implicitly", "implements keyword", "satisfies the interface"],
    summary:
      "If the methods exist, the type implements the interface. You never write implements Shape. This keeps packages decoupled.",
    diagram: "Package A: type Reader interface { Read(...) }\nPackage B: func (F File) Read(...)  // enough",
    docs: "https://go.dev/doc/effective_go#interfaces",
    video: "https://go.dev/tour/methods/9",
  },
  "io-reader": {
    title: "io.Reader",
    firstChapter: 8,
    patterns: ["io.Reader", "Read(p []byte)"],
    summary:
      "The standard “source of bytes” interface. Files, HTTP bodies, and strings.NewReader all implement Read. Write functions to accept io.Reader, not *os.File.",
    diagram: "type Reader interface {\n    Read(p []byte) (n int, err error)\n}",
    docs: "https://pkg.go.dev/io#Reader",
    video: "https://go.dev/blog/laws-of-reflection",
  },
  "type-assertion": {
    title: "Type assertion & type switch",
    firstChapter: 8,
    patterns: ["type assertion", "type switch", "concrete type"],
    summary:
      "An interface value hides a real type. v, ok := x.(Dog) asks “is this a Dog?”. switch v := x.(type) branches on several types.",
    diagram: "var s Speaker = Dog{}\nd, ok := s.(Dog)\nswitch v := s.(type) {\ncase Dog: ...\n}",
    docs: "https://go.dev/tour/methods/15",
    video: "https://go.dev/tour/methods/16",
  },
  any: {
    title: "any (interface{})",
    firstChapter: 8,
    patterns: ["`any`", "interface{}", "empty interface"],
    summary:
      "any means “every type”. You lose compile-time checks until you assert. Prefer a real interface or generics.",
    diagram: "var x any = 42\nn, ok := x.(int)  // 42, true",
    docs: "https://pkg.go.dev/builtin#any",
    video: "https://go.dev/tour/methods/14",
  },
  generics: {
    title: "Generics",
    firstChapter: 9,
    patterns: ["generic", "generics", "Generics"],
    word: true,
    summary:
      "Write one function for many types with type parameters: Min[T ~int | ~float64](a, b T) T. Safer than any + assertions. Added in Go 1.18.",
    diagram: "func Keys[K comparable, V any](m map[K]V) []K {\n    ...\n}",
    docs: "https://go.dev/doc/tutorial/generics",
    video: "https://www.youtube.com/watch?v=fTKsaPiThwM",
  },
  "type-parameter": {
    title: "Type parameter",
    firstChapter: 9,
    patterns: ["type parameter", "type parameters", "Type parameters"],
    summary:
      "The [T any] in a generic function. T is filled in at the call site (often inferred). Ordinary parameters stay in ( ).",
    diagram: "func Print[T any](v T) { fmt.Println(v) }\nPrint(3)       // T = int\nPrint(\"hi\")    // T = string",
    docs: "https://go.dev/doc/tutorial/generics",
    video: "https://go.dev/doc/tutorial/generics",
  },
  constraint: {
    title: "Constraint",
    firstChapter: 9,
    patterns: ["constraint", "constraints", "comparable"],
    word: true,
    summary:
      "What T is allowed to be. comparable means == works (map keys). ~int means int and types whose underlying type is int.",
    diagram: "func Contains[T comparable](xs []T, v T) bool\n// T must support ==",
    docs: "https://go.dev/doc/tutorial/generics",
    video: "https://go.dev/blog/intro-generics",
  },
  "tilde-type": {
    title: "Underlying type (~)",
    firstChapter: 9,
    patterns: ["~int", "underlying type", "~ prefix"],
    summary:
      "type Celsius int has underlying type int. A constraint ~int matches int and Celsius. Without ~, only exact int matches.",
    diagram: "type Celsius int\nMin[T ~int](a, b T)  // allows Celsius",
    docs: "https://go.dev/doc/tutorial/generics",
    video: "https://go.dev/blog/intro-generics",
  },
  module: {
    title: "Module (go.mod)",
    firstChapter: 10,
    patterns: ["module", "go.mod", "go mod init", "go mod tidy"],
    word: true,
    summary:
      "A versioned project. go.mod lists the module path and Go version. go get adds deps; go mod tidy removes unused ones.",
    diagram: "go.mod:\n  module github.com/you/app\n  go 1.22\n  require golang.org/x/sync v0.1.0",
    docs: "https://go.dev/doc/modules/managing-dependencies",
    video: "https://go.dev/doc/modules/managing-dependencies",
  },
  export: {
    title: "Exported names",
    firstChapter: 10,
    patterns: ["Exported", "exported", "capital letter", "Visibility"],
    word: true,
    summary:
      "Hello is public to other packages. hello is private to this package. This is the only visibility rule — no public keyword.",
    diagram: "func Hello() {}   // other packages OK\nfunc helper() {}  // this package only",
    docs: "https://go.dev/tour/basics/3",
    video: "https://go.dev/tour/basics/3",
  },
  "import-path": {
    title: "Import path",
    firstChapter: 10,
    patterns: ["Import paths", "import path", "module path"],
    summary:
      "The string you import, usually module path + folder: github.com/you/app/greet. The last folder is the default package name.",
    diagram: "import \"github.com/you/app/greet\"\ngreet.Hello(\"Ada\")",
    docs: "https://go.dev/doc/code#Importing",
    video: "https://go.dev/doc/modules/layout",
  },
  "go-test": {
    title: "go test",
    firstChapter: 11,
    patterns: ["go test", "*_test.go", "testing.T"],
    summary:
      "Runs functions named TestXxx(t *testing.T) in files named *_test.go. go test ./... tests every package below.",
    diagram: "foo.go\nfoo_test.go   ← TestFoo(t *testing.T)\n$ go test",
    docs: "https://pkg.go.dev/testing",
    video: "https://go.dev/doc/tutorial/add-a-test",
  },
  "table-driven-test": {
    title: "Table-driven test",
    firstChapter: 11,
    patterns: ["table-driven", "table of cases", "slice of cases"],
    summary:
      "One test, many rows of {input, want}. Easy to add cases. Pair with t.Run so failures name the row.",
    diagram: "for _, tc := range []struct{\n    in, want int\n}{\n    {1, 2}, {5, 5},\n} { ... }",
    docs: "https://go.dev/wiki/TableDrivenTests",
    video: "https://go.dev/doc/tutorial/add-a-test",
  },
  subtest: {
    title: "t.Run (subtest)",
    firstChapter: 11,
    patterns: ["t.Run", "subtest", "subtests"],
    summary:
      "Names a nested test. go test -run TestMax/positive runs one case. Failures print that name.",
    diagram: "t.Run(\"zeros\", func(t *testing.T) {\n    if Max(0, 0) != 0 { t.Fatal(...) }\n})",
    docs: "https://pkg.go.dev/testing#T.Run",
    video: "https://pkg.go.dev/testing#hdr-Subtests_and_Sub_benchmarks",
  },
  "t-helper": {
    title: "t.Helper",
    firstChapter: 11,
    patterns: ["t.Helper()"],
    summary:
      "Call at the start of a test helper so the failure line is the caller, not inside the helper.",
    diagram: "func assertEq(t *testing.T, got, want int) {\n    t.Helper()\n    if got != want { t.Fatalf(...) }\n}",
    docs: "https://pkg.go.dev/testing#T.Helper",
    video: "https://pkg.go.dev/testing#T.Helper",
  },
  "t-fatal": {
    title: "t.Fatal vs t.Error",
    firstChapter: 11,
    patterns: ["t.Fatal", "t.Error"],
    summary:
      "Error logs a failure and continues the test (more checks). Fatal logs and stops this test function immediately.",
    diagram: "t.Error(\"keep going\")\nt.Fatal(\"stop this test now\")",
    docs: "https://pkg.go.dev/testing#T.Fatal",
    video: "https://go.dev/doc/tutorial/add-a-test",
  },
  context: {
    title: "context.Context",
    firstChapter: 12,
    patterns: ["context.Context", "Context"],
    summary:
      "A value you pass as the first argument to cancel work, set a deadline, or carry a request ID. Servers create one per request; clients take one in.",
    diagram: "handler(ctx) ─► db.Query(ctx)\n                  └─ HTTP call(ctx)",
    docs: "https://pkg.go.dev/context",
    video: "https://go.dev/blog/context",
  },
  "context-background": {
    title: "context.Background",
    firstChapter: 12,
    patterns: ["context.Background()", "empty parent"],
    summary:
      "A non-nil empty root context. Use in main, init, and tests. Never pass nil context — use Background or TODO.",
    diagram: "ctx := context.Background()\nctx, cancel := context.WithTimeout(ctx, 2*time.Second)",
    docs: "https://pkg.go.dev/context#Background",
    video: "https://pkg.go.dev/context",
  },
  cancellation: {
    title: "Cancellation & Done",
    firstChapter: 12,
    patterns: ["cancellation", "WithCancel", "ctx.Done", "cancel function"],
    summary:
      "cancel() closes ctx.Done(). Goroutines should select on Done and return. Always defer cancel() to free timer resources.",
    diagram: "ctx, cancel := context.WithCancel(parent)\ndefer cancel()\nselect {\ncase <-ctx.Done():\n    return ctx.Err()\n}",
    docs: "https://pkg.go.dev/context#WithCancel",
    video: "https://www.go.dev/blog/context",
  },
  timeout: {
    title: "Timeout / deadline",
    firstChapter: 12,
    patterns: ["WithTimeout", "deadlines", "DeadlineExceeded"],
    summary:
      "WithTimeout cancels automatically after a duration. ctx.Err() becomes context.DeadlineExceeded. Still call cancel when you are done early.",
    diagram: "ctx, cancel := context.WithTimeout(bg, 2*time.Second)\ndefer cancel()",
    docs: "https://pkg.go.dev/context#WithTimeout",
    video: "https://pkg.go.dev/context",
  },
  "context-value": {
    title: "ctx.Value",
    firstChapter: 12,
    patterns: ["ctx.Value", "request-scoped"],
    summary:
      "Optional bag for request IDs / traces. Do not stuff optional function args here. Use a private key type so other packages cannot collide.",
    diagram: "type key struct{}\nctx = context.WithValue(ctx, key{}, id)\nid := ctx.Value(key{}).(string)",
    docs: "https://pkg.go.dev/context#WithValue",
    video: "https://go.dev/blog/context",
  },
  "http-handler": {
    title: "HTTP handler",
    firstChapter: 13,
    patterns: ["HandleFunc", "ResponseWriter", "http.Request"],
    summary:
      "func(w http.ResponseWriter, r *http.Request). Write the body with fmt.Fprint(w, …). Read method, path, and headers from r.",
    diagram: "http.HandleFunc(\"/hello\", func(w http.ResponseWriter, r *http.Request) {\n    fmt.Fprint(w, \"ok\")\n})",
    docs: "https://pkg.go.dev/net/http#HandleFunc",
    video: "https://go.dev/doc/articles/wiki/",
  },
  "listen-and-serve": {
    title: "ListenAndServe",
    firstChapter: 13,
    patterns: ["ListenAndServe"],
    summary:
      "Starts an HTTP server on an address like :8080. Blocks until the server stops. Pass a mux, or nil to use DefaultServeMux.",
    diagram: "log.Fatal(http.ListenAndServe(\":8080\", mux))",
    docs: "https://pkg.go.dev/net/http#ListenAndServe",
    video: "https://go.dev/doc/articles/wiki/",
  },
  servemux: {
    title: "ServeMux",
    firstChapter: 13,
    patterns: ["ServeMux", "DefaultServeMux", "PathValue"],
    summary:
      "The router. Go 1.22+ patterns: GET /items/{id}. r.PathValue(\"id\") reads the segment. Prefer your own mux in libraries, not the global default.",
    diagram: "mux := http.NewServeMux()\nmux.HandleFunc(\"GET /items/{id}\", h)",
    docs: "https://pkg.go.dev/net/http#ServeMux",
    video: "https://pkg.go.dev/net/http#ServeMux",
  },
  "http-client": {
    title: "http.Client",
    firstChapter: 13,
    patterns: ["http.Client", "http.Get"],
    summary:
      "Makes outbound requests. Always set Timeout in production. Close resp.Body (defer) or you leak connections. Prefer NewRequestWithContext.",
    diagram: "c := &http.Client{Timeout: 10 * time.Second}\nresp, err := c.Get(url)\ndefer resp.Body.Close()",
    docs: "https://pkg.go.dev/net/http#Client",
    video: "https://pkg.go.dev/net/http",
  },
  httptest: {
    title: "httptest",
    firstChapter: 13,
    patterns: ["httptest"],
    summary:
      "Test handlers without a real port: NewRecorder + NewRequest, call the handler, read rec.Body.",
    diagram: "rec := httptest.NewRecorder()\nreq := httptest.NewRequest(\"GET\", \"/\", nil)\nhandler(rec, req)",
    docs: "https://pkg.go.dev/net/http/httptest",
    video: "https://pkg.go.dev/net/http/httptest",
  },
  json: {
    title: "encoding/json",
    firstChapter: 14,
    patterns: ["encoding/json", "JSON", "json.Marshal", "json.Unmarshal", "Marshal", "Unmarshal"],
    summary:
      "Marshal: Go value → JSON bytes. Unmarshal: JSON bytes → Go value (pass a pointer). Unknown JSON fields are ignored by default.",
    diagram: "b, err := json.Marshal(user)\nerr = json.Unmarshal(b, &user)",
    docs: "https://go.dev/blog/json",
    video: "https://pkg.go.dev/encoding/json",
  },
  "struct-tag": {
    title: "Struct tag",
    firstChapter: 14,
    patterns: ["struct tag", "Tags control", "json:\"-\""],
    summary:
      "Backtick metadata on a field. json:\"name\" sets the JSON key. json:\"-\" omits the field (passwords, internals).",
    diagram: "type User struct {\n    Name   string `json:\"name\"`\n    Secret string `json:\"-\"`\n}",
    docs: "https://pkg.go.dev/encoding/json#Marshal",
    video: "https://go.dev/blog/json",
  },
  "json-stream": {
    title: "JSON Encoder / Decoder",
    firstChapter: 14,
    patterns: ["NewEncoder", "NewDecoder", "Streaming Encoder"],
    summary:
      "Encode writes JSON to an io.Writer (HTTP response). Decode reads from an io.Reader (request body). Better than Marshal+Write for streams.",
    diagram: "json.NewEncoder(w).Encode(v)\njson.NewDecoder(r).Decode(&v)",
    docs: "https://pkg.go.dev/encoding/json#Encoder",
    video: "https://pkg.go.dev/encoding/json#Decoder",
  },
  "os-file": {
    title: "os.ReadFile / WriteFile",
    firstChapter: 14,
    patterns: ["os.WriteFile", "os.ReadFile", "0644"],
    summary:
      "Read or write a whole small file. 0644 is a Unix permission (owner read/write, others read). Always check the error.",
    diagram: "err := os.WriteFile(\"out.txt\", data, 0644)\nb, err := os.ReadFile(\"out.txt\")",
    docs: "https://pkg.go.dev/os#ReadFile",
    video: "https://pkg.go.dev/os",
  },
};

function getEligibleTerms(chapterId) {
  return Object.entries(GLOSSARY)
    .filter(([, t]) => t.firstChapter <= chapterId)
    .map(([id, t]) => ({ id, ...t }))
    .sort((a, b) => {
      const al = Math.max(...a.patterns.map((p) => p.length));
      const bl = Math.max(...b.patterns.map((p) => p.length));
      return bl - al;
    });
}

function getTermsIntroducedIn(chapterId) {
  return Object.entries(GLOSSARY)
    .filter(([, t]) => t.firstChapter === chapterId)
    .map(([id, t]) => ({ id, ...t }));
}
