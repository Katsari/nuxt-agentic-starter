# Technical documentation, ADRs, PRs, and release notes

Read this when creating, restructuring, or reviewing technical documentation,
READMEs, API references, ADRs, commit messages, PR descriptions, or release
notes. All prose rules in `SKILL.md` still apply.

## 1. Pick one Diataxis document type

Every documentation page serves one job. Mixing two types makes the page harder
to scan and harder to maintain. Identify the reader's need before writing:

| Reader signal | Type | Goal |
| --- | --- | --- |
| "I am new to X, walk me through it" | **Tutorial** | Learning by doing |
| "How do I accomplish X?" | **How-to guide** | Solving a concrete task |
| "What are the options, types, or endpoints?" | **Reference** | Accurate lookup |
| "Why does X work this way?" | **Explanation** | Understanding tradeoffs |

### Type-specific patterns

- **Tutorials (learning-oriented):**
  - Start the title with a verb ("Build your first edge API").
  - Follow one path: Goal, Prerequisites, Numbered steps with a verifiable
    result at each step, Final outcome.
  - Minimize theory and maximize doing. A beginner must finish without guessing.
- **How-to guides (task-oriented):**
  - Name the goal in the title ("Configure Cloudflare D1 bindings").
  - Assume the reader already knows the basics. Give the shortest reliable path
    to the goal and link to Reference for extra options.
- **Reference (information-oriented):**
  - Match the structure of the code or API. Stay neutral, complete, and
    scannable with tables, signatures, exact defaults, return types, and error
    codes.
  - Keep tutorials and opinions out of reference tables.
- **Explanation (understanding-oriented):**
  - Cover architecture, design decisions, tradeoffs, and alternatives that were
    rejected.
  - Link to How-to guides or Reference for commands instead of repeating steps.

## 2. Engineering artifacts (READMEs, ADRs, PRs, release notes)

- **Stand-alone artifacts only.** Never mention the chat, prompt, agent session,
  or "as discussed". Write for an engineer opening the repo six months later.
- **Verify every claim against the code or diff.** Check file paths, command
  names, default values, flags, performance numbers, and failure modes. Never
  claim a change "improves performance" or "increases reliability" without
  naming the exact mechanism or measurement.
- **Respect repository conventions first.** Before editing a PR description,
  changelog, or commit message, check `.github/PULL_REQUEST_TEMPLATE.md`,
  `CONTRIBUTING.md`, or commitlint config. Keep required headings and prefixes.
- **Show options that lost in ADRs and design docs.** State the decision in the
  first paragraph, list the constraints, name the rejected alternatives with why
  they lost, and state the consequences.
- **Mark guesses and limits explicitly.** If a benchmark ran locally only, or a
  limit is an estimate, state that directly.
- **Drop condescending words.** Never write "easy", "simply", "just", or
  "obviously" before a command or configuration step.
- **Keep snippets runnable.** Include required imports or context so a reader
  can paste and run the example without hidden setup.
