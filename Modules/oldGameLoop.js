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

/* Booleans */
ultra = false;
menuOpen = false;
facingLeft = false;
gameRunning = false;

/* Integers */
dashTimeOut = 0;
x = 0;
y = 0;
speed = 2;

function startGameLoop(json,startX,startY) {
	/* Booleans */
	var downDown = false;
	var enableDash = true;
	var leftDown = false;
	var loadedSave = false;
	var playerAnim = false;
	var exitDown = false;
	var rightDown = false;
	var upDown = false;
	var wrongMap = false;
	var inputWorking = false;
	
	/* Integers */
	var fps = 30;
	var playerAnimFrame = 0;
	
	/* String */
	var playerSprite = "";

	if ($(".player").length) {
		if (URLParams.has("load"))
			loadedSave = true;
		$(".player").remove();
		$(".dashBar").remove();
		$(".speedBar").remove();
		clearInterval(gameInterval);
		clearInterval(walkInterval);
		document.removeEventListener("keyup", keyupInput);
		document.removeEventListener("keydown", keydownInput);
	}

	if (json.enableDash != undefined)
		enableDash = json.enableDash;
	else
		enableDash = true;

	if (json.enableUltraDash != undefined)
		enableUltraDash = json.enableUltraDash;
	else
		enableUltraDash = false;

	if (json.playerSprite != undefined)
		playerSprite = json.playerSprite;
	else
		playerSprite = "Assets/Images/Players/SG";

	$(".gameLayer").append("<div class=\"dashBar\"></div>");
	$(".gameLayer").append("<div class=\"speedBar\"></div>");
	$(".map").before("<img src=\"" + playerSprite + "0.png\" style=\"transform: scaleX(" + (facingLeft ? "-" : "" ) + "1);\" class=\"player\" alt=\"player\"></img>");

	if (URLParams.has("load") && !loadedSave) {
		load = eval("\"save" + URLParams.get("load") + "\"");
		if (loadedMap != localStorage.getItem(load).split(",")[2]) {
			wrongMap = true;
			textPopup("Loaded map is not the same as saved map!", "#f00", 0);
		}
		x = parseInt(localStorage.getItem(load).split(",")[0]);	
		y = parseInt(localStorage.getItem(load).split(",")[1]);
		dashTimeOut = localStorage.getItem(load).split(",")[3];
		speed = localStorage.getItem(load).split(",")[4];
		ultra = localStorage.getItem(load).split(",")[5];
		facingLeft = localStorage.getItem(load).split(",")[6];
		if (facingLeft)
			$(".player").css("transform", "scaleX(-1)");
		else
			$(".player").css("transform", "scaleX(1)");
		if (ultra)
			$(".dashBar").addClass("ultra");
	} else if (startX == undefined && startY == undefined) {
			if (json.startPos != undefined) {
				x = json.startPos[0];
				y = json.startPos[1];
		}} else {
			if (startX.indexOf("+") != -1)
				x += parseInt(startX.replace("+", ""));
			else
				x = parseInt(startX);
			if (startY.indexOf("+") != -1)
				y += parseInt(startY.replace("+", ""));
			else
				y = parseInt(startY);
	}

	$(".player").css("left", x);
	$(".player").css("top", y);

	if (!inputWorking) 
		startInput();
	gameInterval = setInterval(gameLoop, 1000 / fps);
	gameRunning = true;
	
	function startInput() {
		inputWorking = true;
		playMusic(json);
		walkInterval = setInterval(function() {
			if (rightDown && leftDown || upDown && downDown)
				$(".player").attr("src", "" + playerSprite + "2.png");
			else if (playerAnim) {
					playerAnimFrame += 1;
					$(".player").attr("src", playerSprite + playerAnimFrame % 2 + ".png");
				} else {
					playerAnimFrame == 0;
					$(".player").attr("src", playerSprite + "0.png");
		}}, 3000 / fps);

		document.addEventListener("keyup", keyupInput);
		document.addEventListener("keydown", keydownInput);
	}

	function keydownInput(event) {
		switch (event.keyCode) {
			case 13: // Enter (Pause)
				addModule("menu.js");
				if (!menuOpen) {
					$.getJSON("Assets/Menus/Pause/PauseMenu.json", function(jsonMenu) {
						loadMenu(jsonMenu,true,"Assets/Menus/Pause/PauseMenu.json");
						menuOpen = true;
				});}
				break;	
			case 16: // Shift (Dash)
				if (speed <= 2 && dashTimeOut <= 0 && enableDash && (leftDown || upDown || rightDown || downDown)) {
					ultra = false;
					$(".dashBar").removeClass("ultra");
					speed = 10;
					dashTimeOut = 50;
				}
				break;
			case 17: // Ctrl (Ultra Dash)
				if (speed <= 2 && dashTimeOut <= 0 && enableUltraDash && (leftDown || upDown || rightDown || downDown)) {
					ultra = true;
					$(".dashBar").addClass("ultra");
					speed = 14;
					dashTimeOut = 65;
				}
				break;
			case 32: // Space (Use)
				touchingOverlayExit = $(".overlay.exit").overlaps($(".player"));
				if (touchingOverlayExit.targets.length) {	
					for (i = 0; i < touchingOverlayExit.targets.length; i++) {
						overlayNumber = eval("json." + touchingOverlayExit.targets[i].className.split(" ")[0]);
						if (overlayNumber[3]) {
							switch (overlayNumber[4]) {
								case "intermission":
									addModule("intermissionPlayer.js");
									$.getJSON("Assets/Intermissions/" + overlayNumber[5] + ".json", function(jsonInter) {
										playIntermission(jsonInter);
									});
									break;
								case "menu":
									addModule("menu.js");
									if (!menuOpen) {
										$.getJSON("Assets/Menus/" + overlayNumber[5] + ".json", function(jsonMenu) {
											loadMenu(jsonMenu,true,"Assets/Menus/" + overlayNumber[5] + ".json");
											menuOpen = true;
									});}
									break;
								default:
									loadedMap = overlayNumber[5];
									$.getJSON("Assets/Maps/" + overlayNumber[5] + ".json", function(jsonMap) {
										loadMap(jsonMap,overlayNumber[6],overlayNumber[7]);
				});}}}}
				break;
			case 37: // Left
				leftDown = true;
				break;
			case 38: // Up
				upDown = true;
				break;
			case 39: // Right
				rightDown = true;
				break;
			case 40: // Down
				downDown = true;
				break;
	}}

	function keyupInput(event) {
		switch (event.keyCode) {
			case 13: // Enter (Pause)
				exitDown = false;
				break;
			case 37: // Left
				leftDown = false;
				break;
			case 38: // Up
				upDown = false;
				break;
			case 39: // Right
				rightDown = false;
				break;
			case 40: // Down
				downDown = false;
				break;
	}}
	
	function stopInput() {
		clearInterval(walkInterval);
		document.removeEventListener("keyup", keyupInput);
		document.removeEventListener("keydown", keydownInput);
		exitDown = false;
		leftDown = false;
		upDown = false;
		downDown = false;
		inputWorking = false;
	}

	function gameLoop() {
		if (menuOpen == true && inputWorking)
			stopInput();
		else if (menuOpen == false && !inputWorking)
			startInput();
		else if (menuOpen == false && inputWorking) {
			if (leftDown)
				facingLeft = true;
			else if (rightDown)
				facingLeft = false;

			if (dashTimeOut > 0) {
				$(".dashBar").css("width", dashTimeOut);
				$(".dashBar").css("display", "block");
				$(".dashBar").css("filter", "hue-rotate(" + dashTimeOut * 2 + "deg)");
				dashTimeOut--;
			} else
				$(".dashBar").css("display", "none");

			if (speed > 2) {
				$(".speedBar").css("width", speed * 2);
				$(".speedBar").css("display", "block");
				speed--;
			} else {
				if (speed != 2)
					speed = 2;
				$(".speedBar").css("display", "none");
			}

			if (leftDown || upDown || rightDown || downDown) {
				if (facingLeft)
					$(".player").css("transform", "scaleX(-1)");
				else
					$(".player").css("transform", "scaleX(1)");

				x += (rightDown - leftDown) * speed;
				y += (downDown - upDown) * speed;
				$(".player").css("left", x);
				$(".player").css("top", y);
				touchingWall = $(".wall").overlaps($(".player"));
				touchingEdge = $(".edge").overlaps($(".player"));
  
				if (touchingWall.targets.length || touchingEdge.targets.length) {
					x -= (rightDown - leftDown) * speed;
					y -= (downDown - upDown) * speed;
					speed = 2;
					$(".speedBar").css("display", "none");
					playerAnim = false;
				} else  
					playerAnim = true;
  
				touchingExit = $(".exit").overlaps($(".player"));
				touchingOverlayExit = $(".overlay.exit").overlaps($(".player"));
				if (touchingOverlayExit.targets.length) {
					for (i = 0; i < touchingOverlayExit.targets.length; i++) {
						overlayNumber = eval("json." + touchingOverlayExit.targets[i].className.split(" ")[0]);
						if (!overlayNumber[3]) {
							switch (overlayNumber[4]) {
								case "intermission":
									addModule("intermissionPlayer.js");
									$.getJSON("Assets/Intermissions/" + overlayNumber[5] + ".json", function(jsonInter) {
										playIntermission(jsonInter);
									});
									break;
								case "menu":
									addModule("menu.js");
									if (!menuOpen) {
										$.getJSON("Assets/Menus/" + overlayNumber[5] + ".json", function(jsonMenu) {
											loadMenu(jsonMenu,true, "Assets/Menus/" + overlayNumber[5] + ".json");
											menuOpen = true;
									});}
									break;
								default:
									loadedMap = overlayNumber[5];
									$.getJSON("Assets/Maps/" + overlayNumber[5] + ".json", function(jsonMap) {
										loadMap(jsonMap,overlayNumber[6],overlayNumber[7]);
					});}}}} else if (touchingExit.targets.length) {
						if (json.exitMenu != undefined) {
							location.href = "?menu=" + json.exitMenu;
						} else if (json.exitIntermission != undefined) {
								$.getJSON("Assets/Intermissions/" + json.exitIntermission + ".json", function(jsonInter) {
									playIntermission(jsonInter);
							});} else if (json.exitMap != undefined) {
								loadedMap = json.exitMap;
								$.getJSON("Assets/Maps/" + json.exitMap + ".json", function(jsonMap) {
									loadMap(jsonMap);
				});}}

				$(".player").css("left", x);
				$(".player").css("top", y);
			} else
				playerAnim = false;
}}}