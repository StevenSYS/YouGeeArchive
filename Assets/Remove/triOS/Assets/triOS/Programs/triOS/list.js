function list() {
	var fileList = [];
	var color = 0;
	if (fullDirectoryName.length != 0) {
		$.each(fullDirectoryName, function (key, value) {
			if (key != "type" && key != "dummy") {
					fileList.push(value.type + ":" + key);
		}})
		fileList.sort();
		for (var i = 0; i < fileList.length; i++) {
			switch (fileList[i].split(":")[0]) {
				case "Directory":
					color = 8;
					break;
				case "Program":
					color = 2;
					break;
				case "Kernel":
					color = 12;
					break;
				case "Text":
					color = 9;
					break;
				default:
					color = 4;
					break;
			}
			drawText(fileList[i].split(":")[1],cursor[0],cursor[1],color,"0<");
			if (fileList[i].split(":")[0] != "undefined") {
				drawText(fileList[i].split(":")[0],40 - fileList[i].split(":")[0].length,cursor[1],1,"0<");
			}
			cursor[1]++;
}}}