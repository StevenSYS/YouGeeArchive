function printContent(file) {
	if (file == undefined)
		drawText("Please enter an file name.",cursor[0],cursor[1],"0","12");
	else if (eval("fullDirectoryName." + file) == undefined)
		drawText(file + " doesn't exist.",cursor[0],cursor[1],"0","12");
	else if (eval("fullDirectoryName." + file + ".type") == "Directory")
		drawText(file + " is an directory.",cursor[0],cursor[1],"0","12");
	else if (eval("fullDirectoryName." + file + ".file") == undefined && eval("fullDirectoryName." + file + ".content") == undefined || eval("fullDirectoryName." + file + ".type") == "Program")
		drawText("Couldn't show contents of file.",cursor[0],cursor[1],"0","12");
	else if (eval("fullDirectoryName." + file + ".file") == undefined)
		drawText(eval("fullDirectoryName." + file + ".content"),cursor[0],cursor[1],"14","0<",false,false,true);
	else {
		fetch("Assets/triOS/Files/" + eval("fullDirectoryName." + file + ".file")).then(
			r => r.text()
		).then(
			t => drawText(t,cursor[0] - 2,cursor[1] - 1,"14","0<",false,false,true)
		);
	}
	cursor[1]++;
}