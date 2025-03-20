function changeDirectory(directory, directoryRaw, jsonFS) {
	if (directory != undefined && directory.length > 0) {
		const currentDirectoryOld = currentDirectory;
		const fullDirectoryNameOld = fullDirectoryName;
		currentDirectory = currentDirectory + ">" + directory;
		fullDirectoryName = eval("jsonFS.drive" + currentDrive + ".files" + currentDirectory.replace(/>/g, "."));
		if (fullDirectoryName == undefined) {
			currentDirectory = currentDirectoryOld;
			fullDirectoryName = fullDirectoryNameOld;
			drawText(directory + " doesn't exist.",cursor[0],cursor[1],"0","12");
			cursor[1]++;
		} else if (fullDirectoryName.type != "Directory") {
			currentDirectory = currentDirectoryOld;
			fullDirectoryName = fullDirectoryNameOld;
			drawText(directory + " isn't an directory.",cursor[0],cursor[1],"0","12");
			cursor[1]++;
	}} else if (directoryRaw == "<") {
		currentDirectory = currentDirectory.replace(">" + currentDirectory.split(">")[currentDirectory.split(">").length - 1],"");
		fullDirectoryName = eval("jsonFS.drive" + currentDrive + ".files" + currentDirectory.replace(/>/g, "."));
	} else if (directory == undefined || directory.length <= 0) {
		drawText("Please enter an directory name.",cursor[0],cursor[1],"0","12");
		cursor[1]++;
}}