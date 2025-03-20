function textEditor() {
	keyboardInput = false;
	cursor[0] = 0;
	cursor[1] = 0;
	clearScreen(false,"9");
	drawText("-",cursor[0],cursor[1],"11","0<",false,true);
	$(document).keydown(function(event) {
		if (event.key == "Backspace") {
			if (cursor[0] > 0) {
				removeChar(cursor[0],cursor[1]);
				cursor[0]--;
				removeChar(cursor[0],cursor[1]);
				drawText("-",cursor[0],cursor[1],"11","0<",false,true);
		}}
		if (event.key == "Enter") {
			removeChar(cursor[0],cursor[1]);
			cursor[0] = 0;
			cursor[1]++;
			drawText("-",cursor[0],cursor[1],"11","0<",false,true);
		}
		if (event.key.length <= 1) {
			drawText(event.key,cursor[0],cursor[1],"15","0<");
			cursor[0]++;
			drawText("-",cursor[0],cursor[1],"11","0<",false,true);
}})}