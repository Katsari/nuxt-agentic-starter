# UI microcopy and content design

Read this when writing, editing, or auditing any user-facing interface text:
buttons, links, headings, labels, placeholders, form errors, dialogs, toasts,
empty states, onboarding, settings, tooltips, or locale files (`en.json`,
`es.json`, and similar).

Every UI string must help the user finish a task without guessing what happens
next.

## Core rules

1. **Sentence case everywhere.** Buttons, titles, menu items, tabs, labels, and
   toasts use Sentence case ("Save changes", "Billing settings"), not Title Case
   ("Save Changes"). Proper nouns keep their capitals.
2. **Front-load meaning.** Put the key word in the first two words so users
   scanning a list or dialog spot it immediately.
3. **One term per concept.** Pick one word across the whole product ("Sign in" or
   "Log in", never both; "Workspace" or "Organization", never both). Keep a
   short glossary when the product has domain terms.
4. **No "please" in controls or routine prompts.** Reserve "please" for genuine
   inconveniences caused by the product, such as outages or lost work.
5. **Numerals and real plurals.** Write numbers as numerals ("3 files", not
   "three files"). Use `Intl.PluralRules` or proper i18n plural keys instead of
   `file(s)` or `item(s)`.
6. **Contractions and inclusive language.** Use natural contractions ("Can't
   connect", "You're offline"). Prefer clear inclusive terms ("allowlist" and
   "denylist", not "whitelist" and "blacklist").
7. **Leave room for translation.** Keep buttons to 1 to 3 words (under 24
   characters), tabs and nav labels to 1 to 2 words, and toast messages under 80
   characters so Spanish, German, or French translations do not wrap or clip.

## Patterns by UI element

### Buttons and actions
- Use **verb + object**: "Save changes", "Create token", "Delete project",
  "Pay $240".
- Never use vague labels: "OK", "Submit", "Yes", "No", "Click here", or "Learn
  more" alone without context.

### Error messages (inline and banner)
- Maximum **two short sentences**:
  1. Say what happened in plain words.
  2. Say how to fix it or what to do next.
- Never show "Something went wrong", "Invalid input", "Error 402", or raw
  `error.message` and stack traces.
- Example: "That email address is missing an @ symbol. Check the spelling and
  try again."

### Destructive confirmations
- If the action can be undone, skip the dialog and show a toast with **Undo**.
- When irreversible, use a confirmation dialog with:
  - **Title:** Action plus the exact thing (`Delete "Q4 roadmap"?`). Never ask
    "Are you sure?".
  - **Body:** One sentence stating what is removed and whether it can be
    recovered.
  - **Primary button:** Repeat the destructive verb ("Delete roadmap"), paired
    with "Cancel".

### Empty states
- State what will appear here once populated, and offer one clear primary action
  to create or import the first item.
- Avoid dead-end "No data" or "Nothing here yet" boxes with no next step.

### Toasts and status notifications
- Lead with the **thing + past-tense verb**: "Ada Lin removed from Design",
  "API key copied", "Draft saved".
- Add an **Undo** action whenever the change is reversible.
- Never write "Success!" or "Operation completed successfully".

### Form labels and placeholders
- Every input has a visible `<label>`. Never rely on placeholder text as the
  label.
- Placeholders show a concrete **example** ("you@company.com", "my-worker-app"),
  not instructions. Put format rules and constraints in helper text below the
  field.

## Tone by moment

| Moment | Tone | Example |
| --- | --- | --- |
| **Routine** | Neutral, brief, direct | "Filter by status" |
| **Success** | Calm, factual, no exclamation overload | "Invoice sent to billing@acme.com" |
| **Waiting** | Specific about what is happening | "Deploying to Cloudflare Workers..." |
| **Error** | Calm, blame-free, actionable | "Card declined. Try another card or contact your bank." |
| **Destructive** | Serious, exact, zero humor | "Delete project? All 12 deployments will be removed permanently." |
| **Onboarding** | Concrete, action-led | "Connect a repository to preview every pull request." |
