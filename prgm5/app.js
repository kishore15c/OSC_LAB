const fs = require("fs");
const fileName = "mca.txt";
const data = `
name: "kichu",
dept: "mca",
`;
fs.writeFile(fileName, data, function (err) {
  if (err) {
    console.log(err);
  } else {
    console.log("File created successfully");
  }
  fs.readFile(fileName, (err, content) => {
    if (err) {
      console.log(err);
    } else {
      console.log(data);
    }
    console.log(content);
  });
});
