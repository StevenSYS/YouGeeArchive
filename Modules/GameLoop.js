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
CoolDown = 0;
Speed = 2;

/* Input */
MenuOpen = [false, false];
var GameLoop_GameInterval, GameLoop_WalkInterval;

/* Player */
PlayerCords = [0,0];
/* Player Sprite */
FacingLeft = false;

/* Saves */
SaveLoaded = false;

ExitingMap = false;

function GameLoop_Start(JSON, StartX, StartY) {
	var GameFPS = 30;

	/* Dash */
	var Dash = [json.enableDash == undefined ? true : json.enableDash,json.enableUltraDash == undefined ? false : json.enableUltraDash];
	
	/* Input */
	const Input = [];
	const InputMap = [];
	for (i = 0; i < localStorage.getItem("controlBindings").split(",").length; i++)
		InputMap.push(parseInt(localStorage.getItem("controlBindings").split(",")[i]));
	for (i = 0; i < InputMap.length; i++)
		Input.push(false);
	
	/* Player Sprite */
	var walkFrame = 0;
	var walkAnim = false;
	var playerSprite = json.playerSprite == undefined ? "Assets/Images/Players/SG" : json.playerSprite;

	if (startX != undefined && startY != undefined)
		playerCords = [startX, startY];
	else if (json.startPos != undefined)
		playerCords = json.startPos;

	if (URLParams.has("load") && !SaveLoaded) {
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

	if (GameLoop_GameInterval) {
		clearInterval(GameLoop_GameInterval);
		clearInterval(GameLoop_WalkInterval);
	}
	
	GameLoop_GameInterval = setInterval(GameLoop_Game, 1000 / gameFPS);
	GameLoop_WalkInterval = setInterval(GameLoop_Walk, 3000 / gameFPS);
  
	$(".gameLayer").append("<div class=\"dashBar\"></div>");
	$(".gameLayer").append("<div class=\"speedBar\"></div>");
	$(".gameLayer").append("<img class=\"player\" src=\"" + playerSprite + "0.png\" style=\"transform: scaleX(" + (facingLeft ? "-" : "" ) + "1);\"></img>");

	$(document).on("keydown", GameLoop_KeyDown);
	$(document).on("keyup", GameLoop_KeyUp);

	function GameLoop_KeyDown(event) {
		if (InputMap.indexOf(event.keyCode) != -1 && !menuOpen[0])
			Input[InputMap.indexOf(event.keyCode)] = true;
	}
 
	function GameLoop_KeyUp(event) {
		if (InputMap.indexOf(event.keyCode) != -1)
			Input[InputMap.indexOf(event.keyCode)] = false;
	}

	function GameLoop_Walk() {
		if (!MenuOpen[0]) {
			$(".GameLoop_Player").attr("src", PlayerSprite + (WalkFrame) % 2 + ".png");
			if ((Input[0] && Input[2]) || (Input[1] && Input[3]))
				$(".player").attr("src", PlayerSprite + "2.png");
			else if (WalkAnim)
				WalkFrame++;
			else
				WalkFrame = 0;
	}}
	
	function GameLoop_MapExit(Type,Overlay,OverlayInfo) {
		switch (Type) {
			case "map":
				if (overlay)
					var JSONLoad = overlayInfo[5];
				else
					var JSONLoad = json.exitMap;
				$.getJSON("Assets/Maps/" + jsonLoad + ".json", function(json) {
					LoadedMap = JSONLoad;
					if (Overlay && (OverlayInfo[6] != undefined && OverlayInfo[7] != undefined)) {
						var Cords = [];
						for (var i = 0; i < 2; i++) {
							if (OverlayInfo[i + 6].indexOf("+") != -1)
								Cords.push(PlayerCords[i] + parseInt(OverlayInfo[i + 6]));
							else
								Cords.push(parseInt(OverlayInfo[i + 6]));
						}
						Map_load(json, cords[0], cords[1]);
					} else
						Map_load(json);
				});
				break;
			case "intermission":
				Module_add("intermissionPlayer.js");
				if (overlay)
					var jsonLoad = overlayInfo[5];
				else
					var jsonLoad = json.exitIntermission;
				$.getJSON("Assets/Intermissions/" + jsonLoad + ".json", function(jsonIntermission) {
					playIntermission(jsonIntermission);
				});
				break;
			case "menu":
				Module_add("menuLoader.js");
				if (overlay) {
					var jsonLoad = overlayInfo[5];
					$.getJSON("Assets/Menus/" + jsonLoad + ".json", function(jsonMenu) {
						menuOpen[0] = true;
						Menu_load(jsonMenu,true,jsonLoad);
				});}
				break;
	}}

	$(".player").css("left", playerCords[0]);
	$(".player").css("top", playerCords[1]);

	function GameLoop_Game() {
		if (!menuOpen[0] && menuOpen[1]) {
			Music_play(json);
			menuOpen[1] = false;
			$("title").text(json.name + " - " + Global_Name);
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
				Module_add("menuLoader.js");
				var jsonLoad = "Pause/PauseMenu";
				$.getJSON("Assets/Menus/" + jsonLoad + ".json", function(json) {
					menuOpen[0] = true;
					Menu_load(json,true,jsonLoad);
			});}
			
			if (Input.slice(0, 4).indexOf(true) != -1) {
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