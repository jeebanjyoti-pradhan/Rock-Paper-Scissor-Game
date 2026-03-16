let userScore = 0;
let systemScore = 0;
const choices = document.querySelectorAll(".choice");
// pass the required html code in js for change
const msg = document.querySelector("#msg");
const scoreUser = document.querySelector("#user");
const scoreComp = document.querySelector("#system");


//import computer choice code.
const sysdata = () => {
	const option = ["rock", "paper", "scissors"];
	const random = Math.floor(Math.random() * 3);
	return option[random]
}
//Draw game condition.
const drawgame = () => {
	msg.innerText = "Game was draw. Play again";
	msg.style.backgroundColor = "#081b31";
};

//Winner game code.
const showWin = (userWin, userCh, syschoice) => {
	if (userWin) {
		userScore++;
		scoreUser.innerText = userScore;
		msg.innerText = `You Win! Your ${userCh} beats ${syschoice}`;
		msg.style.backgroundColor = "green";

	} else {
		systemScore++;
		scoreComp.innerText = systemScore;

		msg.innerText = `You lose.${syschoice} beats your ${userCh}`;
		msg.style.backgroundColor = "red";
	}
};
//import user choice code.
const playgame = (userCh) => {

	const syschoice = sysdata();

	// check condition for game
	if (userCh === syschoice) {
		drawgame();
	} else {
		let userWin = true;
		if (userCh === "rock") {
			// paper, scissors
			userWin = syschoice === "scissors" ? true : false;
		} else if (userCh === "paper") {
			//rock,scissor
			userWin = syschoice === "rock" ? true : false;
		} else {
			//rock, scissors
			userWin = syschoice === "rock" ? false : true
		}
		showWin(userWin, userCh, syschoice);
	}

};
//Add eventListener to the choices, when choose any choce, id os that choice found and start the game
choices.forEach((choice) => {
	choice.addEventListener("click", () => {
		const userCh = choice.getAttribute("id")
		playgame(userCh);
	});
});