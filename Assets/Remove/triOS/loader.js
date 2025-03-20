const URLParams = new URLSearchParams(window.location.search);

$(document).ready(function() {
	$("body").on("contextmenu", function() {
		return false;
	})
	if (URLParams.has("triOS")) {
		addModule("triOSAPI.js");
		addModule("triOS.js");
		$.getJSON("Assets/triOS/" + URLParams.get("triOS") + ".json", function(json) {
			starttriOS(json);
	})} else {
		addModule("menu.js");
		$.getJSON("Assets/Menus/Dev.json", function(json) {
			$(".frame").css("overflow-y", "auto");
			$(".frame").css("overflow-x", "hidden");
			loadMenu(json);
})}})