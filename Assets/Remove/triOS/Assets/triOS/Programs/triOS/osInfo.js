function osInfo() {
	if (fullDriveNumber.osInstalled) {
		drawText("Install Directory: " + fullDriveNumber.osInfo.directory,cursor[0],cursor[1],"14","0<");
		drawText("Name: " + fullDriveNumber.osInfo.name,cursor[0],cursor[1] + 1,"7","0<");
		drawText("Version: " + fullDriveNumber.osInfo.version,cursor[0],cursor[1] + 2,"6","0<");
		cursor[1] += 3;
	} else {
		drawText("This drive doesn't have an installed OS.",cursor[0],cursor[1],"11","0<");
		cursor[1]++;
}}