import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const page=fs.readFileSync(new URL('../public/services/index.html',import.meta.url),'utf8');
const catalog=JSON.parse(fs.readFileSync(new URL('../public/services/catalog.json',import.meta.url),'utf8'));
test('personal services refer to one corporate provider',()=>{assert.ok(page.includes('https://www.noetfield.com/work-with-us/engineering/'));assert.ok(page.includes('Noetfield Systems Inc.'));assert.ok(!page.includes('<form'));assert.ok(!page.includes('/api/inquiry'));assert.equal(catalog.canonicalCatalog,'https://www.noetfield.com/work-with-us/engineering/catalog.json');assert.ok(!catalog.offers);});
