// Prints the Browserslist of the project in the current directory as JSON.
// The first argument is our own copy of Browserslist, used when the project
// has none.
let path
try {
  path = require.resolve('browserslist', { paths: [process.cwd()] })
} catch (e) {
  if (!process.argv[2]) throw e
  path = process.argv[2]
}
process.stdout.write(JSON.stringify(require(path)()))
