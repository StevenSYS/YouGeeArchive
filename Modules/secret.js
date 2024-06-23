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
	Name		LineImage
	Description	Draws lines to a canvas using a JSON file and can generate "art".
	Author(s)	Steven M.
	Version		1.1
	License		LGPLv3
*/

function loadSecret(json) {
	if (json.random == true) {
		document.getElementsByClassName("frame")[0].innerHTML += "<canvas id=\"myCanvas\" width=\"320\" height=\"240\" style=\"background-color: " + "#" + Math.round(Math.random() * 15).toString(16) + Math.round(Math.random() * 15).toString(16) + Math.round(Math.random() * 15).toString(16) + Math.round(Math.random() * 15).toString(16) + Math.round(Math.random() * 15).toString(16) + Math.round(Math.random() * 15).toString(16) + ";\"></canvas>";
		const canvas = document.getElementById("myCanvas");
		const ctx = canvas.getContext("2d");
		for (i = 0; i <= Math.round(Math.random() * 90 + 10); i++) {
			ctx.strokeStyle = "#" + Math.round(Math.random() * 15).toString(16) + Math.round(Math.random() * 15).toString(16) + Math.round(Math.random() * 15).toString(16) + Math.round(Math.random() * 15).toString(16) + Math.round(Math.random() * 15).toString(16) + Math.round(Math.random() * 15).toString(16);
			randomType = Math.round(Math.random() * 2)
			if (randomType == 2) {
				ctx.strokeRect(Math.round(Math.random() * 320), Math.round(Math.random() * 240), Math.round(Math.random() * 320), Math.round(Math.random() * 240));
			} else {
				ctx.lineWidth = 2;
				ctx.beginPath();
				ctx.moveTo(Math.round(Math.random() * 320), Math.round(Math.random() * 240));
				ctx.lineTo(Math.round(Math.random() * 320), Math.round(Math.random() * 240));
				ctx.stroke();
	}}} else {
		document.getElementsByClassName("frame")[0].innerHTML += "<canvas id=\"myCanvas\" width=\"320\" height=\"240\" style=\"background-color: " + json.background + ";\"></canvas>";
		const canvas = document.getElementById("myCanvas");
		const ctx = canvas.getContext("2d");
		for (i = 1; eval("json.rect" + i + "!= undefined"); i++) {
			ctx.strokeRect(eval("json.rect" + i).x, eval("json.rect" + i).y, eval("json.rect" + i).width, eval("json.rect" + i).height);
		}
		for (j = 1; eval("json.fillRect" + j + "!= undefined"); j++) {
			ctx.fillStyle = eval("json.fillRect" + j).color;
			ctx.fillRect(eval("json.fillRect" + j).x, eval("json.fillRect" + j).y, eval("json.fillRect" + j).width, eval("json.fillRect" + j).height);
		}
		for (k = 1; eval("json.line" + k + "!= undefined"); k++) {
			ctx.lineWidth = 2;
			ctx.beginPath();
			ctx.strokeStyle = eval("json.line" + k).color;
			ctx.moveTo(eval("json.line" + k).moveX, eval("json.line" + k).moveY);
			ctx.lineTo(eval("json.line" + k).lineX, eval("json.line" + k).lineY);
			ctx.stroke();
}}}