// Pass the package version to Create React App for the production footer.
process.env.REACT_APP_VERSION = require('../package.json').version;
require('react-scripts/scripts/build');
