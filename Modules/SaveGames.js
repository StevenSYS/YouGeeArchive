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
	Name		Save Games
	Description	Save game stuff.
	Author(s)	Steven M.
	Version		0.1
	License		LGPLv3
*/

SaveGames_List = [	"playerCords",
		"loadedMap",
		"coolDown",
 		"speed",
		"facingLeft"];
SaveGames_Type = [];

function SaveGames_Save(SaveNumber, Option) {
	var FullName = eval("\"save" + SaveNumber + "\"");
	switch (Option) {
		case 1:
			var Variables = [];
			for (i = 0; i < SaveGames_List.length; i++) {
				Variables.push(eval(SaveGames_List[i]));
				SaveGames_Type.push(jQuery.type(eval(SaveGames_List[i])));
			}
			localStorage.setItem(FullName, Variables.join(":") + ";" + SaveGames_Type.join(":"));
			textPopup("Save Game " + SaveNumber + " has been saved.", "#0f0", 1);
			break;
		case 2:
			if (localStorage.getItem(FullName) != null)
				window.location.href = "?startMap=" + localStorage.getItem(FullName).split(":")[1] + "&load=" + SaveNumber;
			else
				TextPopup_Make("Save Game " + SaveNumber + " doesn't exist.", "#f00", 1);
			break;
		case 3:
			if (localStorage.getItem(FullName) != null) {
				TextPopup_Make("Save Game " + SaveNumber + " has been deleted.", "#0f0", 1);
				localStorage.removeItem(FullName);
			} else
				TextPopup_Make("Save Game " + SaveNumber + " doesn't exist.", "#f00", 1);
			break;
}}