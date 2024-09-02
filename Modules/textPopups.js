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
	Name		Text Popups
	Description	Does text popups.
	Author(s)	Steven M.
	Version		0.1
	License		LGPLv3
*/

var popupNumber = 0;

function textPopup(text, color, time) {
	if ($(".textPopup").length) {
		var currentPopup = popupNumber
		$(".tP" + currentPopup).css("color", color);
		$(".tP" + currentPopup).text(text);
	} else {
		popupNumber++;
		$(".menuLayer").append("<div class=\"textPopup tP" + popupNumber + "\" style=\"color: " + color + ";\">" + text + "</div>");
		if (time > 0) {
			var currentPopup = popupNumber;
			setTimeout(function() {
				$(".tP" + currentPopup).remove();
},time * 1000);}}}