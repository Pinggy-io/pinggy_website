---
title: "ty 1.0 vs mypy: I Ran Both on Flask's Source"
description: "ty 1.0, Astral's Rust type checker for Python, checked Flask in 0.14 s where a cold mypy run took 4.2 s. It also reported 95 diagnostics on code mypy calls clean. Here is why, and how to adopt it."
date: 2026-12-02T19:00:00+05:30
lastmod: 2026-12-02T19:00:00+05:30
draft: false
tags: ["Python", "developer tools", "open source", "rust", "CLI tools"]
eyebrow: "ty"
og_image: "images/ty_1_0_vs_mypy_on_flask/ty_1_0_vs_mypy_on_flask_banner.webp"
schemahowto: "PHNjcmlwdCB0eXBlPSJhcHBsaWNhdGlvbi9sZCtqc29uIj4KewogICJAY29udGV4dCI6ICJodHRwczovL3NjaGVtYS5vcmciLAogICJAdHlwZSI6ICJUZWNoQXJ0aWNsZSIsCiAgImhlYWRsaW5lIjogInR5IDEuMCB2cyBteXB5OiBJIFJhbiBCb3RoIG9uIEZsYXNrJ3MgU291cmNlIiwKICAiZGVzY3JpcHRpb24iOiAidHkgMS4wLCBBc3RyYWwncyBSdXN0IHR5cGUgY2hlY2tlciBmb3IgUHl0aG9uLCBjaGVja2VkIEZsYXNrIGluIDAuMTQgcyB3aGVyZSBhIGNvbGQgbXlweSBydW4gdG9vayA0LjIgcy4gSXQgYWxzbyByZXBvcnRlZCA5NSBkaWFnbm9zdGljcyBvbiBjb2RlIG15cHkgY2FsbHMgY2xlYW4uIEhlcmUgaXMgd2h5LCBhbmQgaG93IHRvIGFkb3B0IGl0LiIsCiAgImltYWdlIjogImh0dHBzOi8vcGluZ2d5LmlvL2ltYWdlcy90eV8xXzBfdnNfbXlweV9vbl9mbGFzay90eV8xXzBfdnNfbXlweV9vbl9mbGFza19iYW5uZXIud2VicCIsCiAgImF1dGhvciI6ICAgIHsgIkB0eXBlIjogIk9yZ2FuaXphdGlvbiIsICJuYW1lIjogIlBpbmdneSIgfSwKICAicHVibGlzaGVyIjogeyAiQHR5cGUiOiAiT3JnYW5pemF0aW9uIiwgIm5hbWUiOiAiUGluZ2d5IiwgInVybCI6ICJodHRwczovL3BpbmdneS5pbyIgfSwKICAiZGF0ZVB1Ymxpc2hlZCI6ICIyMDI2LTEyLTAyVDE5OjAwOjAwKzA1OjMwIiwKICAiZGF0ZU1vZGlmaWVkIjogIjIwMjYtMTItMDJUMTk6MDA6MDArMDU6MzAiLAogICJtYWluRW50aXR5T2ZQYWdlIjogeyAiQHR5cGUiOiAiV2ViUGFnZSIsICJAaWQiOiAiaHR0cHM6Ly9waW5nZ3kuaW8vYmxvZy90eV8xXzBfdnNfbXlweV9vbl9mbGFzay8iIH0sCiAgImFydGljbGVTZWN0aW9uIjogIkRldmVsb3BlciBUb29scyIsCiAgInByb2ZpY2llbmN5TGV2ZWwiOiAiSW50ZXJtZWRpYXRlIiwKICAia2V5d29yZHMiOiAidHkgMS4wLCB0eSB2cyBteXB5LCB0eSB0eXBlIGNoZWNrZXIsIEFzdHJhbCB0eSwgUHl0aG9uIHR5cGUgY2hlY2tlciwgdHkgdnMgcHlyaWdodCwgbWlncmF0ZSBmcm9tIG15cHkgdG8gdHksIHR5IGNoZWNrIC0tYWRkLWlnbm9yZSwgdHkgYmFzZWxpbmUiLAogICJhYm91dCI6IFsKICAgIHsgIkB0eXBlIjogIlNvZnR3YXJlQXBwbGljYXRpb24iLCAibmFtZSI6ICJ0eSIsICJkZXNjcmlwdGlvbiI6ICJQeXRob24gdHlwZSBjaGVja2VyIGFuZCBsYW5ndWFnZSBzZXJ2ZXIgd3JpdHRlbiBpbiBSdXN0IGJ5IEFzdHJhbCwgdmVyc2lvbiAxLjAuMCByZWxlYXNlZCBEZWNlbWJlciAxLCAyMDI2LiIgfSwKICAgIHsgIkB0eXBlIjogIlNvZnR3YXJlQXBwbGljYXRpb24iLCAibmFtZSI6ICJteXB5IiwgImRlc2NyaXB0aW9uIjogIlRoZSByZWZlcmVuY2UgUHl0aG9uIHR5cGUgY2hlY2tlciwgdmVyc2lvbiAyLjMuMCBpbiB0aGlzIGNvbXBhcmlzb24uIiB9LAogICAgeyAiQHR5cGUiOiAiVGhpbmciLCAibmFtZSI6ICJ0eXBlOiBpZ25vcmUgY29tbWVudHMiLCAiZGVzY3JpcHRpb24iOiAidHkgaG9ub3VycyBhIGJhcmUgdHlwZTogaWdub3JlIGFuZCB0eTotcHJlZml4ZWQgY29kZXMsIGFuZCBpZ25vcmVzIG15cHkgZXJyb3IgY29kZXMgaW5zaWRlIHRoZSBicmFja2V0cy4iIH0sCiAgICB7ICJAdHlwZSI6ICJUaGluZyIsICJuYW1lIjogIkRpYWdub3N0aWMgYmFzZWxpbmUiLCAiZGVzY3JpcHRpb24iOiAiQSBKU09OIGZpbGUgd3JpdHRlbiBieSB0eSBjaGVjayAtLXVwZGF0ZS1iYXNlbGluZSB0aGF0IGhpZGVzIGV4aXN0aW5nIGZpbmRpbmdzIHNvIENJIG9ubHkgZmFpbHMgb24gbmV3IG9uZXMuIiB9LAogICAgeyAiQHR5cGUiOiAiVGhpbmciLCAibmFtZSI6ICJGbGFzayIsICJkZXNjcmlwdGlvbiI6ICJUaGUgUHl0aG9uIHdlYiBmcmFtZXdvcmsgd2hvc2Ugc291cmNlIHRyZWUgd2FzIHR5cGUtY2hlY2tlZCB3aXRoIHR5LCBteXB5IGFuZCBweXJpZ2h0IGZvciB0aGUgdGltaW5ncy4iIH0KICBdCn0KPC9zY3JpcHQ+Cg=="
outputs:
  - HTML
  - AMP
