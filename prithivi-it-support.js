// Prithivi IT Support | Asset list and campus summary
// Run with Node.js: node prithivi-it-support.js
// Standalone example with fictional records. No dashboard access required.
const assert = require('node:assert/strict')

// The same device classification used by the dashboard.
function portableType(value) {
  if (/\b(tablets?|tabs?|ipad\w*)\b/i.test(value)) return 'Tablet'
  if (/\b(mobiles?|phones?|smartphones?|cellphones?|mobilephones?|iphone\w*|handsets?)\b/i.test(value)) return 'Mobile'
  return ''
}

// Use a single filter for both the summary count and the list it opens.
function portableAssets(assets, campus, category = 'Tablet / Mobile') {
  return assets.filter(asset => {
    const type = portableType(asset.device)
    return asset.campus === campus && type !== '' &&
      (category === 'Tablet / Mobile' || category === type)
  })
}

function campusSummary(assets, campuses) {
  return campuses.map(campus => {
    const local = assets.filter(asset => asset.campus === campus)
    const devices = portableAssets(local, campus)
    return {
      campus,
      assets: local.length,
      'Tablet / Mobile': devices.length,
      working: local.filter(asset => asset.status === 'Working').length,
      repairs: local.filter(asset => asset.status === 'Not Working').length,
      unchecked: local.filter(asset => asset.status === 'Unchecked').length
    }
  })
}

const assets = [
  { campus: 'North', device: 'iPad', status: 'Working' },
  { campus: 'North', device: 'Mobile phone', status: 'Not Working' },
  { campus: 'North', device: 'Desktop', status: 'Working' },
  { campus: 'South', device: 'Tablet', status: 'Unchecked' },
  { campus: 'South', device: 'Printer', status: 'Working' }
]

const summary = campusSummary(assets, ['North', 'South', 'West'])
console.table(summary)
console.table(portableAssets(assets, 'North'))

assert.deepEqual(summary.map(row => row['Tablet / Mobile']), [2, 1, 0])
assert.equal(portableAssets(assets, 'North', 'Mobile').length, 1)
assert.equal(portableAssets(assets, 'South', 'Tablet').length, 1)
for (const row of summary) {
  assert.equal(row.assets, row.working + row.repairs + row.unchecked)
}
