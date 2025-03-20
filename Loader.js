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
Global_Name = "YouGee";

$("body").append("<script src=\"Modules/ModuleAdder.js\"></script>");
Module_Add("jquery.overlaps.js", "");
Module_Add("SaveGames.js");
Module_Add("SoundMusic.js");
Module_Add("TextPopups.js");
Module_Add("ElementStuff.js");

if (localStorage.getItem("GameLoop_Bindings") == null) {
	localStorage.setItem("GameLoop_Bindings", [37,38,39,40,16,17,32,13]);
}

$(document).ready(function() {
	$("body").on("contextmenu", function() {
		return false;
	});
	if (URLParams.has("Secret")) {
		Module_Add("Secret.js", "Assets/Remove/");
		$.getJSON("Assets/Remove/" + URLParams.get("secret") + ".json", function(JSON) {
			Secret_Load(JSON);
	});} else if (URLParams.has("BlockBreak")) {
		Module_Add("BlockBreak.js");
		BlockBreak_Init();
	} else if (URLParams.has("Menu")) {
		Module_Add("MenuLoader.js");
		$.getJSON("Assets/Menus/" + URLParams.get("Menu") + ".json", function(JSON) {
			Menu_Load(JSON, false, URLParams.get("Menu"))
	});} else if (URLParams.has("StartIntermission")) {
		Module_Add("IntermissionPlayer.js");
		$.getJSON("Assets/Intermissions/" + URLParams.get("StartIntermission") + ".json", function(JSON) {
			Intermission_Play(JSON);
	});} else if (URLParams.has("StartMap")) {
		Module_Add("MapLoader.js");
		Module_Add("GameLoop.js");
		$.getJSON("Assets/Maps/" + URLParams.get("startMap") + ".json", function(JSON) {
			loadedMap = URLParams.get("startMap");
			Map_Load(JSON);
	});} else {
		Module_Add("IntermissionPlayer.js");
		$.getJSON("Assets/Intermissions/Intro.json", function(JSON) {
			Intermission_Play(JSON);
});}});