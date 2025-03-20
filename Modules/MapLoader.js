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
	Name		Map Loader
	Description	Loads a map from a JSON file.
	Author(s)	Steven M.
	Version		0.1
	License		LGPLv3
*/

var mapLoaded = false;

function Map_load(json, startX, startY) {
	var blockCount = 0;
	var overlayList = [];
	$("title").text(json.name + " - " + Global_Name);
	if (!$(".edge").length) {
		$(".gameLayer").before("<div class=\"edge\" style=\"width: 320px; height: 16px; left: 3px; top: -15px; position: absolute;\"></div>");
		$(".gameLayer").before("<div class=\"edge\" style=\"width: 320px; height: 16px; left: 3px; bottom: -15px; position: absolute;\"></div>");
		$(".gameLayer").before("<div class=\"edge\" style=\"width: 16px; height: 240px; left: -15px; top: 3px; position: absolute;\"></div>");
		$(".gameLayer").before("<div class=\"edge\" style=\"width: 16px; height: 240px; right: -15px; top: 3px; position: absolute;\"></div>");
	}
	Music_play(json);
	if ($(".map").length) {
		$(".map").remove();
		$(".gameLayer").removeAttr("style");
	}
	if ($(".player").length) {
		$(".gameLayer").removeAttr("style");
		$(".gameLayer").empty();
	}
	$(".gameLayer").append("<div class=\"map\"></div>");
	$(".gameLayer").css("background-image", "url(" + json.background + ")");
	$.each(json, function(key, value) {
		if (key.indexOf("overlay") != -1)
			overlayList.push(key + ":" + value);
		if (key.indexOf("javascript") != -1)
			eval(value);
	});
	if (json.line1 != undefined) {
		for (var i = 1; i <= 15; i++) {
			var currentLine = eval("json.line" + i);
			for (var j = 0; j < 20; j++) {
				var blockType = " wall";
				blockCount++;
				if (currentLine[j] != 0) {
					if (json.textures[currentLine[j] - 1].replace(/[^<>]+/g, "").length)
						blockType = json.textures[currentLine[j] - 1].replace(/[^<>]+/g, "").replace(">", " floor").replace("<", " exit");
					$(".map").append("<div class=\"wall" + blockCount + blockType + "\" style=\"top: " + (i - 1) * 16 + "px; left: " + j * 16 + "px; " + (json.textures[currentLine[j] - 1].indexOf("^") == -1 ? "" : "z-index: 100; ") + "background-image: url('" + json.textures[currentLine[j] - 1].replace(/[<>^]+/g, "") + "')\"></div>");
		}}}
		for (var i = 1; i <= overlayList.length; i++) {
			var currentOverlay = eval("json.overlay" + i);
			var blockType = " wall"
			if (currentOverlay[2] != 0) {
				if (json.textures[currentOverlay[2] - 1].replace(/[^<>]+/g, "").length)
					blockType = json.textures[currentOverlay[2] - 1].replace(/[^<>]+/g, "").replace(">", " floor").replace("<", " exit");
				$(".map").append("<div class=\"overlay" + i + " overlay" + blockType + "\" style=\"top: " + (currentOverlay[1] - 1) * 16 + "px; left: " + (currentOverlay[0] - 1) * 16 + "px; " + (json.textures[currentOverlay[2] - 1].indexOf("^") == -1 ? "" : "z-index: 100; ") + "background-image: url('" + json.textures[currentOverlay[2] - 1].replace(/[<>^]+/g, "") + "')\"></div>");
		}}
		GameLoop_start(json, startX, startY);
		exitingMap = false;
}}