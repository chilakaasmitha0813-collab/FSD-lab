const fs = require("fs");
console.log("Reading file...");
fs.readFileSync("Untitled-3.txt","utf8",(err, data) => {
if(err){
    console.log("Error:",err);
    return;
}
console.log("file content");
console.log(data);
});