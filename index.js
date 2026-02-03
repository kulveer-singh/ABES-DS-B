const fs=require('fs');

// fs.writeFileSync("./ds-b.txt","hello abesec");

// fs.writeFileSync("./abes.txt","hii abes");
const result=fs.readFileSync("./ds-b.txt","utf-8");
console.log(result);

const result2=fs.readFileSync("./abes.txt","utf-8");
console.log(result2);