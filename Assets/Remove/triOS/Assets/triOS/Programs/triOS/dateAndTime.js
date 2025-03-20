function dateAndTime(jsonFS) {
	const date = new Date();
	drawText("Date: " + jsonFS.date,cursor[0],cursor[1],"10","0<");
	drawText("Time: " + jsonFS.time.split(":")[0] + ":" + ("0"+date.getMinutes()).slice(-2) + ":" + ("0"+date.getSeconds()).slice(-2) + " " + jsonFS.time.split(" ")[1],cursor[0],cursor[1] + 1,"9","0<");
	drawText("Date Format: MM/DD/YYYY",cursor[0],cursor[1] + 2,"8","0<");
	drawText("Time Format: HH:MM:SS TT",cursor[0],cursor[1] + 3,"15","0<");
	cursor[1] += 4;
}