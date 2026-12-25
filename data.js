/* Foods: name | serving | calories | protein (g) | other words. Typical averages. */
const FOODS = `Egg|1 large|72|6|boiled poached
Scrambled egg|1 egg|91|6|
Fried egg|1 large|90|6|
Egg whites|1/2 cup|63|13|
Cheese omelette|2 eggs|320|22|omelet
Bacon|1 slice|45|3|
Breakfast sausage|1 link|85|4|
Kielbasa|2 oz|180|7|sausage polish
Turkey kielbasa|2 oz|95|8|sausage
Ham|2 slices|60|9|deli
Turkey slices|2 oz|60|10|deli
Chicken breast|4 oz cooked|187|35|grilled
Chicken thigh|4 oz cooked|235|28|
Chicken nuggets|6 pieces|270|14|
Chicken wing|1 wing|100|9|buffalo
Fried chicken drumstick|1 piece|195|16|leg
Ground beef|4 oz cooked|285|29|mince
Ground turkey|4 oz cooked|230|31|mince
Steak|6 oz cooked|350|46|sirloin beef
Pork chop|4 oz cooked|260|29|
Pork tenderloin|4 oz cooked|162|30|
Meatball|1 medium|70|5|
Salmon|4 oz cooked|233|25|fish
Cod|4 oz cooked|119|26|white fish
Tuna|1 can, drained|120|26|fish
Shrimp|4 oz cooked|112|27|prawns
Tofu|1/2 cup firm|180|22|
Tempeh|3 oz|163|17|
Edamame|1 cup shelled|188|18|soy
Black beans|1/2 cup|114|8|
Chickpeas|1/2 cup|134|7|garbanzo
Lentils|1/2 cup cooked|115|9|
Refried beans|1/2 cup|110|7|
Beef jerky|1 oz|116|9|
White bread|1 slice|75|2|toast
Whole wheat bread|1 slice|80|4|toast brown wholemeal
Sourdough|1 slice|110|4|bread toast
Buttered toast|1 slice|110|2|bread butter
Bagel|1 medium|270|11|bread
English muffin|1 muffin|130|5|bread
Croissant|1 medium|230|5|bread
Dinner roll|1 roll|85|3|bread
Burger bun|1 bun|140|5|hamburger
Flour tortilla|8 inch|145|4|wrap
Corn tortilla|1 small|60|1|
Pita|1 large|165|6|bread
Naan|1 piece|260|9|bread
Cornbread|1 piece|190|4|
Biscuit|1 biscuit|210|4|
White rice|1 cup cooked|205|4|
Brown rice|1 cup cooked|215|5|
Quinoa|1 cup cooked|222|8|
Couscous|1 cup cooked|176|6|
Pasta|1 cup cooked|220|8|spaghetti noodles
Oatmeal|1 cup cooked|160|6|porridge oats
Granola|1/2 cup|240|6|muesli
Corn flakes|1 cup|100|2|cereal
Pancake|1, 4 inch|90|2|
Waffle|1 frozen|95|2|
French toast|1 slice|150|5|
Whole milk|1 cup|149|8|
2% milk|1 cup|122|8|reduced fat
Skim milk|1 cup|83|8|nonfat
Soy milk|1 cup unsweetened|80|7|
Oat milk|1 cup|120|3|
Almond milk|1 cup unsweetened|35|1|
Cheddar|1 oz slice|114|7|cheese
Mozzarella|1 oz|85|6|cheese
Feta|1 oz|75|4|cheese
Parmesan|1 tbsp|21|1|cheese
String cheese|1 stick|80|7|
Cream cheese|2 tbsp|100|2|
Cottage cheese|1/2 cup|92|12|
Greek yogurt|3/4 cup plain nonfat|100|17|yoghurt
Fruit yogurt|6 oz pot|170|7|yoghurt
Broccoli|1 cup cooked|55|4|
Carrot|1 medium|25|1|
Cucumber|1/2 cup|8|0|
Tomato|1 medium|22|1|
Lettuce|1 cup|6|0|
Spinach|1 cup raw|7|1|
Kale|1 cup raw|8|1|
Bell pepper|1 medium|28|1|
Onion|1 medium|44|1|
Mushrooms|1 cup|15|2|
Corn|1 ear|90|3|sweetcorn cob
Peas|1/2 cup|62|4|
Green beans|1 cup cooked|44|2|
Cauliflower|1 cup|27|2|
Zucchini|1 cup|20|1|courgette
Asparagus|6 spears|20|2|
Cabbage|1 cup|22|1|
Celery|1 stalk|6|0|
Baked potato|1 medium|161|4|
Mashed potato|1/2 cup|120|2|
Sweet potato|1 medium|103|2|yam
Avocado|1 fruit|320|4|
Side salad|1 bowl, no dressing|35|2|green
Coleslaw|1/2 cup|150|1|
Apple|1 medium|95|0|
Banana|1 medium|105|1|
Orange|1 medium|62|1|
Clementine|1 fruit|35|1|mandarin tangerine satsuma
Grapes|1 cup|104|1|
Strawberries|1 cup|49|1|berries strawberry
Blueberries|1 cup|84|1|berries blueberry
Raspberries|1 cup|64|1|berries raspberry
Pineapple|1 cup|82|1|
Mango|1 cup|99|1|
Watermelon|1 cup|46|1|
Cantaloupe|1 cup|54|1|melon
Peach|1 medium|59|1|nectarine
Pear|1 medium|101|1|
Plum|1 fruit|30|0|
Kiwi|1 fruit|42|1|
Cherries|1 cup|87|1|cherry
Grapefruit|1 fruit|104|2|
Raisins|1/4 cup|108|1|
Medjool date|1 date|66|0|
Applesauce|1/2 cup unsweetened|51|0|
Potato chips|1 oz bag|152|2|crisps
Tortilla chips|1 oz|140|2|doritos
Pretzels|1 oz|108|3|
Popcorn|3 cups air-popped|93|3|
Crackers|5 crackers|80|1|
Rice cake|1 cake|35|1|
French fries|1 medium|365|4|chips fry
Onion rings|8 rings|275|3|
Hash brown|1 patty|140|1|potato
Almonds|1 oz|164|6|nuts
Peanuts|1 oz|161|7|nuts
Cashews|1 oz|157|5|nuts
Walnuts|1 oz|185|4|nuts
Trail mix|1/4 cup|173|5|nuts
Granola bar|1 bar|130|3|cereal
Protein bar|1 bar|200|20|
Chocolate chip cookie|1 medium|78|1|biscuit
Brownie|1 square|227|3|
Glazed donut|1 medium|240|3|doughnut
Cupcake|1 frosted|280|2|
Blueberry muffin|1 medium|380|5|
Cinnamon roll|1 roll|310|5|bun
Chocolate cake|1 slice|350|4|
Chocolate cream pie|1 slice|350|4|
Cheesecake|1 slice|257|4|
Apple pie|1 slice|296|2|
Milk chocolate|1 bar|235|3|candy
Dark chocolate|1 oz|168|2|
Ice cream|1/2 cup|137|2|
Frozen yogurt|1/2 cup|110|3|froyo
Popsicle|1 pop|45|0|ice lolly
Pudding|1/2 cup|150|3|
Gummy bears|10 pieces|85|2|candy sweets
Marshmallow|1 large|23|0|
Sugar|1 tsp|16|0|
Honey|1 tbsp|64|0|
Maple syrup|1 tbsp|52|0|pancake
Jam|1 tbsp|56|0|jelly preserves
Black coffee|1 cup|2|0|americano espresso
Coffee with milk and sugar|1 cup|45|1|
Latte|12 oz|150|10|coffee
Cappuccino|12 oz|90|6|coffee
Mocha|12 oz|290|10|coffee
Tea|1 cup|2|0|
Hot chocolate|1 cup|192|9|cocoa
Cola|12 oz can|140|0|soda coke pop
Diet soda|12 oz can|0|0|drink coke zero pop
Orange juice|1 cup|112|2|oj
Apple juice|1 cup|114|0|
Lemonade|1 cup|99|0|
Fruit smoothie|12 oz|210|3|
Protein shake|1 scoop with water|120|24|whey powder
Milkshake|12 oz|350|12|
Sports drink|20 oz|140|0|gatorade
Energy drink|8.4 oz can|110|0|red bull
Coconut water|1 cup|45|0|
Beer|12 oz|153|2|
Light beer|12 oz|103|1|
Red wine|5 oz glass|125|0|
White wine|5 oz glass|121|0|
Gin and tonic|1 glass|170|0|cocktail
Margarita|1 glass|270|0|cocktail
Butter|1 tbsp|102|0|
Olive oil|1 tbsp|119|0|
Mayonnaise|1 tbsp|94|0|mayo
Ketchup|1 tbsp|17|0|
Mustard|1 tsp|3|0|
Peanut butter|1 tbsp|95|4|pb
Almond butter|1 tbsp|98|3|
Hazelnut spread|1 tbsp|100|1|nutella chocolate
Hummus|2 tbsp|70|2|
Guacamole|2 tbsp|45|1|
Salsa|2 tbsp|10|0|
Sour cream|2 tbsp|47|1|
Ranch dressing|2 tbsp|129|0|salad
Italian dressing|2 tbsp|70|0|salad
Pesto|1 tbsp|80|1|
Pasta sauce|1/2 cup|70|2|marinara tomato
Barbecue sauce|2 tbsp|60|0|bbq
Gravy|1/4 cup|30|1|
Soy sauce|1 tbsp|9|1|
Half-and-half|1 tbsp|20|0|cream creamer
Hamburger|1 regular|265|13|burger
Cheeseburger|1 regular|300|15|burger
Large cheeseburger|1 large|535|30|burger
Fried chicken sandwich|1 sandwich|470|26|
Hot dog|1 with bun|300|11|
Cheese pizza|1 slice|285|12|
Pepperoni pizza|1 slice|313|13|
Bean and cheese burrito|1 burrito|380|14|
Chicken burrito|1 large|700|38|
Burrito bowl|1 bowl|650|40|
Breakfast burrito|1 burrito|305|13|
Beef taco|1 taco|170|8|
Chicken quesadilla|1 quesadilla|510|27|
Nachos with cheese|1 order|345|9|
Egg and cheese muffin|1 sandwich|300|17|breakfast sandwich
Peanut butter and jelly|1 sandwich|380|13|pbj pb&j
Grilled cheese|1 sandwich|400|15|toastie
Ham and cheese sandwich|1 sandwich|352|21|
Turkey sandwich|1 sandwich|330|22|
BLT|1 sandwich|344|14|bacon
Tuna sandwich|1 sandwich|380|24|
Mac and cheese|1 cup|350|14|macaroni pasta
Spaghetti with meat sauce|1 cup|329|17|bolognese pasta
Lasagna|1 piece|330|19|pasta
Pierogi|1 pierogi|60|2|potato cheese dumpling
Instant ramen|1 pack|380|8|noodles
Chicken noodle soup|1 cup|75|4|
Tomato soup|1 cup|90|2|
Lentil soup|1 cup|160|9|
Chili with beans|1 cup|285|17|con carne
Chicken caesar salad|1 bowl|450|34|
California roll|8 pieces|255|9|sushi
Fried rice|1 cup|238|6|
Pad thai|1 cup|350|13|noodles
Chicken stir fry|1 cup|220|18|
Chicken tikka masala|1 cup|320|24|curry
Steamed pork bun|1 bun|220|8|bbq char siu bao
Egg roll|1 roll|200|6|spring
Dumplings|6 pieces|270|11|gyoza potsticker
Fish and chips|1 plate|840|34|
Gyro|1 wrap|590|30|kebab doner
Falafel|1 ball|57|2|`.split('\n').map(l => { const [name, unit, each, p, alt] = l.split('|'); return { name, unit, each: +each, p: +p, alt }; });

