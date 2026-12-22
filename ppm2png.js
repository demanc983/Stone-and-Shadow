const fs=require('fs');const b=fs.readFileSync(process.argv[2]);
let i=0,tok=[];while(tok.length<4){let s='';while(b[i]===0x20||b[i]===0x0a||b[i]===0x0d||b[i]===0x09)i++;while(!(b[i]===0x20||b[i]===0x0a||b[i]===0x0d||b[i]===0x09)){s+=String.fromCharCode(b[i]);i++;}tok.push(s);}i++;
require('sharp')(b.slice(i),{raw:{width:+tok[1],height:+tok[2],channels:3}}).png().toFile(process.argv[3]).then(()=>console.log('png '+tok[1]+'x'+tok[2]));
