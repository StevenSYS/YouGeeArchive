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
	Name		Music Player
	Description	Plays music using a JSON file.
	Author(s)	Steven M.
	Version		0.1
	License		LGPLv3 
*/ 
     
function playMusic(json) {
	if (json.music == undefined) {
		if ($(".music").length) { 
			$(".music").remove();
	}} else {
		if ($(".music source").attr("src") != json.music.file) {
			if ($(".music").length) {
				$(".music").remove();
			} 
			$("body").append("<audio autoplay " + (json.music.loop ? "loop" : "") + " class=\"music\"><source src=\"" + json.music.file + "\" type=\"" + json.music.fileType + "\"></source></video>"); 
		} 
		$(".music").prop("volume", json.music.volume);
}}