const fs = require("fs");
const path = require("path");

// Folders to scan (your src folder)
const srcDir = path.join(__dirname, "src");

// Chakra modular packages mapping
const chakraModules = [
  "layout",
  "button",
  "form-control",
  "input",
  "avatar",
  "tooltip",
  "toast",
  "menu",
  "modal",
  "spinner",
  "skeleton",
];

// Recursively get all JS/JSX files
function getFiles(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach((file) => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat && stat.isDirectory()) {
      results = results.concat(getFiles(filePath));
    } else if (file.endsWith(".js") || file.endsWith(".jsx")) {
      results.push(filePath);
    }
  });
  return results;
}

// Update imports
function updateImports(filePath) {
  let content = fs.readFileSync(filePath, "utf8");
  let updated = false;

  chakraModules.forEach((mod) => {
    const regex = new RegExp(`from ['"]@chakra-ui/${mod}['"]`, "g");
    if (regex.test(content)) {
      content = content.replace(regex, "from '@chakra-ui/react'");
      updated = true;
    }
  });

  if (updated) {
    fs.writeFileSync(filePath, content, "utf8");
    console.log(`Updated imports in: ${filePath}`);
  }
}

// Run script
const files = getFiles(srcDir);
files.forEach(updateImports);

console.log("All Chakra imports updated!");
