const path = require('path')
const os = require('os')

console.log(path.sep)

const filePath = path.join('/content/subfolder/test.txt')
console.log(filePath)

const base = path.basename(filePath)
console.log(base)

const absolute = path.resolve(__dirname, 'content', 'subfolder', 'test.txt')
console.log(absolute)

// user info 
const user = os.userInfo()
console.log(user)


// uptime
console.log(`Ths system has been up for ${os.uptime()} seconds`)

// memory
const memory = {
    freemem: os.freemem(),
    totalmem: os.totalmem(),
    usedmem: os.totalmem() - os.freemem()
}

console.log(memory)

const type = os.type()
console.log(type)