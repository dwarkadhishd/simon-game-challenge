// it will hold the sequence of "red", "blue", "green", "yellow" colors
var buttonColours  = ["red", "blue", "green", "yellow"];
// this will hold the choosen colors 
var gamePattern = [];

var userClickedPattern = [];

// Recommended: select by the shared class
$(".btn").on("click", function() {
  myHandlerFunction(this);
});

function myHandlerFunction(clickedButton) {
  
    var userChosenColour = $(clickedButton).attr("id");;
    userClickedPattern.push(userChosenColour);

}


function nextSequence() {
    var randomNumber;
    randomNumber = Math.floor(Math.random() * 4);
    var randomChosenColour = buttonColours[randomNumber];
    gamePattern.push(randomChosenColour);

    $("#" + randomChosenColour).fadeOut(100).fadeIn(100).fadeOut(100).fadeIn(100);
}


