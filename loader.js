/*
	This file is part of YouGee.

	YouGee is free software: you can redistribute it and/or modify
	it under the terms of the GNU Lesser General Public License as published by
	the Free Software Foundation, either version 3 of the License, or
	(at your option) any later version.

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
$("body").append("<script src=\"Modules/saveGames.js\"></script>");
$("body").append("<script src=\"Modules/soundAndMusic.js\"></script>");
$("body").append("<script src=\"Modules/textPopups.js\"></script>");

$(document).ready(function() {
	$("body").on("contextmenu", function() {
		return false;
	})
	if (URLParams.has("secret")) {
		$("body").append("<script src=\"Assets/Remove/secret.js\"></script>");
		$.getJSON("Assets/Remove/" + URLParams.get("secret") + ".json", function(json) {
			loadSecret(json);
	})} else if (URLParams.has("blockBreak")) {
		$("body").append("<script src=\"Modules/blockBreak.js\"></script>");
		blockBreakInit();
	} else if (URLParams.has("menu")) {
		$("body").append("<script src=\"Modules/menu.js\"></script>");
		$.getJSON("Assets/Menus/" + URLParams.get("menu") + ".json", function(json) {
			$(".frame").css("overflow-y", "auto");
			$(".frame").css("overflow-x", "hidden");
			loadMenu(json);
	})} else if (URLParams.has("startIntermission")) {
		$("body").append("<script src=\"Modules/intermissionPlayer.js\"></script>");
		$.getJSON("Assets/Intermissions/" + URLParams.get("startIntermission") + ".json", function(json) {
			intermissionInit(json);
	})} else if (URLParams.has("startMap")) {
		$("body").append("<script src=\"Modules/mapLoader.js\"></script>");
		$("body").append("<script src=\"Modules/gameLoop.js\"></script>");
		$.getJSON("Assets/Maps/" + URLParams.get("startMap") + ".json", function(json) {
			loadedMap = URLParams.get("startMap");
			mapInit(json);
	})} else {
		$("body").append("<script src=\"Modules/intermissionPlayer.js\"></script>");
		$.getJSON("Assets/Intermissions/Intro.json", function(json) {
			intermissionInit(json);
})}})