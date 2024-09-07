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
	Name		Game Loop
	Description	Does the game loop stuff.
	Author(s)	Steven M.
	Version		0.1
	License		LGPLv3
*/

/* Dash */
coolDown = 0;
speed = 1;

/* Input */
menuOpen = false;

/* Player */
playerCords = [0,0];
/* Player Sprite */
facingLeft = false;

/* Saves */
saveLoaded = false;

function startGameLoop(json, startX, startY) {
	var gameFPS = 60;

	/* Dash */
	var dash = [json.enableDash == undefined ? true : json.enableDash,json.enableUltraDash == undefined ? false : json.enableUltraDash];
	
	/* Input */
	var input = [];
	var inputMap = [37,38,39,40,16,17,32,13];
	for (i = 0; i < inputMap.length; i++)
		input.push(false);
	
	/* Player Sprite */
	var walkFrame = 0;
	var walkAnim = false;
	var playerSprite = json.playerSprite == undefined ? "Assets/Images/Players/SG" : json.playerSprite;

	if (json.startPos != undefined)
		playerCords = json.startPos;

	if (URLParams.has("load") && !saveLoaded) {
		var save = eval("\"save" + URLParams.get("load") + "\"");
		for (var i = 0; i < saveList.length; i++) {
			switch (localStorage.getItem(save).split(";")[1].split(":")[i]) {
				case "array":
					var type = "[]";
					break;
				case "number":
					var type = "  ";
					break;
				default:
					var type = "\"\"";
			}
			console.log(saveList[i] + " = " + type[0] + localStorage.getItem(save).split(";")[0].split(":")[i] + type[1]);
			eval(saveList[i] + " = " + type[0] + localStorage.getItem(save).split(";")[0].split(":")[i] + type[1]);
		}
		saveLoaded = true;
	}
  
	gameInterval = setInterval(gameLoop, 1000 / gameFPS);
	walkInterval = setInterval(walkLoop, 6000 / gameFPS);
  
	$(".gameLayer").append("<div class=\"dashBar\"></div>");
	$(".gameLayer").append("<div class=\"speedBar\"></div>");
	$(".gameLayer").append("<img class=\"player\" src=\"" + playerSprite + "0.png\" style=\"transform: scaleX(" + (facingLeft ? "-" : "" ) + "1);\"></img>");

	$(document).keydown(function(event) {
		if (inputMap.indexOf(event.keyCode) != -1 && !menuOpen)
			input[inputMap.indexOf(event.keyCode)] = true;
	});   
 
	$(document).keyup(function(event) {
		if (inputMap.indexOf(event.keyCode) != -1)
			input[inputMap.indexOf(event.keyCode)] = false;
	});

	function walkLoop() {
		if (!menuOpen) {
			$(".player").attr("src", playerSprite + (walkFrame) % 2 + ".png");
			if ((input[0] && input[2]) || (input[1] && input[3]))
				$(".player").attr("src", playerSprite + "2.png");
			else if (walkAnim)
				walkFrame++;
			else
				walkFrame = 0;
	}}
	
	function mapExit(type,overlay,overlayInfo) {
		switch (type) {
			case "map":
				if (overlay)
					var jsonLoad = overlayInfo[5];
				else
					var jsonLoad = json.exitMap;
				$.getJSON("Assets/Maps/" + jsonLoad + ".json", function(json) {
					clearInterval(gameInterval);
					clearInterval(walkInterval);
					loadedMap = jsonLoad;
					loadMap(json);
				});
				break;
			case "intermission":
				addModule("intermissionPlayer.js");
				if (overlay)
					var jsonLoad = overlayInfo[5];
				else
					var jsonLoad = json.exitIntermission;
				$.getJSON("Assets/Intermissions/" + jsonLoad + ".json", function(json) {
					playIntermission(json);
				});
				break;
			case "menu":
				addModule("menu.js");
				if (overlay) {
					var jsonLoad = overlayInfo[5];
					$.getJSON("Assets/Menus/" + jsonLoad + ".json", function(json) {
						menuOpen = true;
						loadMenu(json,true,jsonLoad);
					});
				}
				break;
	}}

	$(".player").css("left", playerCords[0]);
	$(".player").css("top", playerCords[1]);

	function gameLoop() {
		if (!menuOpen) {
			$(".player").css("transform", "scaleX(" + (facingLeft ? "-1" : "1") + ")");

			if (speed > 1) {
				$(".speedBar").css("width", speed * 4);
				$(".speedBar").css("display", "block");
				speed--;
			} else {
				speed = 1;
				$(".speedBar").css("display", "none");
			}
			
			if (coolDown > 0) {
				$(".dashBar").css("width", coolDown / 2);
				$(".dashBar").css("display", "block");
				$(".dashBar").css("filter", "hue-rotate(" + coolDown + "deg)");
				coolDown--;
			} else {
				coolDown = 0;
				$(".dashBar").css("display", "none");
			}
			
			if (input.slice(0, 4).indexOf(true) != -1) {
				if (input[0]) 
					facingLeft = true;
				else if (input[2])
					facingLeft = false;
				
				playerCords[0] += (input[2] - input[0]) * speed;
				playerCords[1] += (input[3] - input[1]) * speed;
				$(".player").css("left", playerCords[0]);
				$(".player").css("top", playerCords[1]);
				
				touchObject = $(".wall").overlaps(".player").targets.length + $(".edge").overlaps(".player").targets.length;
				touchExit = $(".exit").overlaps(".player").targets.length;
				touchOverlayExit = $(".overlay.exit").overlaps(".player").targets;
				
				if ((touchExit && !touchOverlayExit.length) && (json.exitMap != undefined || json.exitIntermission != undefined))
					mapExit(json.exitMap == undefined ? "intermission" : "map",false);
				if (touchOverlayExit.length) {
					var overlayInfo = eval("json." + touchOverlayExit[0].className.split(" ")[0]);
					mapExit(overlayInfo[4],true,overlayInfo);
				}

				if (touchObject) {
					playerCords[0] -= (input[2] - input[0]) * speed;
					playerCords[1] -= (input[3] - input[1]) * speed;
					speed = 1;
					walkAnim = false;
				} else {
					walkAnim = true;
					if (input[4] && coolDown <= 0 && dash[0]) {
						speed = 10;
						coolDown = 100;
					}
					if (input[5] && coolDown <= 0 && dash[1]) {
						speed = 12;
						coolDown = 130;
				}}
				$(".player").css("left", playerCords[0]);
				$(".player").css("top", playerCords[1]);
			} else
				walkAnim = false;
}}}