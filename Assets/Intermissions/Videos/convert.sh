#!/bin/bash
ffmpeg -i $INPUT -movflags faststart -pix_fmt yuv420p -fflags +bitexact $OUTPUT