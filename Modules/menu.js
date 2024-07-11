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
	Name		Menu Loader (Experimental)
	Description	Loads menus from a JSON file.
	Author(s)	Steven M.
	Version		0.1
	License		LGPLv3
*/    
    
function loadMenu(json) {
	$(".frame").append("<div class=\"linesets\"></div>");
	$("title").replaceWith("<title>" + json.title + " - Unnamed Game</title>");
	playMusic(json);
	for (var i = 1; eval("json.lineset" + i + " != undefined"); i++) {
		eval("var lineset = json.lineset" + i);
		
		for (var k = 1; eval("lineset.html" + k + " != undefined"); k++)
			$(".linesets").append(eval("lineset.html" + k));

		if (lineset.image != undefined) {
			if (lineset.cLink != undefined)
				$(".linesets").append("<a href=\"" + lineset.cLink + "\"><img src=\"Assets/" + lineset.image + "\"></img></a>");
			else
				$(".linesets").append("<img src=\"Assets/" + lineset.image + "\"></img><br>");
		}

		for (var j = 1; eval("lineset.line" + j + " != undefined"); j++) {
			if (eval("lineset.cLink" + j) != undefined) {
				if (eval("lineset.header" + j) != undefined)
					$(".linesets").append("<h" + eval("lineset.header" + j) + "><a href=\"" + eval("lineset.cLink" + j) + "\">" + eval("lineset.line" + j) + "</a></h" + eval("lineset.header" + j) + "><p></p>");
				else
					$(".linesets").append("<a href=\"" + eval("lineset.cLink" + j) + "\">" + eval("lineset.line" + j) + "</a><p></p>");
			} else if (eval("lineset.header" + j) != undefined)
				$(".linesets").append("<h" + eval("lineset.header" + j) + ">" + eval("lineset.line" + j) + "</h" + eval("lineset.header" + j) + ">");
			else
				$(".linesets").append("<p>" + eval("lineset.line" + j) + "</p>");
		}

		for (var l = 1; eval("lineset.button" + l + " != undefined"); l++) {
			if (eval("lineset.bLink" + l) == undefined)
				$(".linesets").append("<div onclick=\"" + eval("lineset.cBLink" + l) + "\" class=\"button\">" + eval("lineset.button" + l) + "</div><br>");
			else {
				if (eval("lineset.bLink" + l).toLowerCase() == "disabled")
					$(".linesets").append("<div class=\"button disabled\">" + eval("lineset.button" + l) + "</div><br>");
				else
					$(".linesets").append("<div onclick=\"location.href='" + eval("lineset.bLink" + l) + "'\" class=\"button\">" + eval("lineset.button" + l) + "</div><br>");
		}
		for (var m = 1; eval("lineset.disabledButton" + m + " != undefined"); m++)
			$(".linesets").append("<div class=\"button disabled\">" + eval("lineset.disabledButton" + m) + "</div><br>");
	}}

	if (json.css != undefined) {
		$(".frame").css("color", json.css.color);
		$("a").css("color", json.css.linkColor);
		$(".frame").css("font-family", json.css.fontFamily);
		$(".frame").css("font-size", json.css.fontSize);
		$(".frame").css("text-align", json.css.textAlign);
		$(".frame").css("line-height", json.css.lineHeight);
		$(".frame").css("background-color", json.css.backgroundColor);
		$(".frame").css("background-image", "url(\"Assets/" + json.css.backgroundImage + "\")");
		$(".frame").css("overflow", json.css.overflow);
		$(".frame").css("overflow-x", json.css.overflowX);
		$(".frame").css("overflow-y", json.css.overflowY);
		$(".frame").css("scrollbar-color", json.css.scrollBarColor);
}}