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
	Name		Map Loader
	Description	Loads a map from a JSON file.
	Author(s)	Steven M.
	Version		0.1
	License		LGPLv3
*/

/* Integers */
wallCount = 0;

function mapInit(json) {
	$(".frame").css("cursor", "none");
	$(".frame").css("user-select", "none");
	$(".frame").before("<div class=\"edge\" style=\"width: 320px; height: 16px; left: 3px; top: -15px; position: absolute;\"></div>");
	$(".frame").before("<div class=\"edge\" style=\"width: 320px; height: 16px; left: 3px; bottom: -15px; position: absolute;\"></div>");
	$(".frame").before("<div class=\"edge\" style=\"width: 16px; height: 240px; left: -15px; top: 3px; position: absolute;\"></div>");
	$(".frame").before("<div class=\"edge\" style=\"width: 16px; height: 240px; right: -15px; top: 3px; position: absolute;\"></div>");
	loadMap(json);
}

function loadMap(json,startX,startY) {
	if ($(".map").length) {
		wallCount = 0;
		$(".map").remove();
	}

	playMusic(json);
	$(".frame").append("<div class=\"map\" style=\"width: 320px; height: 240px;\"></div>");
	$("title").replaceWith("<title>" + json.name + " - Unnamed Game</title>");

	for (i = 1; eval("json.line" + i + " != undefined"); i++) {
		for (j = 0; j <= eval("json.line" + i + ".length"); j++) {
			wallCount++;
			if (eval("json.line" + i + "[" + j + "]") > 0) {
				$(".map").append("<div class=\"wall wall" + wallCount + "\" style=\"background-image: url('" + json.textures[eval("json.line" + i + "[" + j + "]") - 1].replace(">", "").replace("<", "").replace("^", "") + "');\"></div>");
				$(".wall" + wallCount).css("left", j * 16);
				$(".wall" + wallCount).css("top", i * 16 - 16);
				
				if (json.textures[eval("json.line" + i + "[" + j + "]") - 1].indexOf(">") != -1) {
					$(".wall" + wallCount).addClass("floor");
					$(".wall" + wallCount).removeClass("wall");
				}
				if (json.textures[eval("json.line" + i + "[" + j + "]") - 1].indexOf("<") != -1)
					$(".wall" + wallCount).addClass("exit");
				if (json.textures[eval("json.line" + i + "[" + j + "]") - 1].indexOf("^") != -1)
					$(".wall" + wallCount).css("z-index", "5");
	}}}

	$(".frame").css("background-image", "url(\"" + json.background + "\")");
	
	for (l = 1; eval("json.overlay" + l + " != undefined"); l++) {
		if (eval("json.overlay" + l + "[0] != 0")) {
			$(".map").append("<div class=\"oWall" + l + " overlay wall\" style=\"background-image: url('" + json.textures[eval("json.overlay" + l + "[2]") - 1].replace(">", "").replace("<", "").replace("^", "") + "');\"></div>");
			$(".oWall" + l).css("left", eval("json.overlay" + l + "[0]") * 16 - 16);
			$(".oWall" + l).css("top", eval("json.overlay" + l + "[1]") * 16 - 16);
			if (json.textures[eval("json.overlay" + l + "[2]") - 1].indexOf(">") != -1) {
				$(".oWall" + l).addClass("floor");
				$(".oWall" + l).removeClass("wall");
			}
			if (json.textures[eval("json.overlay" + l + "[2]") - 1].indexOf("<") != -1)
				$(".oWall" + l).addClass("exit");
			if (json.textures[eval("json.overlay" + l + "[2]") - 1].indexOf("^") != -1)
				$(".oWall" + l).css("z-index", "10");
			if (eval("json.overlay" + l + "[4]") == true) {
				$(".oWall" + l).removeClass("exit");
				$(".oWall" + l).addClass("oButton");
	}}}
	startGameLoop(json,startX,startY);
}