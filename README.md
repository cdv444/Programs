# Tall Order

A calorie tracker drawn as a picnic. Every food you log lands on a sandwich as a layer as thick as its calories, and the lid hangs from a balloon at your daily goal.

It is one file, `index.html`, with no build step. Open it in any browser.

## Using it

- **Add a food:** type what you ate and press Enter to take the top match. `2 eggs`, `half avocado` and `3 oz chicken breast` all work out the amount.
- **Not in the list:** put the calories after the name, like `birthday cake 400`, or just type `300`.
- **Repeat yourself:** the buttons under the search box learn what you usually have at each meal, and an empty meal offers a copy of the day before.
- **Change or delete:** tap a food in the list, or its layer on the sandwich.
- **Goal:** tap "Goal 2,000" to change it. The lid drops on when you are within 100 calories.
- **Ants:** one for each day in a row that you logged something.

The built-in list holds more than 200 common foods. Their calories are typical averages, so use the label's figure when you have one.

## Where the log is kept

- Opened as a file, the log stays in that browser (`localStorage`). Clearing site data erases it.
- Opened as a Claude artifact, it is saved privately to your Claude account, so it follows you between devices. "Ask Claude to estimate this" also works only there.

The two logs are separate. "Copy log as CSV" gives you a copy of either.
