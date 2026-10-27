const fs=require('fs'),crypto=require('crypto');
fs.mkdirSync('dist',{recursive:true});
fs.copyFileSync('index.html','dist/index.html');
fs.copyFileSync('cover-davinci-fullhd.jpg','dist/cover-davinci-fullhd.jpg');
const video=Buffer.concat(Array.from({length:50},(_,i)=>fs.readFileSync('media/davinci/part'+String(i).padStart(3,'0'))));
if(crypto.createHash('sha256').update(video).digest('hex')!=='da833f665e1f6d7cdcbfa8e8093d2cbe048fd102ba15eb8ed9b9838b3d184f8f')throw new Error('Video integrity check failed');
fs.writeFileSync('dist/cover-davinci-fullhd.mp4',video);
