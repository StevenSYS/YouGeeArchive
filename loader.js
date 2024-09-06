/*
	This file is part of YouGee.

	YouGee is free software: you can redistribute it and/or modify
	it under the terms of the GNU Lesser General Public License as published by
	the Free Software Foundation, either version 3 of the License, or
	any later version.

	YouGee is distributed in the hope that it will be useful,
	but WITHOUT ANY WARRANTY; without even the implied warranty of
	MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
	GNU Lesser General Public License for more details.

	You should have received a copy of the GNU Lesser General Public License along with YouGee.
	If not, see <https://www.gnu.org/licenses/>.
*/

const URLParams = new URLSearchParams(window.location.search);
var loadedMap;

$("body").append("<script src=\"jquery.overlaps.js\"></script>");
addModule("saveGames.js");
addModule("soundAndMusic.js");
addModule("textPopups.js");

$(document).ready(function() {
	$("body").on("contextmenu", function() {
		return false;
	});
	if (URLParams.has("secret")) {
		$("body").append("<script src=\"Assets/Remove/secret.js\"></script>");
		$.getJSON("Assets/Remove/" + URLParams.get("secret") + ".json", function(json) {
			loadSecret(json);
	});} else if (URLParams.has("blockBreak")) {
		addModule("blockBreak.js");
		blockBreakInit();
	} else if (URLParams.has("menu")) {
		addModule("menu.js");
		$.getJSON("Assets/Menus/" + URLParams.get("menu") + ".json", function(json) {
			loadMenu(json, false, "Assets/Menus/" + URLParams.get("menu") + ".json")
	});} else if (URLParams.has("startIntermission")) {
		addModule("intermissionPlayer.js");
		$.getJSON("Assets/Intermissions/" + URLParams.get("startIntermission") + ".json", function(json) {
			intermissionInit(json);
	});} else if (URLParams.has("oldStartMap")) {
		addModule("mapLoader.js");
		addModule("oldGameLoop.js");
		$.getJSON("Assets/Maps/" + URLParams.get("oldStartMap") + ".json", function(json) {
			loadedMap = URLParams.get("oldStartMap");
			loadMap(json);
	});} else if (URLParams.has("startMap")) {
		addModule("mapLoader.js");
		addModule("gameLoop.js");
		$.getJSON("Assets/Maps/" + URLParams.get("startMap") + ".json", function(json) {
			loadedMap = URLParams.get("startMap");
			loadMap(json);
	});} else {
		addModule("intermissionPlayer.js");
		$.getJSON("Assets/Intermissions/Intro.json", function(json) {
			intermissionInit(json);
});}});