/* Recipes. ing: [amount, unit, item, calories, protein g] for the whole recipe; per-serving
   figures are always added up from these, never typed in. c: the colours on the plate. */
const RECIPES = [
{id:'oats',title:'Berry overnight oats',meal:'Breakfast',mins:5,serves:1,veg:1,c:['#e9d3a8','#8e2f5e','#f3e9d8','#5a3b7a'],
 why:'Oats for fiber, and a scoop of protein to hold you until lunch.',
 ing:[[.5,'cup','rolled oats',150,5],[1,'scoop','vanilla whey protein',120,24],[.75,'cup','skim milk',62,6],[1,'tbsp','chia seeds',58,2],[.5,'cup','frozen berries',40,1]],
 steps:['Stir the oats, protein powder and chia in a jar.','Pour in the milk and stir until there are no dry pockets.','Top with the frozen berries, cover and chill overnight.','Loosen with a splash of milk before eating.']},
{id:'scramble',title:'Cottage cheese scramble on toast',meal:'Breakfast',mins:10,serves:1,veg:1,c:['#f5d25f','#4f8a3c','#d9452f','#b98246'],
 why:'Cottage cheese nearly doubles the protein of two eggs for under 100 calories.',
 ing:[[2,'','large eggs',144,13],[.5,'cup','low-fat cottage cheese',92,12],[2,'cup','spinach',14,2],[1,'tsp','olive oil',40,0],[1,'slice','whole wheat bread',80,4],[.5,'cup','cherry tomatoes, halved',14,1]],
 steps:['Toast the bread. Heat the oil in a nonstick pan over medium-low heat.','Wilt the spinach with the tomatoes for a minute.','Beat the eggs with half the cottage cheese, pour in and stir slowly until just set.','Spoon onto the toast, add the rest of the cottage cheese and plenty of black pepper.']},
{id:'yogurt',title:'Apple crunch yogurt bowl',meal:'Breakfast',mins:5,serves:1,veg:1,c:['#fbf5ea','#c93b3b','#b77a42','#e8c98f'],
 why:'No cooking, and nearly a third of the calories come from protein.',
 ing:[[1,'cup','plain nonfat Greek yogurt',134,23],[1,'','apple, diced',95,0],[.5,'oz','almonds, chopped',82,3],[1,'tsp','honey',21,0]],
 steps:['Spoon the yogurt into a bowl.','Toss the apple with a good shake of cinnamon and pile it on.','Finish with the almonds and honey.']},
{id:'pancakes',title:'Banana cottage cheese pancakes',meal:'Breakfast',mins:20,serves:2,veg:1,c:['#d9a05b','#f4e3b5','#8e2f5e','#c98438'],
 why:'28 grams of protein in something that still feels like a weekend.',
 ing:[[1,'cup','low-fat cottage cheese',183,24],[3,'','large eggs',216,19],[1,'cup','rolled oats',300,10],[1,'','ripe banana',105,1],[1,'tsp','baking powder',2,0],[2,'tsp','oil, for the pan',80,0],[1,'cup','berries, to serve',80,1]],
 steps:['Blend everything except the oil and berries until smooth. Rest the batter for 5 minutes.','Heat a little oil in a nonstick pan over medium heat.','Cook small pancakes for about 2 minutes a side, flipping when the edges look dry.','Serve with the berries.']},
{id:'muffins',title:'Feta and pepper egg muffins',meal:'Breakfast',mins:35,serves:4,veg:1,c:['#f0c94f','#d9452f','#4f8a3c','#fbf5ea'],
 why:'Bake once, and four breakfasts are done. Three muffins is one serving.',
 ing:[[8,'','large eggs',572,50],[1,'cup','low-fat cottage cheese',183,24],[1,'','red bell pepper, diced',31,1],[2,'cup','spinach, chopped',14,2],[.5,'','onion, finely diced',22,1],[2,'oz','feta, crumbled',150,8]],
 steps:['Heat the oven to 350°F and grease a 12-hole muffin tin.','Whisk the eggs with the cottage cheese and black pepper.','Share the vegetables and feta between the holes, then pour in the egg.','Bake for 20 to 22 minutes, until set in the middle. They keep for 3 to 4 days in the fridge.']},
{id:'quinoa',title:'Lemon chicken quinoa bowl',meal:'Lunch',mins:30,serves:2,c:['#e6c07b','#f2ead6','#4f8a3c','#d9452f'],
 why:'Nearly 50 grams of protein, and it packs well for tomorrow.',
 ing:[[12,'oz','chicken breast, raw',408,77],[.5,'cup','dry quinoa',313,12],[1,'','cucumber, diced',45,2],[1,'cup','cherry tomatoes, halved',27,1],[1,'oz','feta',75,4],[1,'tbsp','olive oil',119,0],[1,'','lemon, juiced',10,0]],
 steps:['Simmer the quinoa in 1 cup of water for 15 minutes, covered. Rest, then fluff.','Season the chicken and cook in half the oil for 5 to 7 minutes a side, to 165°F inside.','Stir the lemon juice and remaining oil through the quinoa with the vegetables.','Slice the chicken over the top and crumble on the feta.']},
{id:'tuna',title:'Tuna and white bean salad',meal:'Lunch',mins:10,serves:2,c:['#f2ead6','#e0a58a','#5d9a45','#8d3a63'],
 why:'Two cans and a chopping board. The beans add fiber, which keeps you full.',
 ing:[[2,'can','tuna in water, drained',240,52],[1,'can','white beans, rinsed',360,22],[2,'','celery stalks, sliced',12,1],[.25,'','red onion, thinly sliced',11,0],[1,'cup','cherry tomatoes',27,1],[4,'cup','salad greens',28,2],[1,'tbsp','olive oil',119,0],[1,'','lemon, juiced',10,0]],
 steps:['Whisk the oil and lemon juice with salt and pepper.','Fold in the beans, tuna, celery, onion and tomatoes.','Serve on the greens.']},
{id:'wrap',title:'Turkey hummus wrap',meal:'Lunch',mins:5,serves:1,c:['#d8b27a','#e6cf9c','#79a94a','#e2a58f'],
 why:'Five minutes, no cooking, 28 grams of protein.',
 ing:[[1,'','whole wheat tortilla, 8 inch',130,4],[4,'oz','sliced turkey breast',120,20],[2,'tbsp','hummus',70,2],[.25,'','avocado, sliced',80,1],[1,'cup','lettuce, cucumber and pepper',20,1]],
 steps:['Spread the hummus over the tortilla, right to the edge.','Layer on the turkey, avocado and vegetables.','Roll up tightly, tucking in the sides, and cut in half.']},
{id:'lentil',title:'Big-batch lentil soup',meal:'Lunch',mins:45,serves:6,veg:1,c:['#a5642f','#e08a3a','#4f8a3c','#7d3f22'],
 why:'Lots of food for few calories. Freeze what you will not eat in 3 days.',
 ing:[[1.5,'cup','dry brown lentils',1014,71],[1,'','onion, diced',44,1],[3,'','carrots, diced',75,2],[2,'','celery stalks, diced',12,1],[1,'can','diced tomatoes',75,4],[6,'cup','low-sodium vegetable broth',75,3],[1,'tbsp','olive oil',119,0],[4,'cup','spinach',28,4]],
 steps:['Soften the onion, carrot and celery in the oil for 8 minutes.','Add 2 teaspoons of cumin and stir for 30 seconds.','Add the lentils, tomatoes and broth. Simmer for 25 to 30 minutes until tender.','Stir in the spinach and a squeeze of lemon.']},
{id:'potato',title:'Loaded cottage cheese potato',meal:'Lunch',mins:10,serves:1,veg:1,c:['#d9a764','#fbf5ea','#e9b13c','#5d9a45'],
 why:'Potatoes are very filling for their calories. The topping brings the protein.',
 ing:[[1,'','medium baking potato',161,4],[.75,'cup','low-fat cottage cheese',138,18],[.5,'oz','sharp cheddar, grated',57,3],[1,'','side salad',35,2]],
 steps:['Prick the potato and microwave for 6 to 8 minutes, turning once, until soft.','Split it, fluff the inside and season.','Pile on the cottage cheese, cheddar and some chopped chives.','Eat with the salad.']},
{id:'pita',title:'Turkey pepperoni pita pizza',meal:'Lunch',mins:15,serves:1,c:['#d9a05b','#c93b2b','#f7e6b8','#4f8a3c'],
 why:'About the protein of two takeout pepperoni slices, for roughly a third fewer calories.',
 ing:[[1,'','large whole wheat pita',170,6],[.25,'cup','pizza sauce',35,1],[2,'oz','part-skim mozzarella, grated',144,14],[8,'slice','turkey pepperoni',35,4],[1,'cup','sliced peppers and mushrooms',20,2]],
 steps:['Heat the oven to 425°F. Bake the pita on its own for 3 minutes so it stays crisp.','Spread on the sauce, then the vegetables, cheese and pepperoni.','Bake for 7 to 8 minutes until bubbling and browned at the edges.']},
{id:'sheetpan',title:'Sheet-pan chicken and potatoes',meal:'Dinner',mins:45,serves:4,c:['#d99a4e','#e9cf8e','#4f8a3c','#d9452f'],
 why:'One pan, ten minutes of work, and a big plate of food.',
 ing:[[1.5,'lb','chicken breast, raw',816,153],[1.5,'lb','small potatoes, halved',524,14],[4,'cup','broccoli florets',124,10],[1,'','red bell pepper, in chunks',31,1],[2,'tbsp','olive oil',238,0]],
 steps:['Heat the oven to 425°F. Toss the potatoes in half the oil and roast for 15 minutes.','Coat the chicken in the rest of the oil with paprika, garlic powder, salt and pepper.','Add the chicken, broccoli and pepper to the pan.','Roast for 18 to 22 minutes more, until the chicken reaches 165°F.']},
{id:'chili',title:'Turkey and two-bean chili',meal:'Dinner',mins:45,serves:6,c:['#a8321f','#5b2620','#d9452f','#e9c98f'],
 why:'Protein and fiber together. It tastes better on day two and freezes well.',
 ing:[[1,'lb','ground turkey, 93% lean, raw',680,85],[1,'can','kidney beans, rinsed',320,20],[1,'can','black beans, rinsed',340,22],[1,'can','crushed tomatoes, 28 oz',250,13],[1,'','onion, diced',44,1],[2,'','bell peppers, diced',62,2],[1,'tbsp','olive oil',119,0]],
 steps:['Soften the onion and peppers in the oil for 6 minutes.','Add the turkey and cook until no pink remains.','Stir in 2 tablespoons of chili powder and 2 teaspoons of cumin.','Add the tomatoes and beans with a splash of water. Simmer for 25 minutes.']},
{id:'salmon',title:'Salmon, asparagus and new potatoes',meal:'Dinner',mins:30,serves:2,c:['#f08a6a','#6fa044','#e9cf8e','#f7f0e2'],
 why:'More calories than white fish, and worth it: most of the fat is the unsaturated kind.',
 ing:[[10,'oz','salmon fillet, raw, in 2 pieces',590,58],[1,'lb','asparagus',91,10],[12,'oz','small potatoes',262,7],[2,'tsp','olive oil',80,0],[1,'','lemon',10,0]],
 steps:['Boil the potatoes for 15 minutes until tender.','Heat the oven to 400°F. Toss the asparagus in the oil on a pan and lay the salmon alongside.','Roast for 10 to 12 minutes, until the fish flakes and reaches 145°F.','Serve with the lemon.']},
{id:'beef',title:'Beef and broccoli',meal:'Dinner',mins:25,serves:4,c:['#6b3522','#3f7d35','#f7f0e2','#3a1f16'],
 why:'A takeout favorite with more broccoli and far less oil.',
 ing:[[1,'lb','sirloin steak, trimmed, raw',658,100],[6,'cup','broccoli florets',186,15],[.25,'cup','low-sodium soy sauce',34,5],[1,'tbsp','honey',64,0],[1,'tbsp','cornstarch',30,0],[1,'tbsp','sesame oil',119,0],[3,'cup','cooked rice',615,13]],
 steps:['Slice the beef thinly across the grain and toss with half the cornstarch.','Mix the soy, honey, remaining cornstarch, 1/3 cup of water, garlic and ginger.','Sear the beef in the oil over high heat for 2 minutes. Lift it out.','Steam-fry the broccoli with a splash of water for 3 minutes, return the beef, add the sauce and bubble until glossy. Serve over the rice.']},
{id:'tacos',title:'Shrimp tacos with lime slaw',meal:'Dinner',mins:20,serves:3,c:['#f0946c','#e8d08c','#b9d79a','#8a3d7c'],
 why:'Shrimp is close to pure protein. Three tacos is one serving.',
 ing:[[12,'oz','peeled shrimp, raw',289,68],[9,'','small corn tortillas',495,13],[14,'oz','coleslaw mix, undressed',100,5],[.5,'cup','plain nonfat Greek yogurt',67,11],[1,'','avocado',320,4],[2,'tsp','olive oil',80,0],[1,'','lime',10,0]],
 steps:['Mix the yogurt with the lime juice and a pinch of salt. Toss half through the slaw.','Season the shrimp with chili powder and cumin.','Cook in the oil over high heat for 2 to 3 minutes, until pink and opaque.','Warm the tortillas and fill with slaw, shrimp, avocado and the rest of the sauce.']},
{id:'curry',title:'Tofu and edamame red curry',meal:'Dinner',mins:25,serves:4,veg:1,c:['#d5642d','#f7f0e2','#7fae45','#f1cf9a'],
 why:'A meat-free dinner that still brings more than 20 grams of protein.',
 ing:[[14,'oz','extra-firm tofu',420,44],[1,'can','light coconut milk',240,2],[2,'tbsp','red curry paste',35,1],[16,'oz','frozen stir-fry vegetables',160,8],[1,'cup','shelled edamame',188,18],[1,'tbsp','oil',119,0],[1,'tbsp','soy sauce',9,1],[3,'cup','cooked rice',615,13]],
 steps:['Press the tofu dry, cube it and brown it in the oil for 8 minutes.','Stir in the curry paste for a minute.','Add the coconut milk, soy, vegetables and edamame. Simmer for 6 to 8 minutes.','Serve over the rice with lime.']},
{id:'bolognese',title:'Turkey bolognese with zucchini',meal:'Dinner',mins:35,serves:4,c:['#b5341f','#d9b06a','#86ad53','#f7e6b8'],
 why:'Zucchini stretches the pasta, so the bowl is just as big.',
 ing:[[1,'lb','ground turkey, 93% lean, raw',680,85],[8,'oz','dry whole wheat pasta',790,33],[1,'can','crushed tomatoes, 28 oz',250,13],[2,'','zucchini, grated',67,5],[1,'','onion, diced',44,1],[1,'tsp','olive oil',40,0],[.25,'cup','grated parmesan',105,8]],
 steps:['Soften the onion in the oil, then brown the turkey until no pink remains.','Add garlic, dried oregano and the tomatoes. Simmer for 15 minutes.','Stir in the zucchini for the last 5 minutes while the pasta cooks.','Toss together and finish with the parmesan.']},
{id:'pierogi',title:'Pierogi with turkey kielbasa and cabbage',meal:'Dinner',mins:25,serves:4,c:['#eed9a8','#b04a34','#a9c67a','#8a5a2e'],
 why:'Pierogi go further when cabbage and sausage help fill the plate.',
 ing:[[12,'','frozen potato and cheese pierogi',720,24],[12,'oz','turkey kielbasa, sliced',570,48],[6,'cup','shredded cabbage',105,5],[1,'','onion, sliced',44,1],[2,'tsp','olive oil',80,0],[1,'tbsp','whole-grain mustard',10,1]],
 steps:['Boil the pierogi until they float, then drain.','Brown the kielbasa in the oil. Lift it out.','Cook the onion and cabbage in the same pan for 8 minutes, until soft and golden.','Return the kielbasa and pierogi, let them crisp for 3 minutes and stir in the mustard.']},
{id:'charsiu',title:'Char siu pork rice bowl',meal:'Dinner',mins:40,serves:4,c:['#a62a2a','#f7f0e2','#3f7d35','#cfe0a5'],
 why:'The flavor of a barbecue pork bun, built on one of the leanest cuts of pork.',
 ing:[[1,'lb','pork tenderloin, raw',494,95],[3,'tbsp','hoisin sauce',105,2],[1,'tbsp','low-sodium soy sauce',8,1],[1,'tbsp','honey',64,0],[1,'lb','bok choy',59,7],[1,'','cucumber, sliced',45,2],[3,'cup','cooked rice',615,13]],
 steps:['Mix the hoisin, soy and honey with half a teaspoon of five-spice. Set a third aside, and coat the pork in the rest.','Roast at 425°F for 20 to 25 minutes, to 145°F inside. Rest for 5 minutes.','Steam the bok choy for 3 minutes.','Slice the pork over the rice with the bok choy, cucumber and the sauce you set aside.']},
{id:'skillet',title:'Sweet potato and black bean skillet',meal:'Dinner',mins:25,serves:2,veg:1,c:['#e07b33','#2f1d22','#f5d25f','#4f8a3c'],
 why:'Pantry food. The eggs and beans together make it a proper protein meal.',
 ing:[[2,'','medium sweet potatoes, diced small',224,4],[1,'can','black beans, rinsed',340,22],[1,'','bell pepper, diced',31,1],[2,'','large eggs',144,13],[2,'tsp','olive oil',80,0],[.5,'cup','salsa',36,2],[1,'oz','cheddar, grated',114,7]],
 steps:['Fry the sweet potato in the oil, covered, for 10 minutes. Stir now and then.','Add the pepper, beans, cumin and salsa. Cook for 5 minutes.','Make two wells, crack in the eggs, cover and cook for 4 to 5 minutes until set.','Scatter with the cheddar.']},
{id:'shake',title:'Chocolate banana shake',meal:'Snacks',mins:5,serves:1,veg:1,c:['#6b3f2a','#f4e3b5','#4a2a1c','#c98f62'],
 why:'Good after a strength session, or when only something sweet will do.',
 ing:[[1,'scoop','chocolate whey protein',120,24],[1,'cup','skim milk',83,8],[1,'','frozen banana',105,1],[1,'tbsp','cocoa powder',12,1]],
 steps:['Blend everything with a handful of ice until thick.']},
{id:'dip',title:'Whipped cottage cheese dip',meal:'Snacks',mins:10,serves:2,veg:1,c:['#fbf5ea','#e08a3a','#8bbf5a','#d9452f'],
 why:'Crunch and salt, with 14 grams of protein where chips have 2.',
 ing:[[1,'cup','low-fat cottage cheese',183,24],[2,'','carrots, in sticks',50,1],[1,'','cucumber, in sticks',45,2],[1,'','bell pepper, in strips',31,1]],
 steps:['Blend the cottage cheese with lemon juice, garlic powder, dill and pepper until smooth.','Chill if you have time, then dig in with the vegetables.']},
{id:'bark',title:'Frozen yogurt berry bark',meal:'Snacks',mins:10,serves:4,veg:1,c:['#fbf5ea','#8e2f5e','#4a2a1c','#e9a3b8'],
 why:'Dessert that counts toward your protein. Needs about 3 hours in the freezer.',
 ing:[[2,'cup','plain nonfat Greek yogurt',268,46],[1,'tbsp','honey',64,0],[1,'cup','berries',80,1],[1,'oz','dark chocolate, chopped',168,2]],
 steps:['Stir the honey into the yogurt and spread it on a lined tray, about 1/2 inch thick.','Scatter over the berries and chocolate, and press them in.','Freeze for 3 hours, then snap into pieces. Keep it in the freezer.']},
{id:'chickpeas',title:'Crispy roasted chickpeas',meal:'Snacks',mins:35,serves:4,veg:1,c:['#d9a24a','#c0752c','#e9c98f','#a65a22'],
 why:'A crunchy stand-in for chips, with fiber that chips do not have.',
 ing:[[1,'can','chickpeas, rinsed and dried well',350,18],[1,'tbsp','olive oil',119,0]],
 steps:['Heat the oven to 400°F. Rub the chickpeas very dry in a towel.','Toss with the oil and salt on a pan.','Roast for 25 to 30 minutes, shaking twice, until crisp.','Toss with smoked paprika while hot. They are best the same day.']}
];

