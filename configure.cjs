const fs = require('node:fs');
const key = (process.env.WEB3FORMS_ACCESS_KEY || '').trim();
if (key && !/^[a-f\d]{8}-(?:[a-f\d]{4}-){3}[a-f\d]{12}$/i.test(key)) {
  throw Error('Invalid Web3Forms form key');
}
fs.writeFileSync('public/contact/form-config.js', 'window.enquiryKey = ' + JSON.stringify(key) + ';\n');
