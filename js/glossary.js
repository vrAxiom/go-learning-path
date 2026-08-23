/**
 * Go concepts glossary — shown on first introduction via hover popover.
 * Sources: go.dev official docs/tour, Go YouTube channel, curated tutorials.
 */
const GLOSSARY = {
  "statically-typed": {
    title: "Statically typed",
    firstChapter: 1,
    patterns: ["statically typed"],
    summary:
      "The compiler checks variable types before your program runs. Type errors are caught at compile time, not as surprise crashes in production.",
    diagram: "var age int = 30   // OK\nage = \"hi\"       // compile error",
    docs: "https://go.dev/doc/faq#types_are_comma_oriented",
    video: "https://www.youtube.com/watch?v=8uiZC0l4Ajw",
  },
  "compiled-language": {
    title: "Compiled language",
    firstChapter: 1,
    patterns: ["compiled language"],
    summary:
      "Go source is translated into a native machine-code binary by the compiler. You ship a standalone executable — no interpreter required on the target machine.",
    diagram: "main.go  --go build-->  myapp (binary)\nmyapp runs directly on CPU",
    docs: "https://go.dev/doc/tutorial/getting-started",
    video: "https://www.youtube.com/c/golang",
  },
  concurrency: {
    title: "Concurrency",
    firstChapter: 1,
    patterns: ["concurrency", "concurrent"],
    summary:
      "Running multiple tasks at overlapping times. Go uses goroutines and channels instead of threads-and-locks as the default mental model.",
    diagram: "main ──┬── goroutine A\n       ├── goroutine B\n       └── channel sync",
    docs: "https://go.dev/doc/effective_go#concurrency",
    video: "https://www.youtube.com/watch?v=YS4e4q9oBaU",
  },
  package: {
    title: "Package",
    firstChapter: 1,
    patterns: ["package"],
    summary:
      "A package groups related Go source files. Every file starts with `package name`. The `main` package builds an executable; other packages build libraries.",
    diagram: "mypkg/\n  foo.go  → package mypkg\n  bar.go  → package mypkg",
    docs: "https://go.dev/tour/basics/1",
    video: "https://go.dev/tour/basics/1",
  },
  main: {
    title: "main package",
    firstChapter: 1,
    patterns: ["`main` package", "main package", "package main"],
    summary:
      "The entry package for executables. It must contain a `func main()` where program execution begins.",
    diagram: "package main\nfunc main() { /* starts here */ }",
    docs: "https://go.dev/tour/basics/1",
    video: "https://go.dev/tour/basics/1",
  },
  fmt: {
    title: "fmt package",
    firstChapter: 1,
    patterns: ["fmt", "Println"],
    summary:
      "The formatting I/O package. `fmt.Println` prints values to standard output with a newline — the hello-world workhorse.",
    diagram: 'fmt.Println("Hello")  →  Hello\\n',
    docs: "https://pkg.go.dev/fmt",
    video: "https://go.dev/tour/basics/1",
  },
  "go-run": {
    title: "go run",
    firstChapter: 1,
    patterns: ["go run"],
    summary:
      "Compiles and runs a Go program in one step without leaving a binary on disk. Great for quick experiments.",
    diagram: "go run main.go  →  compile (temp) → execute",
    docs: "https://go.dev/doc/tutorial/getting-started",
    video: "https://go.dev/doc/tutorial/getting-started",
  },
  "go-build": {
    title: "go build",
    firstChapter: 1,
    patterns: ["go build"],
    summary:
      "Compiles packages into a binary you can distribute. Use `-o name` to set the output filename.",
    diagram: "go build -o myapp .  →  ./myapp",
    docs: "https://pkg.go.dev/cmd/go#hdr-Compile_packages_and_dependencies",
    video: "https://go.dev/doc/tutorial/getting-started",
  },
  "short-declaration": {
    title: "Short variable declaration (:=)",
    firstChapter: 2,
    patterns: [":=", "short declaration"],
    summary:
      "Declares and initializes a variable inside a function. The type is inferred from the value on the right-hand side.",
    diagram: "x := 42        // int\nname := \"Go\"  // string",
    docs: "https://go.dev/tour/basics/8",
    video: "https://go.dev/tour/basics/8",
  },
  "zero-value": {
    title: "Zero value",
    firstChapter: 2,
    patterns: ["zero value"],
    summary:
      "The default value Go gives a variable before you assign anything: 0 for numbers, \"\" for strings, false for bool, nil for pointers/slices/maps/channels.",
    diagram: "var n int     // 0\nvar s string  // \"\"\nvar p *int    // nil",
    docs: "https://go.dev/tour/basics/12",
    video: "https://go.dev/tour/basics/12",
  },
  const: {
    title: "const",
    firstChapter: 2,
    patterns: ["`const`", "Constants", "constants"],
    summary:
      "Declares compile-time constants that cannot be reassigned. Often grouped in a parenthesized block.",
    diagram: "const Pi = 3.14159\nconst (\n  OK = 200\n)",
    docs: "https://go.dev/tour/basics/15",
    video: "https://go.dev/tour/basics/15",
  },
  range: {
    title: "range",
    firstChapter: 3,
    patterns: ["range", "for-range"],
    summary:
      "Iterates over slices, arrays, maps, strings, or channels. On a slice you get index and value: `for i, v := range items`.",
    diagram: "for i, v := range []int{10,20} {\n  // i=0,v=10 then i=1,v=20\n}",
    docs: "https://go.dev/tour/moretypes/16",
    video: "https://go.dev/tour/moretypes/16",
  },
  switch: {
    title: "switch",
    firstChapter: 3,
    patterns: ["`switch`", "switch"],
    summary:
      "Multi-way branch. Unlike C/Java, cases do not fall through unless you use `fallthrough`. Tagless switch replaces if-else chains.",
    diagram: "switch x {\ncase 1: ...\ndefault: ...\n}",
    docs: "https://go.dev/tour/flowcontrol/9",
    video: "https://go.dev/tour/flowcontrol/9",
  },
  fallthrough: {
    title: "fallthrough",
    firstChapter: 3,
    patterns: ["fallthrough", "fall through"],
    summary:
      "Explicitly continues to the next case in a switch. Rare in Go — omitted by default to prevent accidental bugs.",
    docs: "https://go.dev/ref/spec#Switch_statements",
    video: "https://go.dev/tour/flowcontrol/9",
  },
  closure: {
    title: "Closure",
    firstChapter: 4,
    patterns: ["closure", "closures"],
    summary:
      "A function value that references variables from its surrounding scope. Those variables stay alive as long as the closure is used.",
    diagram: "func counter() func() int {\n  n := 0\n  return func() int { n++; return n }\n}",
    docs: "https://go.dev/tour/moretypes/25",
    video: "https://go.dev/tour/moretypes/25",
  },
  "named-return": {
    title: "Named return values",
    firstChapter: 4,
    patterns: ["named return", "naked return"],
    summary:
      "Return variables declared in the function signature. A bare `return` assigns the current values of those names.",
    diagram: "func div(a,b int) (q, r int) {\n  q = a/b; r = a%b\n  return // naked return\n}",
    docs: "https://go.dev/tour/basics/7",
    video: "https://go.dev/tour/basics/7",
  },
  struct: {
    title: "struct",
    firstChapter: 5,
    patterns: ["struct", "structs"],
    summary:
      "A collection of named fields — Go's way to model records and objects. Structs are value types: assignment copies the data.",
    diagram: "type Person struct {\n  Name string\n  Age  int\n}",
    docs: "https://go.dev/tour/moretypes/2",
    video: "https://go.dev/tour/moretypes/2",
  },
  method: {
    title: "Method",
    firstChapter: 5,
    patterns: ["method", "methods", "receiver"],
    summary:
      "A function with a receiver: `func (p Person) Greet()`. Methods attach behavior to types. Use pointer receivers to mutate the receiver.",
    diagram: "func (p *Person) Birthday() {\n  p.Age++\n}",
    docs: "https://go.dev/tour/methods/1",
    video: "https://go.dev/tour/methods/1",
  },
  "pointer-receiver": {
    title: "Pointer receiver",
    firstChapter: 5,
    patterns: ["pointer receiver", "pointer-receiver", "*Person", "*Account"],
    summary:
      "Method receiver is a pointer (`*T`) so the method can modify the original value and avoid copying large structs.",
    diagram: "func (a *Account) Deposit(n float64) {\n  a.Balance += n\n}",
    docs: "https://go.dev/tour/methods/4",
    video: "https://go.dev/tour/methods/4",
  },
  embedding: {
    title: "Embedding (composition)",
    firstChapter: 5,
    patterns: ["embedding", "embedded"],
    summary:
      "Place one struct type inside another without a field name. The inner type's fields and methods are promoted to the outer type.",
    diagram: "type Employee struct {\n  Person        // promoted fields\n  ID int\n}",
    docs: "https://go.dev/doc/effective_go#embedding",
    video: "https://go.dev/tour/methods/10",
  },
  error: {
    title: "error interface",
    firstChapter: 6,
    patterns: ["error interface", "`error`", "errors in Go"],
    summary:
      "Go's built-in error type is an interface with one method: `Error() string`. Functions return `(value, error)` instead of throwing exceptions.",
    diagram: "result, err := doWork()\nif err != nil { return err }",
    docs: "https://go.dev/blog/error-handling-and-go",
    video: "https://www.youtube.com/watch?v=4XLyN4yCPT0",
  },
  defer: {
    title: "defer",
    firstChapter: 6,
    patterns: ["`defer`", "defer"],
    summary:
      "Schedules a function call to run when the surrounding function returns — ideal for closing files, unlocking mutexes, or cleanup.",
    diagram: "f, _ := os.Open(\"f.txt\")\ndefer f.Close()  // runs on return",
    docs: "https://go.dev/tour/flowcontrol/12",
    video: "https://go.dev/tour/flowcontrol/12",
  },
  panic: {
    title: "panic",
    firstChapter: 6,
    patterns: ["`panic`", "panic"],
    summary:
      "Stops normal execution and unwinds the stack. Use for unrecoverable programmer errors — not for expected failures (use `error` instead).",
    docs: "https://go.dev/blog/defer-panic-and-recover",
    video: "https://go.dev/blog/defer-panic-and-recover",
  },
  recover: {
    title: "recover",
    firstChapter: 6,
    patterns: ["`recover`", "recover"],
    summary:
      "Catches a panic inside a deferred function, allowing the program to continue instead of crashing.",
    docs: "https://go.dev/blog/defer-panic-and-recover",
    video: "https://go.dev/blog/defer-panic-and-recover",
  },
  "error-wrapping": {
    title: "Error wrapping (%w)",
    firstChapter: 6,
    patterns: ["%w", "errors.Is", "errors.As"],
    summary:
      "`fmt.Errorf(\"...: %w\", err)` wraps an error so callers can test the chain with `errors.Is` and `errors.As`.",
    diagram: "return fmt.Errorf(\"open: %w\", err)",
    docs: "https://pkg.go.dev/errors",
    video: "https://www.youtube.com/watch?v=4XLyN4yCPT0",
  },
  goroutine: {
    title: "Goroutine",
    firstChapter: 7,
    patterns: ["goroutine", "goroutines"],
    summary:
      "A lightweight thread managed by the Go runtime. Start one with `go f()` — thousands can run concurrently with low overhead.",
    diagram: "go fetch()   // runs concurrently\nmain continues...",
    docs: "https://go.dev/tour/concurrency/1",
    video: "https://www.youtube.com/watch?v=YS4e4q9oBaU",
  },
  channel: {
    title: "Channel",
    firstChapter: 7,
    patterns: ["channel", "channels"],
    summary:
      "A typed conduit for sending values between goroutines. `ch <- v` sends; `v := <-ch` receives. Unbuffered channels synchronize sender and receiver.",
    diagram: "ch := make(chan int)\ngo func() { ch <- 42 }()\nv := <-ch",
    docs: "https://go.dev/tour/concurrency/2",
    video: "https://www.youtube.com/watch?v=YS4e4q9oBaU",
  },
  select: {
    title: "select",
    firstChapter: 7,
    patterns: ["`select`", "select"],
    summary:
      "Waits on multiple channel operations — like a switch for channels. Useful for timeouts, cancellation, and multiplexing.",
    diagram: "select {\ncase v := <-ch: ...\ncase <-time.After(t): ...\n}",
    docs: "https://go.dev/tour/concurrency/5",
    video: "https://www.youtube.com/watch?v=YS4e4q9oBaU",
  },
  "buffered-channel": {
    title: "Buffered channel",
    firstChapter: 7,
    patterns: ["buffered channel", "make(chan"],
    summary:
      "`make(chan T, n)` creates a channel with room for `n` values without blocking. Sends block only when the buffer is full.",
    diagram: "ch := make(chan int, 3)\nch <- 1; ch <- 2  // no receiver yet",
    docs: "https://go.dev/tour/concurrency/3",
    video: "https://go.dev/tour/concurrency/3",
  },
  interface: {
    title: "Interface",
    firstChapter: 8,
    patterns: ["interface", "interfaces"],
    summary:
      "A set of method names. A type satisfies an interface implicitly by implementing those methods — no `implements` keyword.",
    diagram: "type Speaker interface {\n  Speak() string\n}",
    docs: "https://go.dev/tour/methods/9",
    video: "https://www.youtube.com/watch?v=8uiZC0l4Ajw",
  },
  "type-assertion": {
    title: "Type assertion",
    firstChapter: 8,
    patterns: ["type assertion", "type switch"],
    summary:
      "Extract the concrete type from an interface value: `v, ok := x.(T)`. A type switch handles multiple concrete types.",
    diagram: "dog, ok := animal.(Dog)\nswitch v := animal.(type) { ... }",
    docs: "https://go.dev/tour/methods/15",
    video: "https://go.dev/tour/methods/15",
  },
  any: {
    title: "any (empty interface)",
    firstChapter: 8,
    patterns: ["`any`", "interface{}"],
    summary:
      "`any` is an alias for `interface{}` — a value of any type. Use sparingly; prefer generics or concrete interfaces when possible.",
    docs: "https://pkg.go.dev/builtin#any",
    video: "https://go.dev/tour/methods/14",
  },
  "io-reader": {
    title: "io.Reader",
    firstChapter: 8,
    patterns: ["io.Reader", "Reader interface"],
    summary:
      "A one-method interface (`Read([]byte) (int, error)`). Files, network connections, and strings can all be readers — polymorphism via small interfaces.",
    docs: "https://pkg.go.dev/io#Reader",
    video: "https://go.dev/tour/methods/9",
  },
  generics: {
    title: "Generics",
    firstChapter: 9,
    patterns: ["generic", "generics", "Generics"],
    summary:
      "Type parameters let you write functions and types that work with many types while staying type-safe — added in Go 1.18.",
    diagram: "func Min[T ~int | ~float64](a, b T) T { ... }",
    docs: "https://go.dev/doc/tutorial/generics",
    video: "https://www.youtube.com/watch?v=fTKsaPiThwM",
  },
  "type-parameter": {
    title: "Type parameter",
    firstChapter: 9,
    patterns: ["type parameter", "type parameters", "[T "],
    summary:
      "A placeholder type in square brackets: `func Print[T any](v T)`. Callers can omit type args when the compiler can infer them.",
    docs: "https://go.dev/doc/tutorial/generics",
    video: "https://www.youtube.com/watch?v=fTKsaPiThwM",
  },
  constraint: {
    title: "Type constraint",
    firstChapter: 9,
    patterns: ["constraint", "constraints", "comparable"],
    summary:
      "Limits which types a type parameter may be. `comparable` allows `==`; union constraints like `~int | ~float64` restrict underlying types.",
    diagram: "type Number interface {\n  ~int | ~float64\n}",
    docs: "https://go.dev/doc/tutorial/generics",
    video: "https://www.youtube.com/watch?v=fTKsaPiThwM",
  },
  module: {
    title: "Go module",
    firstChapter: 10,
    patterns: ["module", "go.mod", "go mod"],
    summary:
      "A versioned unit of Go code identified by a module path in `go.mod`. `go mod init` creates one; `go mod tidy` syncs dependencies.",
    diagram: "module github.com/you/app\n\ngo 1.22",
    docs: "https://go.dev/doc/modules/managing-dependencies",
    video: "https://www.youtube.com/watch?v=1MXIGY7Gk4E",
  },
  export: {
    title: "Exported names",
    firstChapter: 10,
    patterns: ["exported", "Exported", "capital letter"],
    summary:
      "Names starting with an uppercase letter are exported (public to other packages). Lowercase names are package-private.",
    diagram: "func Hello() {}  // exported\nfunc helper() {} // private",
    docs: "https://go.dev/tour/basics/3",
    video: "https://go.dev/tour/basics/3",
  },
  "table-driven-test": {
    title: "Table-driven test",
    firstChapter: 11,
    patterns: ["table-driven", "table driven"],
    summary:
      "A slice of test cases looped in one test function. Keeps inputs and expected outputs together — idiomatic Go testing style.",
    diagram: "cases := []struct{ in, want int }{...}\nfor _, tc := range cases { ... }",
    docs: "https://go.dev/wiki/TableDrivenTests",
    video: "https://www.youtube.com/watch?v=ndmB0bj7-Uw",
  },
  subtest: {
    title: "Subtest (t.Run)",
    firstChapter: 11,
    patterns: ["t.Run", "subtest", "subtests"],
    summary:
      "`t.Run(name, func(t *testing.T){...})` groups related checks. Failures show the subtest name; you can run one subtest with `go test -run`.",
    docs: "https://pkg.go.dev/testing#T.Run",
    video: "https://www.youtube.com/watch?v=ndmB0bj7-Uw",
  },
  context: {
    title: "context.Context",
    firstChapter: 12,
    patterns: ["context.Context", "context", "Context"],
    summary:
      "Carries deadlines, cancellation signals, and request-scoped values across API boundaries. Always pass `ctx` as the first parameter in servers and clients.",
    diagram: "ctx, cancel := context.WithTimeout(parent, 2*time.Second)\ndefer cancel()",
    docs: "https://pkg.go.dev/context",
    video: "https://www.youtube.com/watch?v=LSzR0VE-Rcw",
  },
  cancellation: {
    title: "Cancellation",
    firstChapter: 12,
    patterns: ["cancellation", "WithCancel", "ctx.Done"],
    summary:
      "When a context is canceled, `ctx.Done()` closes and `ctx.Err()` returns `context.Canceled`. Child contexts inherit parent cancellation.",
    docs: "https://pkg.go.dev/context#WithCancel",
    video: "https://www.youtube.com/watch?v=LSzR0VE-Rcw",
  },
  "http-handler": {
    title: "HTTP handler",
    firstChapter: 13,
    patterns: ["http.Handler", "HandleFunc", "ResponseWriter"],
    summary:
      "A function `func(w http.ResponseWriter, r *http.Request)` that writes a response. `http.HandleFunc` registers routes on the default mux.",
    diagram: "http.HandleFunc(\"/hi\", func(w,r){\n  fmt.Fprint(w, \"ok\")\n})",
    docs: "https://pkg.go.dev/net/http#HandleFunc",
    video: "https://www.youtube.com/watch?v=Vlie-srOU8c",
  },
  servemux: {
    title: "ServeMux",
    firstChapter: 13,
    patterns: ["ServeMux", "mux"],
    summary:
      "An HTTP request router. Go 1.22+ supports method and path patterns like `GET /items/{id}` with `r.PathValue(\"id\")`.",
    docs: "https://pkg.go.dev/net/http#ServeMux",
    video: "https://www.youtube.com/watch?v=Vlie-srOU8c",
  },
  json: {
    title: "JSON encoding",
    firstChapter: 14,
    patterns: ["JSON", "json", "Marshal", "Unmarshal"],
    summary:
      "`encoding/json` converts Go structs to JSON and back. Struct tags like `` `json:\"name\"` `` control field names in the output.",
    diagram: 'type User struct { Name string `json:"name"` }',
    docs: "https://go.dev/blog/json",
    video: "https://www.youtube.com/watch?v=SAucWgNB0cM",
  },
  "struct-tag": {
    title: "Struct tag",
    firstChapter: 14,
    patterns: ["struct tag", "json:\"", "`json:"],
    summary:
      "A string literal after a struct field that metadata packages read via reflection. `json:\"name\"` maps the field to the JSON key `name`.",
    diagram: 'Name string `json:"name" xml:"name"`',
    docs: "https://go.dev/blog/json",
    video: "https://www.youtube.com/watch?v=SAucWgNB0cM",
  },
};

/** Terms introduced per chapter, longest patterns first for greedy matching. */
function getTermsForChapter(chapterId) {
  return Object.entries(GLOSSARY)
    .filter(([, t]) => t.firstChapter === chapterId)
    .map(([id, t]) => ({ id, ...t }))
    .sort((a, b) => {
      const al = Math.max(...a.patterns.map((p) => p.length));
      const bl = Math.max(...b.patterns.map((p) => p.length));
      return bl - al;
    });
}
