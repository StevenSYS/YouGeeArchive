function changeDrive(drive, jsonFS) {
	if (drive != undefined && drive.length > 0) {
		currentDirectory = "";
		if (drive.indexOf("<") <= -1 && drive.indexOf(">") <= -1) {
			if (eval("jsonFS.drive" + drive) == undefined) {
				drawText("Drive " + drive.toUpperCase() + " doesn't exist.",cursor[0],cursor[1],"0","12");
				cursor[1]++;
			} else {
				currentDrive = drive;
				fullDirectoryName = eval("jsonFS.drive" + currentDrive + ".files" + currentDirectory.replace(">", "."));
				fullDriveNumber = eval("jsonFS.drive" + currentDrive);
	}}} else if (drive == undefined || drive.length <= 0) {
		drawText("Please enter an drive number.",cursor[0],cursor[1],"0","12");
		cursor[1]++;
}}