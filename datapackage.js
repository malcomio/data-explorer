const axios = require('axios');
const cheerio = require('cheerio');
const fs = require('fs');
// const { ReadableStream } = require('web-streams-polyfill/ponyfill');
// Get the URL from the command line arguments
const url = process.argv[2];

if (!url) {
  console.error('Please provide a URL as a parameter.');
  process.exit(1);
}

// Fetch the URL
axios.get(url)
  .then(response => {
    // Get the relevant elements from the page.
    const html = response.data;
    const $ = cheerio.load(html);
    const title = $('h1.field--name-title');
    const dataExplorerElements = $('.data-explorer');

    // Create a new HTML file and write the elements into it
    let outputHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <link rel="shortcut icon" href="%PUBLIC_URL%/favicon.ico" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="theme-color" content="#000000" />
  <!--
    manifest.json provides metadata used when your web app is installed on a
    user's mobile device or desktop. See https://developers.google.com/web/fundamentals/web-app-manifest/
  -->
  <link rel="manifest" href="%PUBLIC_URL%/manifest.json" />
  <!--
    Notice the use of %PUBLIC_URL% in the tags above.
    It will be replaced with the URL of the \`public\` folder during the build.
    Only files inside the \`public\` folder can be referenced from the HTML.

    Unlike "/favicon.ico" or "favicon.ico", "%PUBLIC_URL%/favicon.ico" will
    work correctly both with client-side routing and a non-root public URL.
    Learn how to configure a non-root public URL by running \`npm run build\`.
  -->
  <title>React App</title>
</head>
<body>`;

    outputHtml += title;
    
    dataExplorerElements.each((index, element) => {
      outputHtml += $.html(element);
    });


    outputHtml += `</body></html>`;

    fs.writeFileSync('public/index.html', outputHtml, 'utf8');
    console.log(`Elements with class "data-explorer" from ${url} have been copied to index.html`);
  })
  .catch(error => {
    console.error('Error fetching the URL:', error);
  });