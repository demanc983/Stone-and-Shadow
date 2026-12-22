module.exports=async(page,T)=>{
  await T.run(`startGame(2); Dialogue.close(); G.state='play'; LB_openBook(null,true);`);
  for(let f=0;f<170;f++) await T.frames(1);
  console.log(JSON.stringify(await T.ev(`({st:LB_state, page:LB_page, auto:LB_auto, box:LB_arrowBox(1)})`)));
  await page.screenshot({path:'book_auto.png'});
  // tap the right arrow (canvas coords -> client)
  await T.run(`{ const cv=document.querySelector('#lawBook canvas'); const r=cv.getBoundingClientRect(); const b=LB_arrowBox(1); const x=r.left+(b.x+b.w/2)*r.width/LB_W, y=r.top+(b.y+b.h/2)*r.height/LB_H; cv.dispatchEvent(new MouseEvent('click',{clientX:x,clientY:y,bubbles:true})); }`);
  for(let f=0;f<50;f++) await T.frames(1);
  console.log('after arrow', JSON.stringify(await T.ev(`({st:LB_state, page:LB_page, flip:LB_flip})`)));
  await T.run(`{ const cv=document.querySelector('#lawBook canvas'); const r=cv.getBoundingClientRect(); const b=LB_arrowBox(-1); const x=r.left+(b.x+b.w/2)*r.width/LB_W, y=r.top+(b.y+b.h/2)*r.height/LB_H; cv.dispatchEvent(new MouseEvent('click',{clientX:x,clientY:y,bubbles:true})); }`);
  for(let f=0;f<50;f++) await T.frames(1);
  console.log('after back', JSON.stringify(await T.ev(`({st:LB_state, page:LB_page, flip:LB_flip})`)));
  await T.run(`{ const cv=document.querySelector('#lawBook canvas'); const r=cv.getBoundingClientRect(); cv.dispatchEvent(new MouseEvent('click',{clientX:r.left+r.width*0.75,clientY:r.top+r.height*0.5,bubbles:true})); }`);
  for(let f=0;f<50;f++) await T.frames(1);
  console.log('after page tap (auto, ignored)', JSON.stringify(await T.ev(`({st:LB_state, page:LB_page, flip:LB_flip})`)));
};
