import fs from "node:fs/promises";
import path from "node:path";


const createDir =async (dirpath) => {
    try {
        await fs.mkdir(dirpath);
        console.log("Directory created:", dirpath);
        return true;
    }
    catch(error) {
        console.error("Error while creating directory:", error.message);
        return false;
    }
}




const deleteDir= async (dirpath)  => {
    try {
        await fs.rmdir(dirpath);
        console.log("Directory removed:", dirpath);
        return true;
    }
    catch {
        console.error("Error while removing directory:", error.message);
        return false;
    }
}

const newFilePath = path.resolve("src", "myFolder");
    
(async () => {
  await createDir(newFilePath);
  await deleteDir(newFilePath);
})();