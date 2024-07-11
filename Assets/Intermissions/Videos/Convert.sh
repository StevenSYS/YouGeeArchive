#!/bin/bash
export INPUT=Input.gif
export OUTPUT=Output.mp4
ffmpeg -i $INPUT -movflags faststart -pix_fmt yuv420p -fflags +bitexact $OUTPUT
