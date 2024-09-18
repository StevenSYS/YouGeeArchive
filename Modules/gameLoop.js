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
speed = 2;

/* Input */
menuOpen = [false, false];
var gameInterval, walkInterval;

/* Player */
playerCords = [0,0];
/* Player Sprite */
facingLeft = false;

/* Saves */
saveLoaded = false;

exitingMap = false;

function startGameLoop(json, startX, startY) {
	var gameFPS = 30;

	/* Dash */
	var dash = [json.enableDash == undefined ? true : json.enableDash,json.enableUltraDash == undefined ? false : json.enableUltraDash];
	
	/* Input */
	const input = [];
	const inputMap = [];
	for (i = 0; i < localStorage.getItem("controlBindings").split(",").length; i++)
		inputMap.push(parseInt(localStorage.getItem("controlBindings").split(",")[i]));
	for (i = 0; i < inputMap.length; i++)
		input.push(false);
	
	/* Player Sprite */
	var walkFrame = 0;
	var walkAnim = false;
	var playerSprite = json.playerSprite == undefined ? "Assets/Images/Players/SG" : json.playerSprite;

	if (startX != undefined && startY != undefined)
		playerCords = [startX, startY];
	else if (json.startPos != undefined)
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
			eval(saveList[i] + " = " + type[0] + localStorage.getItem(save).split(";")[0].split(":")[i] + type[1]);
		}
		saveLoaded = true;
	}

	if (gameInterval) {
		clearInterval(gameInterval);
		clearInterval(walkInterval);
	}
	gameInterval = setInterval(gameLoop, 1000 / gameFPS);
	walkInterval = setInterval(walkLoop, 3000 / gameFPS);
  
	$(".gameLayer").append("<div class=\"dashBar\"></div>");
	$(".gameLayer").append("<div class=\"speedBar\"></div>");
	$(".gameLayer").append("<img class=\"player\" src=\"" + playerSprite + "0.png\" style=\"transform: scaleX(" + (facingLeft ? "-" : "" ) + "1);\"></img>");

	$(document).on("keydown", keyDown);
	$(document).on("keyup", keyUp);

	function keyDown(event) {
		if (inputMap.indexOf(event.keyCode) != -1 && !menuOpen[0])
			input[inputMap.indexOf(event.keyCode)] = true;
	}
 
	function keyUp(event) {
		if (inputMap.indexOf(event.keyCode) != -1)
			input[inputMap.indexOf(event.keyCode)] = false;
	}

	function walkLoop() {
		if (!menuOpen[0]) {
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
					loadedMap = jsonLoad;
					if (overlay && (overlayInfo[6] != undefined && overlayInfo[7] != undefined)) {
						var cords = [];
						for (var i = 0; i < 2; i++) {
							if (overlayInfo[i + 6].indexOf("+") != -1)
								cords.push(playerCords[i] + parseInt(overlayInfo[i + 6]));
							else
								cords.push(parseInt(overlayInfo[i + 6]));
						}
						loadMap(json, cords[0], cords[1]);
					} else
						loadMap(json);
				});
				break;
			case "intermission":
				addModule("intermissionPlayer.js");
				if (overlay)
					var jsonLoad = overlayInfo[5];
				else
					var jsonLoad = json.exitIntermission;
				$.getJSON("Assets/Intermissions/" + jsonLoad + ".json", function(jsonIntermission) {
					playIntermission(jsonIntermission);
				});
				break;
			case "menu":
				addModule("menu.js");
				if (overlay) {
					var jsonLoad = overlayInfo[5];
					$.getJSON("Assets/Menus/" + jsonLoad + ".json", function(jsonMenu) {
						menuOpen[0] = true;
						loadMenu(jsonMenu,true,jsonLoad);
				});}
				break;
	}}

	$(".player").css("left", playerCords[0]);
	$(".player").css("top", playerCords[1]);

	function gameLoop() {
		if (!menuOpen[0] && menuOpen[1]) {
			playMusic(json);
			menuOpen[1] = false;
		} else if (!menuOpen[0] && !menuOpen[1]) {
			$(".player").css("transform", "scaleX(" + (facingLeft ? "-1" : "1") + ")");

			if (speed > 2) {
				$(".speedBar").css("width", speed * 4);
				$(".speedBar").css("display", "block");
				speed--;
			} else {
				speed = 2;
				$(".speedBar").css("display", "none");
			}
			
			if (coolDown > 0) {
				$(".dashBar").css("width", coolDown);
				$(".dashBar").css("display", "block");
				$(".dashBar").css("filter", "hue-rotate(" + coolDown + "deg)");
				coolDown--;
			} else {
				coolDown = 0;
				$(".dashBar").css("display", "none");
			}

			if (input[6] && !exitingMap) {
				var touchOverlayExit = $(".overlay.exit").overlaps(".player").targets;
				if (touchOverlayExit.length) {
					var overlayInfo = eval("json." + touchOverlayExit[0].className.split(" ")[0]);
					if (overlayInfo[3]) {
						if (overlayInfo[4] == "map")
							exitingMap = true;
						mapExit(overlayInfo[4],true,overlayInfo);
			}}}

			if (input[7]) {
				addModule("menu.js");
				var jsonLoad = "Pause/PauseMenu";
				$.getJSON("Assets/Menus/" + jsonLoad + ".json", function(json) {
					menuOpen[0] = true;
					loadMenu(json,true,jsonLoad);
			});}
			
			if (input.slice(0, 4).indexOf(true) != -1) {
				if (input[0]) 
					facingLeft = true;
				else if (input[2])
					facingLeft = false;
				
				playerCords[0] += (input[2] - input[0]) * speed;
				playerCords[1] += (input[3] - input[1]) * speed;
				$(".player").css("left", playerCords[0]);
				$(".player").css("top", playerCords[1]);
				
				var touchObject = $(".wall").overlaps(".player").targets.length + $(".edge").overlaps(".player").targets.length;
				var touchExit = $(".exit").overlaps(".player").targets.length;
				var touchOverlayExit = $(".overlay.exit").overlaps(".player").targets;
				
				if ((touchExit && !touchOverlayExit.length) && (json.exitMap != undefined || json.exitIntermission != undefined) && !exitingMap) {
					exitingMap = true;
					mapExit(json.exitMap == undefined ? "intermission" : "map",false);
				}

				if (touchOverlayExit.length && !exitingMap) {
					var overlayInfo = eval("json." + touchOverlayExit[0].className.split(" ")[0]);
					if (!overlayInfo[3]) {
						if (overlayInfo[4] == "map")
							exitingMap = true;
						mapExit(overlayInfo[4],true,overlayInfo);
				}}

				if (touchObject) {
					playerCords[0] -= (input[2] - input[0]) * speed;
					playerCords[1] -= (input[3] - input[1]) * speed;
					speed = 1;
					walkAnim = false;
				} else {
					walkAnim = true;
					if (input[4] && coolDown <= 0 && dash[0]) {
						speed = 10;
						coolDown = 50;
					}
					if (input[5] && coolDown <= 0 && dash[1]) {
						speed = 12;
						coolDown = 65;
				}}
				$(".player").css("left", playerCords[0]);
				$(".player").css("top", playerCords[1]);
			} else
				walkAnim = false;
}}}