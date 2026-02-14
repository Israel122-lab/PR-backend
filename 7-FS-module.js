const { readFile, writeFile } = require('fs')

// const first = readFileSync('./content/first.txt', 'utf-8')
// const second = readFileSync('./content/second.txt', 'utf-8')

// console.log(`${first}, \n${second}`)

// writeFileSync ('./content/result.txt', `\nhi there`, {flag:'a'})

readFile('./content/subfolder/test.txt', 'utf-8', (err,data) => {
    if (err){
        console.log('error readig file')
    }
    console.log(data) 
    // readFile('./content/second.txt', 'utf-8', (err,data) => {
    //     if (err){
    //         console.log('error reding this file')
    //     }
    //     const second = data
    //     writeFile('./content/result.txt', `${first}, \n${second}`, {flag:'a'}, (err,data) => {
    //         if (err){
    //             console.log('error writing into the specified file')
    //             return;
    //         }
    //         console.log(data)
    //     })
    // })
})


// writeFile('./content/first.txt', 'hi i am susan', {flag:'a'}, (err,data) => {
//     if (err){
//         console.log('error writing file')
//         return;
//     }
    
// })