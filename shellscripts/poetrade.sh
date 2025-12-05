#!/bin/bash

cd $HOME/ssd/software/poetrade

ver=$(ls -l Awakened-PoE-Trade* | sed 's/.*Awakened/Awakened/')
echo $ver
./$ver --no-overlay --listen=localhost:46217
