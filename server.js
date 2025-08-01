const http = require('http')
const fs = require('fs')
const port = 6000
const simulationText = require('./setTimeOut')
const loveMessage = require('./scoreFunction')
const loveMessageDatabase = require('./result1.json')
const { writeFileFunc, appendFileFunction } = require('./fsFunctions')

const server = http.createServer((req, res) => {
  const { url, method } = req

  if (method === 'POST' && url.startsWith('/calculate')) {
    let body = ''

    req.on('data', (chunks) => {
      body += chunks
    })

    req.on('end', async () => {
      const data = JSON.parse(body)
      console.log(data)

      const { firstName, secondName } = data

      const randomScore1 = Math.floor(Math.random() * 100)
      const randomScore2 = Math.floor(Math.random() * 100)
      const averageScores = (randomScore1 + randomScore2) / 2

      await simulationText()

      const result = {
        firstName,
        secondName,
        firstNameScore: randomScore1,
        secondNameScore: randomScore2,
        average: averageScores,
        message: loveMessage(averageScores),
      }

      const secondResult = `${firstName} scored ${randomScore1}%\n${secondName} scored ${randomScore2}%\nAverage: ${averageScores} ; ${loveMessage(
        averageScores
      )}`
      console.log(secondResult)

      loveMessageDatabase.push(result)

      writeFileFunc('./result1.json', loveMessageDatabase)
      appendFileFunction('./result2.txt', secondResult)

      res.writeHead(200, { 'content-type': 'application.json' })
      res.end(
        JSON.stringify({
          message: 'Message created ',
          data: result,
        })
      )
    })
  }
})
server.listen(port, () => {
  console.log(`Server running on port ${port}`)
})
