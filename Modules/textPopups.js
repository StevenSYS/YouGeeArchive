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
	Name		Text Popups
	Description	Does text popups.
	Author(s)	Steven M.
	Version		0.1
	License		LGPLv3
*/

function textPopup(text, color, time) {
	$(".frame").append("<div class=\"textPopup\" style=\"color: " + color + ";\">" + text + "</div>");
	setTimeout(function() {
		$(".textPopup").remove();
	},time * 1000);
}
