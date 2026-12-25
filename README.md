# Tall Order

A calorie, protein and strength tracker for losing fat and keeping muscle. Plain HTML, CSS and JavaScript, with no build step: open `index.html` in a browser to run it.

## What it does

- **Plan** turns age, height, weight, goal and activity into a daily calorie and protein target.
- **Today** logs food by search, by typing (`2 eggs`, `burger 450 30p`) or from favourites, and shows what's left for the day. The barbell fills with a plate for each day logged, and a tall one for each day on target.
- **Recipes** has 25 recipes with calories and protein per serving, scaled ingredients and a shopping list to copy.
- **Train** has two dumbbell sessions to alternate, and remembers the weights used.
- **Progress** shows the weight trend, the last 14 days of calories, a weekly review and milestones.
- **Learn** has 12 short lessons, most with a source.

## Files

| File | What's in it |
| --- | --- |
| `index.html` | Page structure |
| `style.css` | Layout, colours, light and dark themes |
| `data.js` | Foods, recipes, training sessions and lessons |
| `app.js` | Everything that runs |

## Where data is kept

As a Claude artifact, each person's log is saved privately to their account. Opened as a plain file, it is saved in that browser only. Claude's food estimates and custom recipes only appear in the artifact.

## How the numbers work

- Daily burn uses the Mifflin-St Jeor equation times an activity factor. The deficit is 500 calories a day for each pound a week, limited to 1% of body weight a week.
- Calculated targets never go below 1,200 calories (female) or 1,500 (male). Goals below a BMI of 18.5 and ages under 18 are refused.
- Protein is 1.6 g per kg of goal weight, up to 35% of calories.
- A day is on target from 85% to 105% of the calorie goal.
- The weight trend is a weighted average that smooths out daily water changes.

All of these are estimates, not medical advice.
