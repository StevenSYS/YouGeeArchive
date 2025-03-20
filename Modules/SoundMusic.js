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
	Name		Sound and Music
	Description	Does the sound and music stuff.
	Author(s)	Steven M.
	Version		0.1
	License		LGPLv3
*/

/* Music */
function Music_Play(JSON) {
	console.log(JSON.music);
	if (JSON.music == undefined) {
		if ($(".SoundMusic_Music").length) 
			$(".SoundMusic_Music").remove();
	} else {
		if (JSON.music.continue == undefined || JSON.music.continue != true) {
			if ($(".SoundMusic_Music source").attr("src") != JSON.music.file) {
				if ($(".SoundMusic_music").length)
					$(".SoundMusic_Music").remove();
				$("body").append("<audio autoplay " + (JSON.music.loop ? "loop" : "") + " class=\"SoundMusic_Music\"><source src=\"" + JSON.music.file + "\"></source></video>");
		}}
		if (JSON.music.volume != undefined)
			$(".music").prop("volume", JSON.music.volume / 100);
}}

/* Sound */
function Sound_Play(File, Volume) {
	const Sound = new Audio("Assets/Sounds/" + File);
	Sound.volume = Volume / 100;
	Sound.play();
}