/* Two full-body sessions, alternated. Reps are a range: reach the top on every set, then add weight. */
const ROUTINES = {
A:[
 {id:'squat',name:'Goblet squat',sets:'3 sets of 8 to 12',how:'Hold one dumbbell at your chest. Sit down between your heels, chest up, then drive the floor away.',easy:'Squat to a chair and stand back up.'},
 {id:'pushup',name:'Push-up',sets:'3 sets of 6 to 12',how:'Hands under shoulders, body in one line. Lower your chest to the floor and press away.',easy:'Put your hands on a counter or sofa arm.',bw:1},
 {id:'row',name:'One-arm dumbbell row',sets:'3 sets of 8 to 12 each side',how:'One hand on a bench, back flat. Pull the dumbbell to your hip, pause, and lower slowly.',easy:'Use a lighter weight and rest between arms.'},
 {id:'bridge',name:'Hip thrust',sets:'3 sets of 10 to 15',how:'Shoulders on a sofa, weight across your hips. Push through your heels until your hips are level, and squeeze.',easy:'Do it from the floor with no weight.'},
 {id:'deadbug',name:'Dead bug',sets:'3 sets of 8 each side',how:'On your back, low back pressed down. Lower the opposite arm and leg slowly, then switch.',easy:'Move only your legs.',bw:1}],
B:[
 {id:'rdl',name:'Romanian deadlift',sets:'3 sets of 8 to 12',how:'Dumbbells at your thighs, knees soft. Push your hips back until you feel your hamstrings, then stand tall.',easy:'Practice with no weight, sliding your hands to your knees.'},
 {id:'press',name:'Overhead press',sets:'3 sets of 8 to 12',how:'Dumbbells at your shoulders, ribs down. Press up until your arms are straight, and lower with control.',easy:'Sit on a chair with a back.'},
 {id:'split',name:'Split squat',sets:'3 sets of 8 to 10 each side',how:'One foot forward, one back. Lower straight down until your back knee nearly touches, then push up.',easy:'Hold a wall and go halfway down.'},
 {id:'bentrow',name:'Bent-over row',sets:'3 sets of 8 to 12',how:'Hinge forward with a flat back. Pull both dumbbells to your ribs and squeeze your shoulder blades.',easy:'Rest your chest on an incline bench or a stack of cushions.'},
 {id:'sideplank',name:'Side plank',sets:'3 holds of 20 to 40 seconds each side',how:'Elbow under your shoulder, hips high, body in one straight line.',easy:'Bend your knees and rest on the lower one.',bw:1}]
};

