var counter = 0;
var y = 1;
var x = 1;
var flipY = false;
var flipX = false;

function startBounce() {
	bounceInterval = setInterval(bounce, 2500 / tOSFPS);
}

function bounce() {
	if (y >= 14 || y <= 0)
		drawText("-",x,y,counter + 1,"0<");
	else if ((!flipX && !flipY) || (flipX && flipY))
		drawText("\\",x,y,counter + 1,"0<");
	else if ((!flipX && flipY) || (flipX && !flipY))
		drawText("/",x,y,counter + 1,"0<");

	if (y >= 14 || y <= 0)
		flipY = flipY == 0 ? 1: 0;

	if (flipY)
		y -= 1;
	else
		y += 1;

	if (x >= 39 || x <= 0)
		flipX = flipX == 0 ? 1: 0;

	if (flipX)
		x--;
	else
		x++;

	counter++;
	if (counter >= colorPal.length - 1)
		counter = 0;
}