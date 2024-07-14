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
	Name		Save and Load
	Description	Saving and loading.
	Author(s)	Steven M.
	Version		0.1
	License		LGPLv3
*/

saveList = [ "x",
	     "y",
	     "loadedMap",
	     "dashTimeOut",
	     "speed",
	     "ultra"];

function saveGame(map, saveNumber) {
	save = eval("\"save" + saveNumber + "\"");
	saveVariables = [];
	for (i = 0; i < saveList.length; i++)
		saveVariables.push(eval(saveList[i]));
	localStorage.setItem(save, saveVariables);
}

function loadGame(loadNumber) {
	load = eval("\"save" + loadNumber + "\"");
	if (localStorage.getItem(load) != null)
		window.location.href = "?startMap=" + localStorage.getItem(load).split(",")[2] + "&load=" + loadNumber;
	else 
		textPopup("Save Game " + loadNumber + " doesn't exist.", "#f00", 1);
}
