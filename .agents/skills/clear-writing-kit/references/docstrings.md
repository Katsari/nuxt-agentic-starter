# Docstring formats by language

Read this when you write or fix a docstring and you need the format for a
specific language. The writing rules in `SKILL.md` still apply inside every
example here.

Contents:

- Python
- ORM models and framework overrides
- JavaScript and TypeScript
- Vue and Nuxt components
- Ruby
- Shared rules

---

## Python

Use Google style, because it reads as prose and it renders in most doc tools.
Follow PEP 257 for the mechanics: triple double quotes, a one line summary, a
blank line, then the body.

```python
def reconcile_payment(payment, invoices, tolerance=0.01):
    """Match a payment against one or more invoices.

    Amounts are compared in the payment currency after conversion at the
    payment date rate, so a small rounding gap is normal. Anything inside
    tolerance is written off automatically.

    Args:
        payment: An account.payment record in posted state.
        invoices: A list of Invoice objects to match against.
        tolerance: Largest gap to write off, in the payment currency.

    Returns:
        True if every invoice was fully reconciled, False if a balance is left.

    Raises:
        ValidationError: If the payment currency differs from every invoice.
    """
```

Skip a section when it does not apply. A function that raises nothing gets no
Raises section.

For a module, put a short docstring at the top saying what the module is for
and who calls it.

## ORM models and framework overrides

Models and framework hooks need a different emphasis, because the framework
already explains the mechanics and the reader needs the meaning.

- A model class says what the record represents in the business, not what the
  table holds. "One weighing event on a scale" beats "Weighing table".
- A computed or derived field says what triggers the recompute and what the
  value means.
- An overridden method says why you override. The reader can go read the parent
  method themselves, so do not summarise it.
- Any string the framework shows to an end user, such as a help text or a label,
  is written for the person clicking in the interface, not for a developer.

```python
class Weighing(models.Model):
    """One weighing event recorded by a scale.

    A weighing is created by the scale driver, not by a user, so it becomes
    read only in the interface once the operator confirms it.
    """

    net_weight = models.FloatField(
        help_text="Gross weight minus the tare of the container, in kilograms.",
    )

    def save(self, *args, **kwargs):
        """Round the net weight to the scale's certified precision before saving.

        Legal trade rules reject a stored weight more precise than the device
        is certified for, so rounding happens here rather than at display time.
        """
```

## JavaScript and TypeScript

Use JSDoc. In TypeScript, do not repeat types that are already in the
signature. Describe meaning instead.

```javascript
/**
 * Fetch orders for a customer, newest first.
 *
 * The API caps a page at 100 orders and ignores a larger limit without
 * saying so, so this function pages internally.
 *
 * @param {string} customerId - Customer id from the ERP, not the shop id.
 * @param {number} [limit=50] - Orders to return in total, across pages.
 * @returns {Promise<Order[]>} Orders sorted by creation date, newest first.
 * @throws {AuthError} When the token has expired.
 */
```

TypeScript version, without the type noise:

```typescript
/**
 * Fetch orders for a customer, newest first.
 *
 * The API caps a page at 100 orders and ignores a larger limit without
 * saying so, so this function pages internally.
 *
 * @param customerId - Customer id from the ERP, not the shop id.
 * @param limit - Orders to return in total, across pages.
 * @throws AuthError when the token has expired.
 */
```

## Vue and Nuxt components

A component gets a short block comment at the top of the file. Say what the
component is for and any rule the parent has to respect.

```vue
<script setup>
/**
 * Weight display for the scale screen.
 *
 * Updates on every websocket frame, roughly ten times a second, so keep the
 * template cheap. The parent owns the connection and passes the last frame in.
 */
</script>
```

Document props through their definitions, not in a separate list that will
drift:

```javascript
const props = defineProps({
  // Weight in kilograms. Null while the scale is still settling.
  weight: { type: Number, default: null },
})
```

Composables get the same treatment as a function: one line on what it does,
then what it returns and when it runs.

## Ruby

Use YARD.

```ruby
# Close a production order and post the material consumption.
#
# Consumption is posted at the standard cost of the closing date, not the
# start date, because the plants revalue stock monthly.
#
# @param order [ProductionOrder] must be in the :running state
# @param closed_at [Time] defaults to now
# @return [Boolean] true when the order closed and the entries posted
# @raise [InvalidStateError] if the order is already closed
def close!(order, closed_at: Time.current)
```

## Shared rules

These hold in every language:

1. The first line is one sentence. No trailing "This function ...".
2. Say units, currency, time zone, and format. Write "in kilograms", "in UTC",
   "ISO 8601 date string". Readers guess these wrong more than anything else.
3. Say what a null, empty, or missing value means, if it can happen.
4. Say what the function changes outside itself: a write to the database, a
   file, an external call. Silent side effects are the main thing readers miss.
5. Do not document the obvious parameter. `user_id` needs no line saying "the
   id of the user". Document `user_id` when it is the ERP id and not the app id.
6. Do not paste the implementation into the docstring. If it changes, the
   docstring lies.
