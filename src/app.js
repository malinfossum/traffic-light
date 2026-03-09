function updateView() {
	app.innerHTML = /*HTML*/ `
		<div class="shell">
        	<header class="header">${header()}</header>
        	<main id="main" class="card">${createPage(currentPage)}</main>
      	</div>
	`;
}
updateView();

function createPage(page) {
	if (page === "home") return homeView();
	else {
		return /*HTML*/ `
			<h2>404 - page not found.</h2>
		`;
	}
}
