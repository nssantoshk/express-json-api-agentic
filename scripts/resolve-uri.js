#!/usr/bin/env node

const path = require("node:path");
const { pathToFileURL } = require("node:url");

const inputPath = process.argv[2];

if (!inputPath) {
  console.error("Usage: npm run resolve:uri -- <path>");
  process.exit(1);
}

const normalizedInput = inputPath.replace(/^[/\\]+/, "");
const absolutePath = path.isAbsolute(inputPath)
  ? path.resolve(inputPath)
  : path.resolve(process.cwd(), normalizedInput);

const fileUri = pathToFileURL(absolutePath).href;
process.stdout.write(fileUri);
