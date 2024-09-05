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
	Name		Menu Loader
	Description	Loads menus from a JSON file.
	Author(s)	Steven M.
	Version		0.1
	License		LGPLv3
*/    

var openedMenus = [];

function loadMenu(json, overlayGame, fileName) {
	var menuList = [];
	if (!overlayGame)
		$("title").text(json.title + " - YouGee");
	playMusic(json);
	if ($(".menuContainer").length) {
		$(".menuContainer").empty();
		$(".menuLayer").removeAttr("style");
	} else
		$(".menuLayer").append("<div class=\"menuContainer\"></div>");
	openedMenus.push(fileName);
	$.each(json, function(key, value) {
		menuList.push(key + ":" + value);
		if (key.indexOf("javascript") != -1)
			eval(value);
	});
	for (var i = 0; i < menuList.length; i++) {
		if (menuList[i].split(":")[0].indexOf("lineset") != -1) {
			var currentLineset = menuList[i].split(":")[0];
			var fullLineset = eval("json." + currentLineset);
			if (fullLineset.image != undefined) {
				if (fullLineset.cLink == undefined)
					$(".menuContainer").append("<img src=\"" + fullLineset.image + "\">");
				else
					$(".menuContainer").append("<a href=\"" + fullLineset.cLink + "\"><img src=\"" + fullLineset.image + "\"></a>");
			}
			$.each(fullLineset, function(key, value) {
				if (key.indexOf("line") != -1) {
					var textLink = eval("fullLineset.cLink" + key.replace("line", ""));
					if (textLink == undefined) {
						var textHeader = eval("fullLineset.header" + key.replace("line", ""));
						if (textHeader == undefined)
							$(".menuContainer").append("<p>" + value + "</p>");
						else
							$(".menuContainer").append("<h" + textHeader + ">" + value + "</h" + textHeader + ">");
					} else
						$(".menuContainer").append("<a href=\"" + textLink + "\">" + value + "</a><p></p>");
				}
				if (key.indexOf("html") != -1)
					$(".menuContainer").append(value);
				if (key.indexOf("button") != -1) {
					var buttonLink = eval("fullLineset.bLink" + key.replace("button", ""));
					var clickCommand = "";
					var disabledButton = false;
					if (buttonLink == undefined) {
						var buttonLink = eval("fullLineset.menuBLink" + key.replace("button", ""));
						if (buttonLink != undefined) {
							switch (buttonLink.toLowerCase()) {
								case "back":
									clickCommand = "$.getJSON('" + openedMenus[openedMenus.length - 2] + "', function(jsonMenu) { openedMenus.pop(); openedMenus.pop(); loadMenu(jsonMenu, true, '" + openedMenus[openedMenus.length - 2] + "'); });";
									break;
								default:
									clickCommand = "$.getJSON('Assets/Menus/" + buttonLink + ".json', function(jsonMenu) { loadMenu(jsonMenu, true, 'Assets/Menus/" + buttonLink + ".json'); });";
							}
						} else {
							var buttonLink = eval("fullLineset.cBLink" + key.replace("button", ""));
							if (buttonLink != undefined)
								clickCommand = buttonLink;
					}} else {
						switch (buttonLink.toLowerCase()) {
							case "disabled":
								disabledButton = true;
								break;
							case "backgame":
								if (overlayGame)
									clickCommand = "$('.menuContainer').empty(); $('.menuLayer').removeAttr('style'); menuOpen = false;";
								break;
							default:
								clickCommand = "location.href = '" + buttonLink + "'";
					}}
					$(".menuContainer").append("<div class=\"button" + (disabledButton ? " disabled" : "") + "\" onClick=\"" + clickCommand + "\">" + value + "</div><br>");
	}});}}
	$.each(json.css, function(key, value) {
		switch (key) {
			case "color":
				$(".menuLayer").css("color", value);
				break;
			case "linkColor":
				$(".menuLayer a").css("color", value);
				break;
			case "fontFamily": 
				$(".menuLayer").css("font-family", value);
				break;
			case "fontSize":
				$(".menuLayer").css("font-size", value);
				break;
			case "textAlign":
				$(".menuLayer").css("textAlign", value);
				break;
			case "lineHeight": 
				$(".menuLayer").css("line-height", value);
				break;
			case "backgroundColor":
				$(".menuLayer").css("background-color", value);
				break;
			case "backgroundImage":
				$(".menuLayer").css("background-image", "url(" + value + ")");
				break;
			case "overflow":
				$(".menuLayer").css("overflow", value);
				break;
			case "scrollBarColor":
				$(".menuLayer").css("scrollbar-color", value);
				break;
}});} 