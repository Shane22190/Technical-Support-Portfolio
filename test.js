const assert = require('node:assert/strict');
const { diagnose } = require('./lab');
for (const [status, expected] of [[200,'Success'],[401,'Authentication'],[403,'Access'],[404,'Resource'],[429,'Rate'],[500,'Server'],[999,'Unknown']]) assert.ok(diagnose(status).startsWith(expected));
console.log('All seven diagnostic tests passed.');
