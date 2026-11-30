const test = require('brittle')
const Bundle = require('bare-bundle')
const id = require('.')

test('basic', (t) => {
  const bundle = new Bundle()
    .write('/foo.js', "module.exports = require('./bar')", {
      main: true,
      imports: { './bar': '/bar.js' }
    })
    .write('/bar.js', 'module.exports = 42')

  bundle.id = id(bundle).toString('hex')

  t.is(bundle.id, '15e1fb84e9ff82db5aba42c6fd09a56bd1160aa613273d42283cb56aa9f86fb6')
})
