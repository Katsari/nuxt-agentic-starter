# Before and after, by rule

Read this when you are revising someone else's text, when a rule in `SKILL.md`
is unclear in a specific case, or when the user asks why an edit was made. The
rule numbers match `SKILL.md`.

## Prose

**1. Answer first**
- Before: Let's look at what's happening here. Your auth flow has a few pieces,
  and the token check uses an older API.
- After: `verifyToken` in `src/auth.ts:42` calls a version of the jsonwebtoken
  API that no longer exists. Upgrade the package and rewrite that function.

**2. Common words**
- Before: We leverage the cache to unlock a more robust query experience.
- After: We use the cache, so repeated queries are faster.

**3. No em dashes**
- Before: The build is fast — it finishes in 10-20 seconds.
- After: The build is fast. It finishes in 10 to 20 seconds.

**4. No idioms or figurative phrasal verbs**
- Before: Let's circle back once you've spun up the container.
- After: Start the container, then tell me what the logs say.
- Before: The retry logic is baked into the client.
- After: The client retries automatically.
- Left alone: "Turn off the cache before you measure." Ordinary phrasal verb,
  and no single word says it better.

**5. One idea per sentence**
- Before: The parser reads the file, the validator checks the fields, and the
  writer saves the record, which means a bad field stops the save.
- After: The parser reads the file and the validator checks the fields. If a
  field is invalid, the writer never saves the record.

- Before: No entry is created when the destination is the same customer, the
  same branch, a single origin used in full, and nothing has been applied
  before.
- After: No entry is created when all four conditions hold: same customer,
  same branch, a single origin used in full, and no amount applied before.
  In that case only the linked document changes.

**6. Name the thing you mean**
- Before: That fixes the problem in most cases.
- After: Adding the `Authorization` header fixes the 401 on `/api/orders`.

**7. Define a term on first use**
- Before: The score is a calibrated proxy for whether the property holds.
- After: The score estimates how likely it is that the property holds.

**8. Describe the thing, not a picture of it**
- Before: The index is like a card catalog the optimizer flips through.
- After: The index is a sorted list of feature names. The optimizer looks up
  which feature matches a request.

- Before: The dialog fires when the button is hit, and the new record is born
  in draft, consuming the balance of the live account.
- After: The button opens the dialog. The new record is created in draft, and
  the balance of the account is reduced by the amount used.
- Before: The debit leg of the entry lives in the origin branch.
- After: The debit line of the entry is in the origin branch.

Technical terms stay when they are the exact name of the thing: "debit",
"entry", "draft" and "branch" are fine above. What goes is the figure, the
slang that gives a record a body. The same figure does not survive translation
either. A Spanish text that says "cuenta viva" has copied the English
"live account" word for word; the reader needs "cuenta con saldo".

The worse version of this failure is a comparison that turns into vocabulary.
It builds up over a long conversation: a metaphor gets introduced, both sides
start using its words as names, and every later sentence assumes the whole
picture is still loaded.

Before:
> The gatekeeper stopped letting anything into the waiting room, so the kitchen
> starved and every order aged out. Widen the gate, and let the kitchen pull
> straight from the waiting room instead of waiting to be handed a plate.

After:
> `validate_request` is rejecting every message, so nothing reaches `job_queue`
> and the workers sit idle until each job passes its timeout. Loosen the schema
> check in `validate_request`, and have the workers poll `job_queue` directly
> instead of waiting for the dispatcher to assign them work.

Nothing in the first version is factually wrong. It is unreadable because every
noun is a metaphor standing in for a function, a queue, or a process that has a
real name.

**9. No filler**
- Before: The cache stores results, highlighting its value for speed.
- After: The cache stores results, so repeated queries are faster.

**10. No AI sentence shapes**
- Before: It's not just a parser, it's a full toolchain.
- After: It is a parser and a formatter.
- Before: Does the tool keep the writer's voice? Does it make the argument
  stronger?
- After: We do not know yet whether the tool keeps the writer's voice.

**11. Attribute every claim**
- Before: Experts say this approach scales well.
- After: In our benchmark, the parser handled a million rows in 40 seconds.

**12. Plain formatting**
- Before: `## How To Install The Skill`
- After: `## How to install the skill`

## Code comments and docstrings

**13. Say why, not what**

Before:
```python
# increment the counter
counter += 1
```

After:
```python
# The vendor API counts a partial page as a full page, so we advance even
# when the page came back empty. See PROJ-2214.
counter += 1
```

**14. Write for a future reader, not for this conversation**

Before:
```python
# Adding the retry here as you asked, since the vendor call was flaky
# in the example you pasted.
for attempt in range(3):
```

After:
```python
# The vendor call fails intermittently under load and succeeds on retry.
# Three attempts covers every failure seen in production. See PROJ-2214.
for attempt in range(3):
```

The first version names a request, a person, and a moment. Six months later none
of that is recoverable, and the reader still does not know how many retries are
enough or why.

More of the same pattern to avoid:
- `# Fixed the bug you mentioned`
- `# Here we build the query`
- `# Updated to use the new API`
- `# This handles the edge case discussed above`

**15. Comment only the surprising**

Before:
```python
# Loop through the orders
for order in orders:
    total += order.amount
```

After: no comment. The loop is obvious. Save the comment for the line below it
that rounds in a way nobody expects.

**16. The reader knows the language, not the codebase**

Before:
```python
# Apply the standard adjustment.
```

After:
```python
# Subtract the travel allowance before tax, because the tax code treats it
# as exempt. See the payroll rules doc, section 4.
```

**17. Use the project's own names**
- Before: `# Look up the buyer link and cache it.`
- After: `# Look up customer_id and cache it.`

**18. A docstring states a contract**

Before:
```python
def split_order(order, max_lines=200):
    """Splits an order."""
```

After:
```python
def split_order(order, max_lines=200):
    """Split an order into several orders of at most max_lines lines.

    The original order is cancelled, not deleted, so the audit trail stays
    intact.

    Args:
        order: An Order in draft or confirmed state.
        max_lines: Maximum lines per resulting order. Must be 1 or more.

    Returns:
        A list of the new orders, oldest first.

    Raises:
        InvalidStateError: If the order has already shipped.
    """
```

**19. Keep comments true**
- Before: `# TODO: fix this later`
- After: `# TODO(PROJ-2214): remove once the vendor fixes pagination.`
