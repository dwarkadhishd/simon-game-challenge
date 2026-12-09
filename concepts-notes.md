 
 ```javascript 
 var userClickedPattern = [];

$(".btn").on("click", function() {
    myHandlerFunction(this);
    });

    function myHandlerFunction(clickedButton) {
  
    var userChosenColour = $(clickedButton).attr("id");;
    userClickedPattern.push(userChosenColour);

}
 ```
 
 WHAT IT DOES:
 Every time the user clicks a colored button, this code
 grabs that button's ID (like "red" or "blue") and saves
 it to a list (`userClickedPattern`) to remember the order.

  STEP-BY-STEP:
 1. `$(".btn").on("click", ...)`
    Listens for a click on ANY element with `class="btn"`.

 2. `myHandlerFunction(this)`
    `this` is the exact raw HTML button that got clicked.
    We pass it into our helper function to keep code neat.

 3. `$(clickedButton).attr("id")`
    Wrapping `clickedButton` in `$()` unlocks jQuery tools,
    and `.attr("id")` reads its `id` (e.g., `"green"`).

 4. `userClickedPattern.push(userChosenColour)`
    `.push()` adds the new color to the END of our array.

--- 


