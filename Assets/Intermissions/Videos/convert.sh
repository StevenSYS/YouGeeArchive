#!/bin/bash
ffmpeg -i $1 -movflags faststart -pix_fmt yuv420p -fflags +bitexact $2