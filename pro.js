import fs from 'fs/promises';
fs.writeFile('name.txt','Hello this node.js file')
  .then(()=>{
    console.log('file created successfully');
    return
fs.readFile('name.txt','utf8');
  })
  .then((data)=>{
    console.log(data);
    return
fs.appendFile('name.txt','\nWelocme to node.js');
  })
  .then(()=>{
    console.log('data appended successfully');
  })
  .catch((err)=>{
    console.log('Error: ',err);
  });