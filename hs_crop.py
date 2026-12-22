#!/usr/bin/env python3
# crop.py in.png out.png left top width height [scale]
import sys
from PIL import Image
i,o,l,t,w,h=sys.argv[1],sys.argv[2],*map(int,sys.argv[3:7])
s=int(sys.argv[7]) if len(sys.argv)>7 else 3
im=Image.open(i).crop((l,t,l+w,t+h)); im=im.resize((im.width*s,im.height*s),Image.NEAREST); im.save(o); print(o, im.size)
