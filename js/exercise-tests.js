const PLAYGROUND_URL = "https://play.golang.org/compile";

const EXERCISE_CHECKS = {
  "Hello, Your Name": {
    tests: [{ name: "prints a Hello greeting", stdoutMatch: "^Hello,\\s+.+" }],
  },
  "Two Lines of Output": {
    tests: [
      { name: "prints the greeting", stdoutContains: ["Welcome to Go!"] },
      { name: "prints the year", stdoutContains: ["Year: 2026"] },
    ],
  },
  "Swap Two Variables": {
    tests: [{ name: "prints swapped values 20 then 10", stdoutMatch: "20\\s+10" }],
  },
  "Temperature Converter": {
    tests: [{ name: "prints 212", numbers: [212], epsilon: 0.01 }],
  },
  FizzBuzz: {
    tests: [
      {
        name: "FizzBuzz 1–15",
        stdoutEquals:
          "1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz",
      },
    ],
  },
  "Sum of Slice": {
    tests: [{ name: "prints 25", numbers: [25], epsilon: 0 }],
  },
  "Max of Two": {
    tests: [{ name: "prints max(14, 9) = 14", numbers: [14], epsilon: 0 }],
  },
  "Fibonacci Generator": {
    tests: [{ name: "prints first 8 Fibonacci numbers", stdoutMatch: "0\\s+1\\s+1\\s+2\\s+3\\s+5\\s+8\\s+13" }],
  },
  "Rectangle Area": {
    tests: [{ name: "prints area 20", numbers: [20], epsilon: 0.01 }],
  },
  "Bank Account": {
    tests: [{ name: "prints balance 120", numbers: [120], epsilon: 0.01 }],
  },
  "Safe Division": {
    tests: [{ name: "reports division-by-zero error", stdoutMatch: "error:.*(zero|divis)" }],
  },
  "Defer Cleanup": {
    tests: [
      { name: "prints processing then cleanup", stdoutEquals: "processing\ncleanup done" },
    ],
  },
  "Hello Goroutine": {
    tests: [{ name: "prints goroutine greeting", stdoutContains: ["Hello from goroutine!"] }],
  },
  "Sum Workers": {
    tests: [{ name: "prints combined sum 36", numbers: [36], epsilon: 0 }],
  },
  "Shape Interface": {
    tests: [{ name: "prints π·r² for r=2", numbers: [12.566370614359172], epsilon: 0.01 }],
  },
  Stringer: {
    tests: [{ name: "prints Ada (36)", stdoutMatch: "Ada\\s*\\(36\\)" }],
  },
  "Generic Min": {
    tests: [
      { name: "prints 2 then 1.5", stdoutMatch: "2\\s+1\\.5" },
    ],
  },
  "Map Keys": {
    tests: [
      { name: "prints key a", stdoutContains: ["a"] },
      { name: "prints key b", stdoutContains: ["b"] },
    ],
  },
  "Exported Helper": {
    tests: [{ name: "prints 42", numbers: [42], epsilon: 0 }],
  },
  "Module Path Recall": {
    tests: [{ name: "prints module line", stdoutContains: ["module github.com/you/myapp"] }],
  },
  "Test Abs": {
    tests: [{ name: "tests pass", stdoutContains: ["PASS"] }],
  },
  "Table-Driven Prefix": {
    tests: [{ name: "tests pass", stdoutContains: ["PASS"] }],
  },
  "Timeout Message": {
    tests: [{ name: "prints deadline exceeded", stdoutMatch: "deadline exceeded" }],
  },
  "Cancel a Worker": {
    tests: [{ name: "prints stopped", stdoutContains: ["stopped"] }],
  },
  "Handler Function": {
    tests: [{ name: "handler writes ok", stdoutEquals: "ok" }],
  },
  "Path Echo": {
    tests: [{ name: "echoes /alpha", stdoutEquals: "/alpha" }],
  },
  "Marshal User": {
    tests: [{ name: "JSON name is Go", stdoutMatch: '\\{\\s*"name"\\s*:\\s*"Go"\\s*\\}' }],
  },
  "Unmarshal Count": {
    tests: [{ name: "prints 7", numbers: [7], epsilon: 0 }],
  },
};

