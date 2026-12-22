module.exports=async(page,T)=>{
  await T.run(`startGame(2); devJumpOwl&&devJumpOwl(); Dialogue.close(); G.state='play';`); await T.frames(5);
  await T.run(`G.finn.x=9*16; G.finn.y=13*16; G.bram.x=10*16; G.bram.y=14*16; Cam.follow(9*16+8, 11*16, G.map, true);`);
  await T.frames(4); await T.shot('tootdoor');
};
