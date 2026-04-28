const path = require('path')
const filepath = path.join("folder", "student", "info.txt")

const parseData = path.parse(filepath)
const extdata = path.extname(filepath)
const dirData = path.dirname(filepath)
const resolveData = path.resolve(filepath)
const baseData = path.basename(filepath)
console.log({filepath, parseData, extdata, dirData, resolveData, baseData});
