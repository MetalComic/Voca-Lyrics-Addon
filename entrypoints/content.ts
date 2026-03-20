export default defineContentScript({
  matches: ['*://*.google.com/*'],
  main () {
    console.log('Hola mundo')
  }
})
