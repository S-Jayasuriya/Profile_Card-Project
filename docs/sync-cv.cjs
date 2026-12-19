const fs = require('node:fs');
const pdf = fs.readFileSync('assets/resume.pdf').toString('base64');
fs.writeFileSync('assets/local-cv.js', "document.querySelector('[download]').href = 'data:application/pdf;base64," + pdf + "';\n");
