//Vitaliy Yashnikov 49-5

const fs = require("fs");// import 
const path = require("path");

const dirPath = path.join(__dirname, '/text');

let inputFileName = "input"
let inputFilesArr = []


for (let i = 0; i <= 9; i++) {
    inputFilesArr.push(inputFileName + String(i + 1))

    for (let j = 0; j <= Math.floor(Math.random() * 20) + 1; j++) {
        const textIn = `This is row ${j + 1} in file ${inputFilesArr[i]}\n`

        fs.appendFileSync(`${dirPath}/${inputFilesArr[i]}.txt`, textIn);



    }

}

const outputFile = 'output'


for (let j = 0; j < inputFilesArr.length; j++) {
    const filePath = path.join(dirPath, `${inputFilesArr[j]}.txt`)
    //console.log(filePath)
    const textInFile = fs.readFileSync(filePath, 'utf-8')
    //console.table(textInFile)
    const lines = textInFile.split('\n')
    //console.log(lines)
    const result = lines.slice(0, j + 1)

    fs.appendFileSync(`${dirPath}/${outputFile}.txt`, result.join("\n") + "\n", "utf-8")
}







