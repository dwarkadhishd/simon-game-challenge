// it will hold the sequence of "red", "blue", "green", "yellow" colors
var buttonColours  = ["red", "blue", "green", "yellow"];
// this will hold the choosen colors 
var gamePattern = [];
function nextSequence() {
    var randomNumber;
    randomNumber = Math.floor(Math.random() * 4);
    var randomChosenColour = buttonColours[randomNumber];
    gamePattern.push(randomChosenColour);

    $("#" + randomChosenColour).fadeOut(100).fadeIn(100).fadeOut(100).fadeIn(100);
    
    var audio = new Audio("./sounds/" + randomChosenColour + ".mp3"); 
    audio.play();
}


 