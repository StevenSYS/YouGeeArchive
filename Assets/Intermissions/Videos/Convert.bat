set INPUT=Input.gif
set OUTPUT=Output.mp4
ffmpeg -i %INPUT% -movflags faststart -pix_fmt yuv420p -vf "scale=trunc(iw/2)*2:trunc(ih/2)*2" -fflags +bitexact -b:v 64K %OUTPUT%