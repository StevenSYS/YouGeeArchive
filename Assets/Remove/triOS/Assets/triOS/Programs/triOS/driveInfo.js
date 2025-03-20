function driveInfo() {
	if (fullDriveNumber.label == undefined)
		drawText("This drive has no label.",cursor[0],cursor[1],"5","0<");
	else
		drawText("Label: " + fullDriveNumber.label,cursor[0],cursor[1],"5","0<");
	if (fullDriveNumber.driveInfo == undefined) {
		drawText("This drive has no drive information.",cursor[0],cursor[1] + 1,"15","0<");
		cursor[1] += 2;
	} else {
		drawText("Size: " + fullDriveNumber.driveInfo.size,cursor[0],cursor[1] + 1,"13","0<");
		drawText("Brand: " + fullDriveNumber.driveInfo.brand,cursor[0],cursor[1] + 2,"15","0<");
		drawText("Model: " + fullDriveNumber.driveInfo.model,cursor[0],cursor[1] + 3,"15","0<");
		drawText("Model Number: " + fullDriveNumber.driveInfo.modelNumber,cursor[0],cursor[1] + 4,"7","0<");
		drawText("Type: " + fullDriveNumber.driveInfo.type,cursor[0],cursor[1] + 5,"8","0<");
		cursor[1] += 6;
}}