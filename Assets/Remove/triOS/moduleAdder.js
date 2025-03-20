var addedModules = [];

function addModule(fileName) {
	if (addedModules.indexOf(fileName) == -1) {
		$("body").append("<script src=\"Modules/" + fileName + "\"></script>");
		addedModules.push(fileName);
}}