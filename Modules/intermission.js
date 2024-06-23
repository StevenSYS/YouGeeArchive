/*
	This file is part of (NAME OF THE GAME).

	(NAME OF THE GAME) is free software: you can redistribute it and/or modify
	it under the terms of the GNU Lesser General Public License as published by
	the Free Software Foundation, either version 3 of the License, or
	(at your option) any later version.

    (NAME OF THE GAME) is distributed in the hope that it will be useful,
    but WITHOUT ANY WARRANTY; without even the implied warranty of
    MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
    GNU Lesser General Public License for more details.

	You should have received a copy of the GNU Lesser General Public License along with (NAME OF THE GAME).
	If not, see <https://www.gnu.org/licenses/>.
*/

/*	Module Info
	Name		Intermission Loader
	Description	Loads a intermission video using a JSON file.
	Author(s)	Steven M.
	Version		0.1
	License		LGPLv3
*/

function loadIntermission(json) {
	$("title").replaceWith("<title>" + json.title + " - Unnamed Game</title>");
	$(".frame").css("cursor", "none");
	$(".frame").css("user-select", "none");
	$(".frame").append("<div class=\"intermissions\" style=\"width: 320px; height: 240px;\"></div>");
	$(".intermissions").append("<video width=\"320px\" height=\"240px\" autoplay=\"on\"><source src=\"Assets/Intermissions/Videos/" + json.video + ".mp4\" type=\"video/mp4\"></source></video>");
	
	$("video").on("ended", function() {
		var url = window.location.href.replace(window.location.search, '');
		if (json.endMenu != undefined) {
			window.location.href = url + "?menu=" + json.endMenu;
		} else if (json.endIntermission != undefined) {
			window.location.href = url + "?intermission=" + json.endIntermission;
		} else if (json.endMap != undefined) {
			window.location.href = url + "?map=" + json.endMap;
}})}