var buttonColours = ["red", "blue", "green", "yellow"];    // Creates array of 4 color strings to pick from                
var gamePattern = [];                                      // Creates empty array & stores computer's random color sequence
var userClickedPattern = [];                               // Creates empty array & stores player's clicked colors
var started = false;                                       // Sets boolean flag & tracks if game has started
//Initially, it will be always false. But after that in 'keydown' listener it will change to 'true'. And again if player unable to succeed in the game then it will again set to 'false'
var level = 0;                                             // Sets number variable & tracks current game level (Initially, level is zero)

// --- START GAME ON KEYBOARD PRESS ---
$(document).keydown(function() {                           // Attaches 'keydown' listener to document & detects any key press
    if (!started) {                                        // Checks if 'started' is false & stops game from restarting mid-round
        $("#level-title").text("Level " + level);          // Updates text of '#level-title' & displays starting level
        nextSequence();                                    // Calls 'nextSequence()' function & starts first color round
        started = true;                                    // Sets 'started' to true & locks keyboard start until Game Over
    }
});

// --- DETECT BUTTON CLICKS ---
$(".btn").on("click", function() {                         // Attaches 'click' listener to '.btn' elements & detects button clicks
    myHandlerFunction(this);                               // Calls 'myHandlerFunction()' passing clicked DOM element ('this')
});

function myHandlerFunction(clickedButton) {                // Defines handler function receiving clicked button element
    var userChosenColour = $(clickedButton).attr("id");    // Reads 'id' attribute via jQuery & gets clicked color name (e.g., "red")
    userClickedPattern.push(userChosenColour);             // Pushes string into 'userClickedPattern' array & records player's click
    playSound(userChosenColour);                           // Calls 'playSound()' function & plays that button's audio
    animatePress(userChosenColour);                        // Calls 'animatePress()' function & triggers button flash effect
    checkAnswer(userClickedPattern.length - 1);            // Calls 'checkAnswer()' with last array index & checks latest click 
    // Passes the index of the latest click (length - 1 because arrays start at 0) to check if it matches gamePattern.
}

// --- CHECK IF PLAYER CLICKED RIGHT ---
function checkAnswer(currentLevel) {                       // Defines check function receiving current click index
    if (gamePattern[currentLevel] === userClickedPattern[currentLevel]) { // Compares both arrays at 'currentLevel' index & verifies match
        console.log("success");                            // Logs "success" to browser console for debugging

        if (userClickedPattern.length === gamePattern.length) { // Compares array lengths & checks if full sequence is finished
            setTimeout(function() {                        // Sets 1000ms (1s) timer & delays next round
                nextSequence();                            // Calls 'nextSequence()' function & advances to next level
            }, 1000);
        }
    } else {                                                // Runs block if array values do not match (wrong click)
        console.log("wrong");                               // Logs "wrong" to browser console for debugging
        playSound("wrong");                                 // Calls 'playSound("wrong")' & plays game-over buzzer

        $("body").addClass("game-over");                    // Adds '.game-over' CSS class to '<body>' & flashes screen red
        setTimeout(function() {                             // Sets 200ms (0.2s) timer & delays flash removal
            $("body").removeClass("game-over");             // Removes '.game-over' class from '<body>' & restores normal background
        }, 200);

        $("#level-title").text("Game Over, Press Any Key to Restart"); // Updates text of '#level-title' & displays Game Over prompt
        startOver();                                        // Calls 'startOver()' function & resets game variables
    }
}

// --- GENERATE NEXT COLOR ---
function nextSequence() {                                   // Defines function to generate the next step in sequence
    userClickedPattern = [];                                // Resets 'userClickedPattern' to empty array & clears old clicks
    level++;                                                // Increments 'level' variable by 1 & moves up a level
    $("#level-title").text("Level " + level);               // Updates text of '#level-title' & displays new level number

    var randomNumber = Math.floor(Math.random() * 4);       // Generates random integer (0–3) & picks random index
    var randomChosenColour = buttonColours[randomNumber];   // Reads item from 'buttonColours' array & selects matching color
    gamePattern.push(randomChosenColour);                   // Pushes new color into 'gamePattern' array & extends sequence

    $("#" + randomChosenColour).fadeOut(100).fadeIn(100).fadeOut(100).fadeIn(100); // Chains jQuery fade methods on '#' + color ID & blinks button twice
    playSound(randomChosenColour);                          // Calls 'playSound()' function & plays chosen color's audio
}

// --- PLAY SOUND ---
function playSound(name) {                                  // Defines audio helper receiving sound file 'name'
    var audio = new Audio("./sounds/" + name + ".mp3");     // Instantiates JS 'Audio' object & loads matching MP3 file
    audio.play();                                           // Calls '.play()' method on audio object & plays sound
}

// --- BUTTON CLICK ANIMATION ---
function animatePress(currentColour) {                      // Defines animation helper receiving button color ID
    var activebutton = $("#" + currentColour);              // Selects button by '#' + color ID & stores jQuery object
    activebutton.addClass("pressed");                       // Adds '.pressed' CSS class & applies button shadow/gray effect

    setTimeout(function() {                                 // Sets 100ms (0.1s) timer & holds pressed state briefly
        activebutton.removeClass("pressed");                // Removes '.pressed' CSS class & returns button to normal
    }, 100);
}

// --- RESET GAME ---
function startOver() {                                      // Defines reset function for new game
    level = 0;                                              // Resets 'level' variable to 0
    gamePattern = [];                                       // Resets 'gamePattern' to empty array & clears old sequence
    started = false;                                        // Resets 'started' boolean to false & allows keydown restart
}
