const fs = require('fs')

const writeFileFunc = (path, data) => {
  fs.writeFile(path, JSON.stringify(data, null, 2), 'utf-8', (err) => {
    if (err) {
      console.log(err.message)
    } else {
      console.log('file written successfully ')
    }
  })
}

const appendFileFunction = (path, data) => {
  fs.appendFile(path, data + '\n\n', 'utf-8', (err) => {
    if (err) {
      console.log(err.message)
    } else {
      console.log('file appended successfully')
    }
  })
}
module.exports = { writeFileFunc, appendFileFunction }
