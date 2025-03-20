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
	Name		Element Stuff
	Description	Generates an string to make HTML elements easily through jQuery or append an element to another element.
	Author(s)	Steven M.
	Version		0.1
	License		LGPLv3
*/

function Element_GenString(Type, Content, Classes, Style) {
	return "<" + Type + " class=\"" + Classes + "\" style=\"" + Style + "\">" + Content + "</" + Type + ">";
}

function Element_Add(Element, Type, Content, Classes, Style) {
	Element.append("<" + Type + " class=\"" + Classes + "\" style=\"" + Style + "\">" + Content + "</" + Type + ">");
}