const urlMetadata = require('../index')

const html = '<!DOCTYPE html><html lang="en"><head><title>Metadata page</title></head><body><p>Body</p></body></html>'

test('fields: includeResponseBody keeps responseBody when fields omits it', async () => {
  const response = new Response(html, {
    headers: { 'Content-Type': 'text/html' }
  })

  const metadata = await urlMetadata(null, {
    parseResponseObject: response,
    fields: ['title'],
    includeResponseBody: true
  })

  expect(metadata.title).toBe('Metadata page')
  expect(metadata.responseBody).toBe(html)
})

test('fields: includeResponseBody does not add responseBody when option is false', async () => {
  const response = new Response(html, {
    headers: { 'Content-Type': 'text/html' }
  })

  const metadata = await urlMetadata(null, {
    parseResponseObject: response,
    fields: ['title']
  })

  expect(metadata.title).toBe('Metadata page')
  expect('responseBody' in metadata).toBe(false)
})
