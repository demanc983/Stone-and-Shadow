#!/bin/bash
cd /home/claude/ls/ls
LANE=$1; START=$2
for i in $(seq $START 2 63); do MUTDIR=/tmp/mut$LANE SLICE=$i/63 node mutate51014.js > /tmp/mutslice_$i.log 2>&1; echo "slice $i exit $?" >> /tmp/mutlane_$LANE.log; done
echo DONE >> /tmp/mutlane_$LANE.log
