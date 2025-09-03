const axios = require('axios');
const cheerio = require('cheerio');
const fs = require('fs');

// Get the URL from the command line arguments
const url = process.argv[2];

if (!url) {
  console.error('Please provide a URL as a parameter.');
  process.exit(1);
}

const indexFile = 'public/index.html';

// Read the existing index.html file
let indexPage = fs.readFileSync(indexFile, 'utf8');
const $index = cheerio.load(indexPage);

// Fetch the URL
axios.get(url)
  .then(response => {
    // Load the fetched HTML
    const html = response.data;
    const $ = cheerio.load(html);

    const title = $('h1').html();
    $index('h1').html(title);
    // Extract the relevant elements
    const dataExplorerElements = $('.data-explorer');

    // Replace the contents of #data-explorer-content in the index page
    $index('#data-explorer-content').html('');
    dataExplorerElements.each((index, element) => {
      $index('#data-explorer-content').append($.html(element));
    });

    // Write the modified HTML back to the file
    fs.writeFileSync(indexFile, $index.html(), 'utf8');
    console.log(`Updated #data-explorer-content in ${indexFile} with elements from ${url}`);
  })
  .catch(error => {
    console.error('Error fetching the URL:', error);
  });
