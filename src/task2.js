import fs from "node:fs/promises";
import path from "node:path";

const filePath = path.resolve("src", "info.txt");


const newWriteFile= async() => {
  try {
     await fs.writeFile(filePath, "Node.js is awesome!");
     console.log("File has been written!");

    const data= await fs.readFile(filePath, "utf-8");
    console.log("File Text:", data);
  } 
  catch (error) {
    console.log("Error while reading file:", error.message);
  }
};

newWriteFile();