---

{{< image "ty_1_0_vs_mypy_on_flask/ty_1_0_vs_mypy_on_flask_banner.webp" "Banner with the headline ty 1.0 vs mypy on Flask and a panel of median check times: ty 0.14 s, mypy cold 4.20 s, pyright 5.64 s" >}}

`ty check` finished Flask's `src` tree in 0.14 seconds on my machine. mypy, with Flask's own strict config and a cold cache, took 4.2 seconds on the same 27 files and printed `Success: no issues found`. ty printed `Found 95 diagnostics`. Both numbers are correct, and the gap between "clean" and "95" is the part worth understanding before you swap one checker for the other.

{{< link href="https://github.com/astral-sh/ty" >}}ty{{< /link >}} is the Python type checker and language server from Astral, the team behind uv and Ruff. It is written in Rust, MIT licensed, and {{< link href="https://astral.sh/blog/ty-1.0" >}}hit 1.0.0 on December 1{{< /link >}}. The repo sat at about 20.4k stars when I checked on December 2.

{{% tldr %}}

1. **ty 1.0 is about 30x faster than a cold mypy run on Flask**: 0.14 s against 4.20 s, median of 5 runs on a 4-vCPU Linux VM. A warm mypy cache closes that to 0.20 s for an unchanged tree.
2. **ty ignores mypy's error codes in `# type: ignore[code]`.** Only a bare `# type: ignore` or a `ty:`-prefixed code suppresses anything. 46 of the 95 diagnostics on Flask sit on lines mypy was already told to skip.
3. **You don't have to fix everything on day one.** `ty check --fix` removed 4 stale ignores, `ty check --add-ignore` wrote 91 `# ty: ignore[rule]` comments, and a JSON baseline (still in preview) hides existing findings without touching the code.
4. **There is no `--strict` and no plugin system.** ty does not flag missing annotations (use Ruff's `ANN` rules), and Pydantic, Django, attrs and pytest support is built in instead of pluggable.
5. **Try it without installing**: `uvx ty check` in any project with a `.venv`.

{{% /tldr %}}

## What ty 1.0 actually promises

The 1.0 label is mostly a statement about versioning. Under the {{< link href="https://docs.astral.sh/ty/reference/versioning/" >}}versioning policy{{< /link >}}, patch releases only fix bugs. Minor releases can change type-checking behaviour, update typeshed and add rules, so a jump from 1.0 to 1.1 may report new errors in code that passed yesterday. If you run ty in CI, pin the minor version.

On features, 1.0 ships a new generics solver, bidirectional inference, built-in support for Pydantic, Django, attrs and pytest, automatic fixes, and three editor additions (Go to Implementation, call and type hierarchies, file renaming). Astral reports 14 false positives and 13 false negatives on the Python typing conformance suite, against 190 and 109 for mypy. Treat that suite as a floor. It tests the typing spec, not teh code people write in practice.

Astral's published benchmarks compare ty to the other Rust checkers, Pyrefly and Zuban: fastest on 16 of 18 projects, with a geometric mean 1.46x ahead of Pyrefly. They say nothing about mypy, which is what most existing projects run. So I measured that myself.

## The test: Flask, checked three ways

Flask is a good subject because it takes typing seriously. Its `pyproject.toml` sets `strict = true` for mypy and its `typing` dependency group installs both mypy and pyright. The source is small enough (9,566 lines under `src`) that you can read every diagnostic.

```bash
git clone --depth 1 https://github.com/pallets/flask.git && cd flask   # commit 49943b5
uv sync --group typing        # mypy 2.3.0, pyright 1.1.411, Python 3.11.18
uv tool install ty@latest     # ty 1.0.0

ty check src tests/type_check
.venv/bin/mypy                # reads files and strict = true from pyproject.toml
.venv/bin/pyright --pythonpath .venv/bin/python
```

ty needs no configuration here. It finds `.venv` in the project root for third-party imports and reads `requires-python = ">=3.11"` to pick the Python version. Run it with `-vv` if you want to see which environment it chose.

I ran each checker 5 times on a 4-vCPU Xeon VM with 15 GB of RAM and took the median. For the cold mypy number I deleted `.mypy_cache` before every run.

{{< image "ty_1_0_vs_mypy_on_flask/ty_mypy_pyright_flask_timing.webp" "Bar chart of median time to type-check Flask: ty 1.0.0 0.14 s, mypy 2.3.0 with a warm cache 0.20 s, mypy cold 4.20 s, pyright 1.1.411 5.64 s" >}}

*Median wall-clock time to check Flask's `src` and `tests/type_check`. Data: measured for this post on Flask commit 49943b5, December 2.*

<table style="width:100%;border-collapse:collapse;">
<thead>
<tr>
  <th style="border:1px solid #ddd;padding:0.4em 0.4em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">Checker</th>
  <th style="border:1px solid #ddd;padding:0.4em 0.4em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">Median time</th>
  <th style="border:1px solid #ddd;padding:0.4em 0.4em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">Result</th>
</tr>
</thead>
<tbody>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.4em 0.4em;text-align:left;"><strong>ty 1.0.0</strong></td>
  <td style="border:1px solid #ddd;padding:0.4em 0.4em;text-align:left;">0.14 s</td>
  <td style="border:1px solid #ddd;padding:0.4em 0.4em;text-align:left;">95 diagnostics (87 errors, 8 warnings)</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.4em 0.4em;text-align:left;"><strong>mypy 2.3.0</strong>, warm cache</td>
  <td style="border:1px solid #ddd;padding:0.4em 0.4em;text-align:left;">0.20 s</td>
  <td style="border:1px solid #ddd;padding:0.4em 0.4em;text-align:left;">no issues</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.4em 0.4em;text-align:left;"><strong>mypy 2.3.0</strong>, cold</td>
  <td style="border:1px solid #ddd;padding:0.4em 0.4em;text-align:left;">4.20 s</td>
  <td style="border:1px solid #ddd;padding:0.4em 0.4em;text-align:left;">no issues</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.4em 0.4em;text-align:left;"><strong>pyright 1.1.411</strong></td>
  <td style="border:1px solid #ddd;padding:0.4em 0.4em;text-align:left;">5.64 s</td>
  <td style="border:1px solid #ddd;padding:0.4em 0.4em;text-align:left;">107 errors, 2 warnings</td>
</tr>
</tbody>
</table>

That is a 30x gap to cold mypy and 40x to pyright. The honest footnote is the warm row: mypy's incremental cache gets an unchanged tree down to 0.20 s, so on a small project where the cache survives between runs you won't feel much difference at the command line. You feel it in CI, where caches are often cold, on big monorepos, and in the editor, where the same engine answers every keystroke. Astral says the migration at OpenAI, where ty is now the default checker, gave a median 24x speedup and 73% lower peak memory.

The pyright count is from a plain run against the same venv, with no project config for it, so don't read it as "Flask fails pyright". It does show that three checkers looking at one codebase will give you three different answers.

## Why mypy says clean and ty says 95

Here is one of the 95:

```text
error[invalid-assignment]: Object of type `JSONProvider` is not assignable to attribute `json_module` of type `<module 'json'>`
   --> src/flask/testing.py:240:9
    |
240 |         response.json_module = self.application.json  # type: ignore[assignment]
    |         ^^^^^^^^^^^^^^^^^^^^
```

Look at the end of line 240. Flask's maintainers already know about this one and told mypy to skip it. ty reports it anyway, on purpose. The {{< link href="https://docs.astral.sh/ty/suppression/" >}}suppression docs{{< /link >}} spell out the rule: a bare `# type: ignore` silences everything on the line, but a code inside the brackets only counts if it carries a `ty:` prefix. `assignment` is a mypy code, so ty skips right past it.

{{< image "ty_1_0_vs_mypy_on_flask/ty_type_ignore_comment_rules.webp" "Table of four ignore comments showing that mypy and ty both honour a bare type: ignore, ty still reports a line marked type: ignore[assignment], mypy still reports a line marked ty: ignore[invalid-assignment], and a combined comment satisfies both" >}}

Flask's `src` and `tests/type_check` carry 91 `type: ignore` comments, 78 of them with a mypy code. 46 of ty's 95 diagnostics land on a line with one of those coded comments. So roughly half the list is not ty finding new bugs. It is ty declining to trust a suppression written for a different tool.

The design makes sense once you think about it. mypy's `attr-defined` and ty's `missing-attribute` aren't the same check with different names, and a comment that silences one shouldn't silently cover the other. It also means the first run on any mypy codebase will look worse than the code deserves.

The other half is real disagreement. A few examples from the Flask run:

- `missing-attribute` on `f.__name__` where `f` is typed `Callable[..., Any]`. A callable isn't guaranteed to have `__name__`; mypy lets it through, ty doesn't.
- `invalid-explicit-return` where a function declared to return `flask.wrappers.Response` returns werkzeug's base `Response`.
- 4 `unused-type-ignore-comment` warnings: blanket `# type: ignore` comments on lines where ty sees nothing wrong.
- 1 `deprecated` warning for a `@contextmanager` function annotated `-> Iterator[...]` instead of `-> Generator[...]`.

None of these is a crash waiting to happen in Flask. They are places where ty's model of Python is stricter, or just different. Budget time to read them before you decide which are noise.

## Three ways to adopt ty without fixing 95 things first

ty 1.0 has three tools for getting an existing codebase to a green run, and I tried each on Flask.

{{< image "ty_1_0_vs_mypy_on_flask/ty_adoption_fix_add_ignore_baseline.webp" "Flow from ty check with 95 diagnostics on Flask, to ty check --fix removing 4 stale ignores, then either ty check --add-ignore writing 91 comments in 15 files or ty check --update-baseline writing ty-baseline.json" >}}

**`ty check --fix`** applies the fixes ty is sure about. On Flask that meant deleting the 4 unused blanket ignores and nothing else: `Found 95 diagnostics (4 fixed, 91 remaining)`. Safe to run, small payoff.

**`ty check --add-ignore`** appends a rule-specific comment to every remaining line. It printed `Added 91 ignore comments` across 15 files, and it stacks politely with what's already there:

```python
return update_wrapper(wrapper, f)  # type: ignore[return-value]  # ty: ignore[invalid-explicit-return]
```

mypy still passed afterwards, so you can run both checkers side by side during a migration. The cost is a noisy diff and a codebase with two suppression dialects.

**A baseline** records the current findings in a JSON file and hides anything that matches it:

```bash
ty check --update-baseline --baseline ty-baseline.json   # Updated baseline ... with 95 diagnostics.
ty check --baseline ty-baseline.json                     # All checks passed!
```

For Flask the file was 13 KB. It stores the rule, the columns and a line count for each finding, not the line number, so edits elsewhere in a file don't invalidate it. You can set `baseline = "ty-baseline.json"` under `[tool.ty]` instead of passing the flag. Two caveats: the feature is marked preview, which under the versioning policy means it can change or disappear in any release, and the file's own `"version": 0` field says the same thing. If an upgrade can't read it, regenerate it.

My pick for a real project: `--fix`, then a baseline in CI so only new findings fail the build, and convert baseline entries to fixes or explicit `# ty: ignore[rule]` comments as you touch each file.

## What ty doesn't check

Speed aside, there are gaps you should know about before deleting `mypy` from your dev dependencies.

**No strict mode.** There is no `--strict` flag. ty always checks the bodies of unannotated functions, but it won't complain that the annotations are missing. Take this file:

```python
def total(items):
    subtotal = sum(item["price"] for item in items)
    return subtotal + "1"


def label(user_id: int | None) -> str:
    return "user-" + user_id
```

ty flags line 7 (`Unsupported + operation`, with `int | None` pointed out) and says nothing about `total`. `items` has no annotation, so it is `Unknown`, and everything derived from it is `Unknown` too. Plain mypy behaves teh same way here. `mypy --strict` adds `Function is missing a type annotation`, and that is the check ty has no rule for. The {{< link href="https://docs.astral.sh/ty/coming-from-mypy-or-pyright/" >}}migration guide{{< /link >}} sends you to Ruff's `ANN` rules for it, and suggests a rule set that approximates the rest of strict mode:

```toml
[tool.ty.rules]
dynamic-function-decorator-return = "error"
missing-type-argument = "error"
possibly-unresolved-reference = "warn"
unsound-return = "error"

[tool.ruff.lint]
extend-select = ["ANN", "PYI"]
```

With those four ty rules on, Flask went from 95 diagnostics to 125.

**No plugins.** mypy plugins don't carry over, and ty has no plugin API of its own. Support for Pydantic, Django, attrs and pytest is compiled in. For Django that currently means installing `django-types` (not `django-stubs`, which isn't supported yet), and the {{< link href="https://docs.astral.sh/ty/features/third-party/django/" >}}Django page{{< /link >}} lists what's missing: reverse relations including `related_name`, field names in queries, and model constructor arguments. If your codebase leans on SQLAlchemy's mypy plugin or a home-grown one, test before you commit.

