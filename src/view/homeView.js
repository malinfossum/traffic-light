function homeView() {
	return /*HTML*/ `
  <section class="header">

    <div class="traffic-light">
      <div class="light ${trafficLight.redOn ? "red" : ""}"></div>
      <div class="light ${trafficLight.yellowOn ? "yellow" : ""}"></div>
      <div class="light ${trafficLight.greenOn ? "green" : ""}"></div>
    </div>

    <br>

    <div class="buttons">
      <button onclick="setLights(true, false, false)">Red</button>
      <button onclick="setLights(true, true, false)">Red + Yellow</button>
      <button onclick="setLights(false, false, true)">Green</button>
    </div>

    <button onclick="startTrafficLight()">Start Auto</button>

  </section>
	`;
}
