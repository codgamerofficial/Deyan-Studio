const sharp = require('sharp');
const path = require('path');

const inputPath = path.join(__dirname, '../public/logo.png');
const outputPath = path.join(__dirname, '../public/logo.png'); // overwrite it

// We will read the file and write back
sharp(inputPath)
  .trim({ background: '#ffffff', threshold: 10 }) // trim white background
  .toBuffer()
  .then(buffer => {
    return sharp(buffer)
      .toFile(outputPath + '.tmp')
      .then(() => {
        const fs = require('fs');
        fs.renameSync(outputPath + '.tmp', outputPath);
        console.log('Logo trimmed successfully!');
      });
  })
  .catch(err => {
    console.error('Error trimming logo:', err);
  });
