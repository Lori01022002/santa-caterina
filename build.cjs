const fs=require('fs'),crypto=require('crypto');
fs.mkdirSync('dist',{recursive:true});
fs.copyFileSync('index.html','dist/index.html');
fs.copyFileSync('cover-davinci-fullhd.jpg','dist/cover-davinci-fullhd.jpg');
const video=Buffer.concat(Array.from({length:29},(_,i)=>fs.readFileSync('media/smooth/part'+String(i).padStart(3,'0'))));
if(crypto.createHash('sha256').update(video).digest('hex')!=='a21cd24e38f3b8e2676db3fc429f8d3f7949aff898b27497c51b5b3429406e50')throw new Error('Video integrity check failed');
fs.writeFileSync('dist/cover-scroll-smooth.mp4',video);
