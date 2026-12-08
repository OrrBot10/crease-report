// Settings for one division (varsity or jv): the shared settings in config.json
// with that division's own block laid over them.
const path = require('path');
const config = require('./config.json');

function division(name) {
  const own = config.divisions[name];
  if (!own) throw new Error(`Unknown division "${name}". Use one of: ${Object.keys(config.divisions).join(', ')}`);
  const { divisions, ...shared } = config;
  return { ...shared, ...own, division: name, dataDir: path.join(__dirname, 'data', name) };
}
division.names = Object.keys(config.divisions);
// The division named on the command line (node scrape.js jv), varsity by default.
division.fromArgs = () => division(process.argv.slice(2).find((a) => !a.startsWith('-')) || division.names[0]);

module.exports = division;
