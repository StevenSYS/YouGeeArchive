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

/*	Module Info
	Name		Intermission Player
	Description	Play a intermission video using a JSON file.
	Author(s)	Steven M.
	Version		0.1
	License		LGPLv3
*/

function intermissionInit(json) {
	$(".frame").css("cursor", "none");
	$(".frame").css("user-select", "none");
	playIntermission(json);
}

function playIntermission(json) {
	$("title").replaceWith("<title>" + json.title + " - YouGee</title>");
	if (!$(".intermission").length)
		$(".frame").append("<div class=\"intermission\" style=\"width: 320px; height: 240px;\"></div>");
	if ($(".intermissionVideo").length)
		$(".intermissionVideo").remove();
	if ($(".player").length) {
		clearInterval(gameInterval);
		clearInterval(walkInterval);
		$(".player").remove();
		$(".dashBar").remove();
		$(".speedBar").remove();
		wallCount = 0;
		$(".map").remove();
		$(".edge").remove();
	}

	$(".intermission").append("<video width=\"320px\" height=\"240px\" autoplay=\"on\" class=\"intermissionVideo\"><source src=\"Assets/Intermissions/Videos/" + json.video + ".mp4\" type=\"video/mp4\"></source></video>");
	if (json.volume != undefined)
		$(".intermissionVideo").prop("volume", json.volume);
	playMusic(json);
	
	$("video").on("ended", function() {
		url = window.location.href.replace(window.location.search, "");
		if (json.endMenu != undefined) {
			window.location.href = url + "?menu=" + json.endMenu;
		} else if (json.endIntermission != undefined) {
			$.getJSON("Assets/Intermissions/" + json.endIntermission + ".json", function(jsonIM) {
				playIntermission(jsonIM);
		})} else if (json.endMap != undefined) {
			$(".intermission").remove();
			$.getJSON("Assets/Maps/" + json.endMap + ".json", function(jsonMap) {
				$("body").append("<script src=\"Modules/mapLoader.js\"></script>");
				$("body").append("<script src=\"Modules/gameLoop.js\"></script>");
				loadedMap = json.endMap;
				if ($("edge").length)
					loadMap(jsonMap);
				else
					mapInit(jsonMap);
})}})}