const os = require('os')

//user info 
const user = os.userInfo()
console.log(user)

//memory
const memory = {
    freemem: os.freemem(),
    totalmem: os.totalmem(),
    usedmem: os.totalmem() - os.freemem()
    
}

console.log(memory)

// os type 
sysType = os.type()
console.log(sysType)

// uptime
const up = (`this system has been up for ${os.uptime()} seconds `)
console.log(up)