**Return types of unannotated functions are `Unknown` by default.** Inference is opt-in, with `analysis.return-type-inference = "always"`. Without it, calling an unannotated helper gives you a value ty knows nothing about, and errors downstream of it go unreported.

**Inference can shift between releases.** Because minor versions are allowed to change checking behaviour, people who followed the betas saw code that passed one week fail the next. 1.0 slows that down but doesn't promise it away.

## Where it stands next to mypy and pyright

mypy is still the default in the ecosystem by a wide margin. Astral's own audit of the 25,000 most-downloaded PyPI packages found ty in 11.6% of the repositories that use a type checker, third behind mypy and pyright. Among repositories created in the last year it was 22.6% for ty, 26.0% for pyright and 62.9% for mypy. ty's monthly PyPI downloads went from 1.7M to 49.6M in the year to October, which is fast, and still a quarter of mypy's 198.7M.

One more thing some teams will weigh: Astral {{< link href="https://openai.com/index/openai-to-acquire-astral" >}}agreed in March to be acquired by OpenAI{{< /link >}}. The tools stay MIT licensed, so a fork is always possible, but the roadmap is set by a company whose main product isn't Python tooling.

Where I'd use it today: as the editor language server for any project, since nothing breaks if it disagrees with CI, and as the CI checker for new projects that don't need a mypy plugin. For an existing strict-mypy codebase I'd run both for a while and let the baseline shrink before I removed mypy. Library authors have a seperate reason to add it: your users will run ty against your annotations whether you do or not.

## Run it on your own repo

The whole experiment takes about a minute, and nothing gets written to your project unless you pass `--fix`, `--add-ignore` or `--update-baseline`:

```bash
cd your-project                         # needs a .venv, or pass --python
uvx ty check --output-format concise | tail -1    # how many diagnostics
grep -rn 'type: ignore\[' --include='*.py' . | wc -l   # how many mypy-coded ignores
```

If the second number is close to the first, most of what ty reports is suppression mismatch and the migration is mechanical. If the first is much bigger, read a sample: `ty explain rule <name>` prints what a rule checks and why. Either way you'll know in under a second whether the switch is an afternoon or a quarter.
