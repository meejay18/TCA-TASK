const simulationText = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      setTimeout(() => {
        setTimeout(() => {
          console.log('Generating result')
          resolve()
        }, 6000)
        console.log('Analyzing hearts')
      }, 3000)
      console.log('Calculating Compatibility')
    }, 1000)
  })
}
module.exports = simulationText
