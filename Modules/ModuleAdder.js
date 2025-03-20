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
	Name		Module Adder
	Description	Allows you to add modules easily.
	Author(s)	Steven M.
	Version		0.1
	License		LGPLv3
*/


var ModuleAdder_AddedModules = [];

function Module_Add(ModuleName, Directory) {
	if (Directory == undefined)
		Directory = "Modules/";
	if (ModuleAdder_AddedModules.indexOf(Directory + ModuleName) == -1) {
		$("body").append("<script src=\"" + Directory + ModuleName + "\"></script>");
		ModuleAdder_AddedModules.push(Directory + ModuleName);
}}