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

/*	Module Info
	Name		Intermission Player
	Description	Play a intermission video using a JSON file.
	Author(s)	Steven M.
	Version		0.1
	License		LGPLv3
*/

function Intermission_Play(JSON) {
	$("title").text(JSON.title + " - " + Global_Name);
	$(".Global_GameLayer").removeAttr("style");
	$.each(JSON, function(key, value) {
		if (key.indexOf("javascript") != -1)
			eval(value);
	});
	if ($(".GameLoop_Player").length) {
		clearInterval(GameLoop_Interval);
		clearInterval(GameLoop_WalkInterval);
		$(".Global_GameLayer").empty();
	}
	if (!$(".Intermission_Layer").length)
		$(".Global_GameLayer").append("<div class=\"Intermission_Layer\" style=\"width: 320px; height: 240px;\"></div>");
	else if ($(".Intermission_Video").length)
		$(".Intermission_Video").remove();

	$(".Intermission_Layer").append("<video width=\"320px\" height=\"240px\" autoplay=\"on\" class=\"Intermission_Video\"><source src=\"Assets/Intermissions/Videos/" + JSON.video + ".mp4\" type=\"video/mp4\"></source></video>");
	if (JSON.volume != undefined)
		$(".Intermission_Video").prop("volume", JSON.volume);
	Music_Play(JSON);
	
	$("video").on("ended", function() {
		url = window.location.href.replace(window.location.search, "");
		if (JSON.endMenu != undefined) {
			window.location.href = url + "?Menu=" + JSON.endMenu;
		} else if (JSON.endIntermission != undefined) {
			$.getJSON("Assets/Intermissions/" + JSON.endIntermission + ".JSON", function(JSON_Intermission) {
				Intermission_Play(JSON_Intermission);
		});} else if (JSON.endMap != undefined) {
			$(".Intermission_Layer").remove();
			$.getJSON("Assets/Maps/" + JSON.endMap + ".JSON", function(JSON_Map) {
				Module_Add("MapLoader.js");
				Module_Add("GameLoop.js");
				loadedMap = JSON.endMap;
				Map_Load(JSONMap);
});}});}