function normalizeOutput(text) {
  return String(text || "")
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n+$/g, "")
    .trim();
}

function extractNumbers(text) {
  const found = String(text || "").match(/-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/g);
  return found ? found.map(Number) : [];
}

async function compileAndRunGo(source) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  try {
    const res = await fetch(PLAYGROUND_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        version: "2",
        body: source,
        withVet: "true",
      }),
      signal: controller.signal,
    });
    if (!res.ok) {
      throw new Error("Go compiler HTTP " + res.status);
    }
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

function collectPlaygroundOutput(result) {
  let stdout = "";
  let stderr = "";
  for (const event of result.Events || []) {
    if (event.Kind === "stderr") stderr += event.Message || "";
    else stdout += event.Message || "";
  }
  return {
    errors: (result.Errors || "").trim(),
    stdout,
    stderr,
    status: result.Status,
  };
}

function runOneAssertion(test, output) {
  const stdout = output.stdout;
  const norm = normalizeOutput(stdout);

  if (test.stdoutEquals !== undefined) {
    const expected = normalizeOutput(test.stdoutEquals);
    if (norm !== expected) {
      return {
        ok: false,
        detail: `expected:\n${expected}\n\ngot:\n${norm || "(empty)"}`,
      };
    }
  }

  if (test.stdoutContains) {
    const hay = test.ignoreCase ? stdout.toLowerCase() : stdout;
    for (const needle of test.stdoutContains) {
      const n = test.ignoreCase ? needle.toLowerCase() : needle;
      if (!hay.includes(n)) {
        return { ok: false, detail: `stdout missing ${JSON.stringify(needle)}\n\ngot:\n${norm || "(empty)"}` };
      }
    }
  }

  if (test.stdoutMatch) {
    const re = new RegExp(test.stdoutMatch, test.flags || "is");
    if (!re.test(stdout) && !re.test(norm)) {
      return { ok: false, detail: `stdout did not match /${test.stdoutMatch}/\n\ngot:\n${norm || "(empty)"}` };
    }
  }

  if (test.numbers) {
    const got = extractNumbers(stdout);
    for (let i = 0; i < test.numbers.length; i++) {
      const want = test.numbers[i];
      const actual = got[i];
      const eps = test.epsilon == null ? 1e-6 : test.epsilon;
      if (actual === undefined || Math.abs(actual - want) > eps) {
        return {
          ok: false,
          detail: `expected number ${want} (slot ${i + 1}), got ${actual === undefined ? "nothing" : actual}\n\nstdout:\n${norm || "(empty)"}`,
        };
      }
    }
  }

  return { ok: true };
}

function gradeCompiledRun(playResult, spec) {
  const output = collectPlaygroundOutput(playResult);

  if (output.errors) {
    return {
      ok: false,
      compileFailed: true,
      message: "The Go compiler rejected this program.",
      compiler: output.errors,
      cases: [],
    };
  }

  if (output.stderr && /panic:/i.test(output.stderr)) {
    return {
      ok: false,
      compileFailed: false,
      message: "The program panicked at runtime.",
      compiler: output.stderr,
      cases: [],
    };
  }

  const cases = (spec.tests || []).map((test) => {
    const result = runOneAssertion(test, output);
    return { name: test.name, ok: result.ok, detail: result.detail || "" };
  });

  const failed = cases.filter((c) => !c.ok);
  const ok = cases.length > 0 && failed.length === 0;

  return {
    ok,
    compileFailed: false,
    message: ok
      ? `Compiled and passed ${cases.length} test${cases.length === 1 ? "" : "s"}.`
      : `${failed.length} test${failed.length === 1 ? "" : "s"} failed after a successful compile.`,
    compiler: "",
    stdout: normalizeOutput(output.stdout),
    cases,
  };
}
