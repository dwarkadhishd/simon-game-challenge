var buttonColours  = ["red", "blue", "green", "yellow"];

var gamePattern = [];

var userClickedPattern = [];

$(".btn").on("click", function() {
  myHandlerFunction(this);
});

function myHandlerFunction(clickedButton) {
  
    var userChosenColour = $(clickedButton).attr("id");;
    userClickedPattern.push(userChosenColour);
    playSound(userChosenColour);
}

function nextSequence() {
    var randomNumber;
    randomNumber = Math.floor(Math.random() * 4);
    var randomChosenColour = buttonColours[randomNumber];
    gamePattern.push(randomChosenColour);

    $("#" + randomChosenColour).fadeOut(100).fadeIn(100).fadeOut(100).fadeIn(100);
    playSound(randomChosenColour);
}

function playSound(name){
    var audio = new Audio("./sounds/" + name + ".mp3"); 
    audio.play();
}