const LESSONS = [
{id:'toning',t:'What toning actually is',b:['There is no exercise that turns fat into muscle, or that slims one spot. The look people call toned is two separate things: some muscle, and less fat over it.','So the plan has two halves. A modest calorie gap brings the fat down. Strength work, with enough protein, gives your body a reason to keep its muscle while that happens.'],d:'Book your strength sessions for this week as if they were appointments.',s:['Preserving Healthy Muscle during Weight Loss, Advances in Nutrition','https://pmc.ncbi.nlm.nih.gov/articles/PMC5421125']},
{id:'pace',t:'Why slower holds better',b:['The CDC notes that people who lose about 1 to 2 pounds a week are more likely to keep it off than people who lose it faster.','You also do not need to reach your goal to benefit. Losing around 5% of your body weight can already improve blood pressure, cholesterol and blood sugar.'],d:'Look at your first 5% as its own goal. It is on your milestone list.',s:['CDC, Steps for losing weight','https://www.cdc.gov/healthy-weight-growth/losing-weight']},
{id:'protein',t:'How much protein is enough',b:['A review of 49 trials found that protein helped people who lift gain muscle, with little extra benefit beyond about 1.6 grams per kilogram of body weight a day. Your protein target uses that figure with your goal weight.','Protein also tends to keep you full. Spreading it over three or four meals is easier than chasing it at dinner. If you have kidney disease, ask your doctor before raising it.'],d:'Aim for 25 to 35 grams at your next meal. A chicken breast, a can of tuna or a cup and a half of Greek yogurt gets you there.',s:['Morton and colleagues, British Journal of Sports Medicine','https://pubmed.ncbi.nlm.nih.gov/28698222/']},
{id:'scale',t:'The scale is noisy, so read the trend',b:['Your weight can move by a few pounds in a day without any change in fat. A salty or high-carb meal, hormones and how much you have drunk all shift the water you carry.','That is why this app draws a trend line through your weigh-ins. One high reading barely moves it. Two or three weeks in one direction does.'],d:'Weigh in the same way each time: in the morning, after the bathroom, before breakfast.',s:['Cleveland Clinic, Why your weight fluctuates','https://health.clevelandclinic.org/weight-fluctuations']},
{id:'volume',t:'Eat more food for fewer calories',b:['Water and fiber add bulk without adding many calories. That is why a big bowl of vegetable soup can fill you up on fewer calories than a small pastry.','The trick is to swap, not add. Replace part of the rice, pasta or cheese in a dish with vegetables and the plate stays full.'],d:'At one meal today, make half the plate vegetables or fruit.',s:['CDC, Fruits and vegetables to manage weight','https://www.cdc.gov/healthy-weight-growth/healthy-eating/fruits-vegetables.html']},
{id:'drinks',t:'Drinks are the quietest calories',b:['A 12-ounce regular soda has about 150 calories, nearly all from added sugar, and it does little for hunger. Juice, sweet coffee and alcohol add up in the same way.','This is often the easiest place to find a calorie gap, because you can keep the same meals.'],d:'Log every drink today, then pick one to swap for water, tea or a diet version.',s:['CDC, Rethink your drink','https://www.cdc.gov/healthy-weight-growth/rethink-your-drink/index.html']},
{id:'guess',t:'Why most guesses come out low',b:['In one well-known study, people who could not lose weight while reporting under 1,200 calories a day were eating about twice what they reported. It was a small group, but the mistake is common and has nothing to do with honesty.','Oil, sauces, nibbles and second helpings are the usual gaps.'],d:'Measure your cooking oil and one starchy food, such as rice, for a few days. After that your eye gets better.',s:['Lichtman and colleagues, New England Journal of Medicine','https://pubmed.ncbi.nlm.nih.gov/1454084/']},
{id:'strength',t:'Two days a week is the floor',b:['US guidelines for adults are 150 minutes of moderate activity a week plus muscle-strengthening work on 2 days. Walking counts toward the 150.','For strength, what matters is that it gets harder over time. When you reach the top of the rep range on every set, go up by the smallest weight you have.'],d:'Write down the weights you use. Last time’s number is on the Train page, waiting to be beaten.',s:['CDC, Adult activity overview','https://www.cdc.gov/physical-activity-basics/guidelines/adults.html']},
{id:'sleep',t:'Sleep decides what you lose',b:['In a small two-week trial, ten people ate the same reduced-calorie diet with either 8.5 or 5.5 hours in bed. On short sleep, much less of the weight they lost was fat and more was lean tissue. They were hungrier too.','It was a small, short study, but it points the same way as everyday experience: tired people snack.'],d:'Set a time to put your phone down tonight, 30 minutes earlier than usual.',s:['Nedeltcheva and colleagues, Annals of Internal Medicine','https://pubmed.ncbi.nlm.nih.gov/20921542/']},
{id:'oneday',t:'One big day does not undo a week',b:['A birthday dinner 700 calories over your goal is 100 a day when you spread it across the week. The damage usually comes from the next thought: that the week is ruined, so why bother.','Do not skip meals to make up for it. Go straight back to your usual target.'],d:'Next time you go over, log it anyway. A logged big day is worth more than a blank one.',s:null},
{id:'plateau',t:'What to do when it stalls',b:['A smaller body burns fewer calories, so the target that worked at first slowly stops working. Plateaus are normal, and nearly everyone who loses weight meets one.','Give it three weeks on trend before you change anything. Then update your plan with your current weight, check your portions, and add some walking. Do not drop below 1,200 calories a day without medical advice.'],d:'If your trend weight is 10 pounds down from when you made your plan, tap Plan and update it.',s:['Mayo Clinic, Getting past a weight-loss plateau','https://www.mayoclinic.org/healthy-lifestyle/weight-loss/in-depth/weight-loss-plateau/art-20044615']},
{id:'keep',t:'What people who keep it off do',b:['The National Weight Control Registry follows people who lost at least 30 pounds and kept it off for a year or more. Common habits: staying very active, eating breakfast, weighing in regularly, eating much the same way on weekends, and catching small slips early.','None of that is dramatic. The habits you build now are the ones that carry you afterward.'],d:'Pick the one habit on that list you could keep for five years, and start with that.',s:['Wing and Phelan, American Journal of Clinical Nutrition','https://pubmed.ncbi.nlm.nih.gov/16002825/']}
];
