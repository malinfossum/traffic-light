function changePage(newPage) {
	currentPage = newPage;
	updateView();
}

function setLights(red, yellow, green) {
	trafficLight.redOn = red;
	trafficLight.yellowOn = yellow;
	trafficLight.greenOn = green;
	updateView();
}

function startTrafficLight() {
	setLights(true, false, false);

	setTimeout(() => {
		setLights(true, true, false);
	}, 1000);

	setTimeout(() => {
		setLights(false, false, true);
	}, 2000);
}
