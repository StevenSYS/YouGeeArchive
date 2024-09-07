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

saveList = [	"playerCords",
		"loadedMap",
		"coolDown",
 		"speed",
		"facingLeft"];
saveType = [];

function saveGame(saveNumber, option) {
	var save = eval("\"save" + saveNumber + "\"");
	switch (option) {
		case 1:
			var saveVariables = [];
			for (i = 0; i < saveList.length; i++) {
				saveVariables.push(eval(saveList[i]));
				saveType.push(jQuery.type(eval(saveList[i])));
			}
			localStorage.setItem(save, saveVariables.join(":") + ";" + saveType.join(":"));
			textPopup("Save Game " + saveNumber + " has been saved.", "#0f0", 1);
			break;
		case 2:
			if (localStorage.getItem(save) != null)
				window.location.href = "?startMap=" + localStorage.getItem(save).split(":")[1] + "&load=" + saveNumber;
			else
				textPopup("Save Game " + saveNumber + " doesn't exist.", "#f00", 1);
			break;
		case 3:
			if (localStorage.getItem(save) != null) {
				textPopup("Save Game " + saveNumber + " has been deleted.", "#0f0", 1);
				localStorage.removeItem(save);
			} else
				textPopup("Save Game " + saveNumber + " doesn't exist.", "#f00", 1);
			break;
}}