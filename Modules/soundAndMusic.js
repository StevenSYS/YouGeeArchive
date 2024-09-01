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
	Name		Sound and Music
	Description	Does the sound and music stuff.
	Author(s)	Steven M.
	Version		0.1
	License		LGPLv3
*/

/* Music */
function playMusic(json) {
	if (json.music == undefined) {
		if ($(".music").length) 
			$(".music").remove();
	} else {
		if (json.music.continue == undefined || json.music.continue != true) {
			if ($(".music source").attr("src") != json.music.file) {
				if ($(".music").length)
					$(".music").remove(); 
				$("body").append("<audio autoplay " + (json.music.loop ? "loop" : "") + " class=\"music\"><source src=\"" + json.music.file + "\"></source></video>"); 
		}}
		if (json.music.volume != undefined) 
			$(".music").prop("volume", json.music.volume / 100);
}}

/* Sound */
function playSound(soundFile, volume) {
	const sound = new Audio("Assets/Sounds/" + soundFile);
	sound.volume = volume;
	sound.play();
}