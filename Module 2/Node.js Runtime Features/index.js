/**
 * Node.js Runtime Features — Streams, Buffers & the File System
 *
 * This script moves the same file in two ways: first with fs.readFile, then
 * with a readable stream piped to a writable stream.
 */
const fs = require('fs');
const path = require('path');

const INPUT = path.join(__dirname, 'sample-data.txt');
const OUTPUT = path.join(__dirname, 'sample-copy.txt');

function readWholeFile() {
  fs.readFile(INPUT, (err, data) => {
    if (err) {
      console.error(`readFile error: ${err.message}`);
      return;
    }

    console.log(`readFile: loaded ${data.length} bytes into memory at once`);
  });
}

function streamFile() {
  const readable = fs.createReadStream(INPUT);
  const writable = fs.createWriteStream(OUTPUT);

  readable.on('error', (err) => {
    console.error(`stream read error: ${err.message}`);
  });

  writable.on('error', (err) => {
    console.error(`stream write error: ${err.message}`);
  });

  readable.pipe(writable);
  writable.on('finish', () => {
    console.log('stream: finished copying via chunks (flat memory)');
  });
}

// fs.readFile loads the whole file into one Buffer, so the memory it uses grows
// with the file size. A stream moves the file in small chunks and uses
// backpressure between the readable and writable streams, so peak memory stays
// nearly flat even when the file is very large.

readWholeFile();
streamFile();

module.exports = { readWholeFile, streamFile, INPUT, OUTPUT };
