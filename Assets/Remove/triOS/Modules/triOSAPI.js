/*	Module Info
	Name		triOS API
	Description	The API for triOS.
	Author(s)	Steven M.
	Version		0.1
	License		LGPLv3
*/

/* Integers */
tOSFPS = 60;
cursor = [0,0];

/* Booleans */
keyboardInput = true;

/* Arrays */
colorPal = ["#000", "#00a", "#0a0", "#0aa", "#a00", "#a0a", "#a50", "#aaa", "#555", "#55f", "#5f5", "#5ff", "#f55", "#f5f", "#ff5", "#fff"];

function triOSAPI_drawText(text, x, y, inputColor, inputBackColor, extraClasses, wrap) {
	var color = colorPal[inputColor];
	var backColor = colorPal[inputBackColor.toString().replace("<", "")];
	var offset = 0;
	if (cursor[1] > 14)
		cursor[1] = 14;
	for (var i = 0; i < text.length; i++) {
		if (wrap && (text[i] == "\n" || offset >= 40)) {
			x = 0;
			offset = 0;
			y++;
			cursor[1]++;
		}
		if ($(".tOSBackground").length && inputBackColor.toString().indexOf("<") > -1)
			backColor = $(".tOSBackground").css("background-color");
		if ($(".text." + (parseInt(x) + offset) + "x" + parseInt(y)).length) {
			if (inputBackColor.toString().indexOf("<") > -1)
				backColor = $(".text." + (parseInt(x) + offset) + "x" + parseInt(y)).css("background-color");
			$(".text." + (parseInt(x) + offset) + "x" + parseInt(y)).remove();
		}
		$(".gameLayer").append("<div class=\"text" + extraClasses + " " + (parseInt(x) + offset) + "x" + parseInt(y) + "\" style=\"color: " + color + "; background-color: " + backColor + "; left: " + (parseInt(x) + offset) * 8 + "px; top: " + parseInt(y) * 16 + "px;\"><p class=\"text" + extraClasses + "\">" + text[i] + "</p></div>");
		offset++;
}}

function triOSAPI_clearScreen(showDrive,inputColor) {
	if (inputColor == undefined)
		color = "#000";
	else if (inputColor.indexOf("<") > -1)
		color = $(".tOSBackground").css("background-color");
	else
		color = colorPal[inputColor.replace("<", "")];
	$(".tOSBackground").remove();
	$(".gameLayer").append("<div class=\"tOSBackground\" style=\" background-color: " + color + "\"></div>");
	$(".text").remove();
	if (keyboardInput) {
		if (showDrive)
			drawDrive();
		drawCursor();
}}

function triOSAPI_removeChar(x,y) {
	$(".text." + x + "x" + y).remove();
}

function triOSAPI_getChar(x,y) {
	return $("div.text." + x + "x" + y + ">p.text").text();
}

function triOSAPI_shiftScreen(h, v) {
	console.log(h,v);
}

function triOSAPI_drawDrive() {
	drawText(currentDrive + "" + currentDirectory + ">",cursor[0],cursor[1],"7","0<",true);
	cursor[0] += 2 + currentDirectory.length;
}

function triOSAPI_drawCursor() {
	drawText("-",cursor[0],cursor[1],"12","0<",false,true);
}

function triOSAPI_startInput() {

	function blink() {
		$("p.blink").css("opacity", $("p.blink").css("opacity") == 0 ? 1 : 0);
	}

	textBlink = setInterval(blink, 20000 / tOSFPS);

	if (fullInstallDrive.osInstalled == false || fullInstallDrive.osInstalled == undefined)
		drawText("-",cursor[0],cursor[1],"7","0<",false,true);
	else if (fullInstallDrive.files.KERNEL == undefined) {
		drawText("The " + fullInstallDrive.osInfo.name + " Kernel is missing.",0,0,"7","0<");
		drawText("Please reinstall " + fullInstallDrive.osInfo.name + ",",0,1,"7","0<");
		drawText("and/or contact your system manufacturer.",0,2,"7","0<");
	} else {
		if (keyboardInput) {
			drawDrive();
			drawCursor();
		}
	
		$(document).keydown(function(event) {
			if (keyboardInput) {
				if (event.key == "Backspace" && cursor[0] > 0) {
					if (!$(".noRemove.text." + parseInt(cursor[0] - 1) + "x" + parseInt(cursor[1])).length) {
						textInputArray.pop();
						removeChar(cursor[0],cursor[1]);
						cursor[0]--;
						removeChar(cursor[0],cursor[1]);
						if (keyboardInput)
							drawCursor();
				}}
				if (event.key == "Enter") {
					drawText("]",cursor[0],cursor[1],"10","0<");
					cursor[0] = 0;
					cursor[1]++;
					var textInputRaw = textInputArray.join("");
					textInput = textInputArray.join("").replace(/[^a-z A-Z 0-9]/g, "").replace(/^[0-9]/g, ""); // Improve this code.
					var commandError = true;
					if (textInput.replace(/\s/g, "").length == 0)
						commandError = false;
					else if (textInput.toLowerCase().split(" ")[0] != "type") {
						fullProgramName = eval("fullDirectoryName." + textInput.toUpperCase().split(" ")[0]);
						if (fullProgramName == undefined && fullInstallDirectory != undefined)
							fullProgramName = eval("fullInstallDirectory." + textInput.toUpperCase().split(" ")[0]);
						if (fullProgramName == undefined)
							commandError = true;
						else {
							commandError = false;
							$.each(fullDirectoryName, function (key, value) {
								if (fullProgramName.type == "Program") {
									if (fullProgramName.file != undefined && includedFiles.indexOf(fullProgramName.file) == -1) {
										$("body").append("<script src=\"Assets/triOS/Programs/" + fullProgramName.file + "\"></script>");
										includedFiles.push(fullProgramName.file);
							}}})
							if (fullProgramName.type == "Program") {
								const run = fullProgramName.run;
								eval(run);
							} else {
								drawText(textInput.toUpperCase() + " isn't an executable.",cursor[0],cursor[1],"0","12");
								cursor[1]++;
					}}}
					if (commandError) {
						drawText("Command or file was not found.",cursor[0],cursor[1],"0","12");
						cursor[1]++;
					}
					if (keyboardInput) {
						drawDrive();
						drawCursor();
					}
					textInputArray = [];
				}
				if (event.key.length <= 1 && cursor[0] < 40) {
					textInputArray.push(event.key);
					drawText(event.key,cursor[0],cursor[1],"15","0<");
					cursor[0]++;
					drawCursor();
}}})}}