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
	Name		Text Popups
	Description	Does text popup stuff.
	Author(s)	Steven M.
	Version		0.1
	License		LGPLv3
*/

var TextPopup_Number = 0;

function TextPopup_Make(Text, Color, Time) {
	if ($(".textPopup").length) {
		var Current = TextPopup_Number
		$(".TextPopup_TP" + TextPopup_Current).css("Color", Color);
		$(".TextPopup_TP" + TextPopup_Current).text(Text);
	} else {
		TextPopup_Number++;
		Element_Add($(".Global_MenuLayer"), "div", Text, "TextPopup_Text TextPopup_TP" + TextPopup_Number, "color: " + Color + ";");
		if (Time > 0) {
			var Current = TextPopup_Number;
			setTimeout(function() {
				$(".TextPopup_TP" + Current).remove();
},Time * 1000);}}}