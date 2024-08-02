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
	Name		Which Asset Pack?
	Description	Checks if a file exists in the current asset pack and switches to the fallback if the file doesn't exist in the current asset pack.
	Author(s)	Steven M.
	Version		0.1
	License		LGPLv3
*/    

function whichAP(file, playerSprite) {
	if (playerSprite)
		var extra = "0.png";
	else
		var extra = "";
	var exist = $.ajax({
		url: assetPack + file + extra,
		async: false
	})
	if (exist.responseText)
		useAP = assetPack;
	else
		useAP = fallbackAP;
	return useAP + file;
}
