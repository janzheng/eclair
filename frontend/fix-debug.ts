// Debug script to understand escaping

const scriptsPath = "./src/html/partials/scripts.html";
let content = await Deno.readTextFile(scriptsPath);

// Find EXAMPLE_CODE boundaries
const exampleStart = content.indexOf('const EXAMPLE_CODE');
const exampleEndMarker = '\n};';
const exampleEnd = content.indexOf(exampleEndMarker, exampleStart) + exampleEndMarker.length;

let exampleSection = content.substring(exampleStart, exampleEnd);

console.log('EXAMPLE_CODE length:', exampleSection.length);

// Count backticks before normalization
const bt1 = exampleSection.split('\`').length - 1;
console.log('Backticks before normalization:', bt1);

// Step 1: Normalize
exampleSection = exampleSection.replace(/\\`/g, '\`');
const bt2 = exampleSection.split('\`').length - 1;
console.log('Backticks after normalization:', bt2);

// Step 2: Escape ALL - using split/join
const parts = exampleSection.split('\`');
console.log('Number of parts after split:', parts.length);
exampleSection = parts.join('\\' + '\`');
const bt3 = exampleSection.split('\`').length - 1;
console.log('Backticks after escape:', bt3);

// Check if escaped properly
const hasBackslashBT = exampleSection.includes('\\' + '\`');
console.log('Contains backslash-backtick:', hasBackslashBT);

// Sample some content
console.log('\nSample (first 500 chars after escape):');
console.log(exampleSection.substring(0, 500));
