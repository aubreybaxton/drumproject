//document.querySelector("button").addEventListener("click", handledclick());

//function handledclick(){
//	alert("I got clicked");
//}
//------------------------------------------------
// in the above case hanledclick function will call directly
// to prevent this we will use the anonymous function like instead of calling the function will 
//directly add the function there


//document.querySelectorAll("button").addEventListener("click", function handledclick(){
//	alert("I got clicked");
//});


// now we want to add the same for all the buttons So for that

// var numberOfButtons = document.querySelectorAll(".drum").length;
// for (var i = 0; i < numberOfButtons; i++) {
// 	document.querySelectorAll("button")[i].addEventListener("click", function() {

// 		var buttonInnerHTML = this.innerHTML;
// 		switch (buttonInnerHTML) {
// 			case "w":
// 				var crash = new Audio("sounds/crash.mp3");
// 				crash.play();
// 				break;

// 			case "a":
// 				var kick = new Audio("sounds/kick-bass.mp3");
// 				kick.play();
// 				break;
// 			case "s":
// 				var snare = new Audio("sounds/snare.mp3");
// 				snare.play();
// 				break;
// 			case "d":
// 				var tom1 = new Audio("sounds/tom-1.mp3");
// 				tom1.play();
// 				break;
// 			case "j":
// 				var tom2 = new Audio("sounds/tom-2.mp3");
// 				tom2.play();
// 				break;
// 			case "k":
// 				var tom3 = new Audio("sounds/tom-3.mp3");
// 				tom3.play();
// 				break;
// 			case "l":
// 				var tom4 = new Audio("sounds/tom-4.mp3");
// 				tom4.play();
// 				break;
// 				default:
// 					alert("teest example");

// 		}
// 	});
// }

// now here wehave added keyboard input

var numberOfButtons = document.querySelectorAll(".drum").length;
for (var i = 0; i < numberOfButtons; i++) {
	document.querySelectorAll("button")[i].addEventListener("click", function () {

		var buttonInnerHTML = this.innerHTML;
		makeSound(buttonInnerHTML);
		buttonAnimation(buttonInnerHTML);

	});
}


document.addEventListener("keydown", function (event) {
	makeSound(event.key);
	buttonAnimation(event.key);
});

function makeSound(key) {
	switch (key) {
		case "w":
			var crash = new Audio("sounds/crash.mp3");
			crash.play();
			break;

		case "a":
			var kick = new Audio("sounds/kick-bass.mp3");
			kick.play();
			break;
		case "s":
			var snare = new Audio("sounds/snare.mp3");
			snare.play();
			break;
		case "d":
			var tom1 = new Audio("sounds/tom-1.mp3");
			tom1.play();
			break;
		case "j":
			var tom2 = new Audio("sounds/tom-2.mp3");
			tom2.play();
			break;
		case "k":
			var tom3 = new Audio("sounds/tom-3.mp3");
			tom3.play();
			break;
		case "l":
			var tom4 = new Audio("sounds/tom-4.mp3");
			tom4.play();
			break;
		default:
			alert(" kindly press the mention key or Images");

	}
}

function buttonAnimation(currentKey){
	var activeButton= document.querySelector("."+ currentKey);
	activeButton.classList.add("pressed");
	setTimeout( function(){
		activeButton.classList.remove("pressed");
	}, 100)
}