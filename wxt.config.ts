import { defineConfig } from 'wxt'

// See https://wxt.dev/api/config.html
export default defineConfig({
  modules: ['@wxt-dev/module-react'],
  manifest: {
    manifest_version: 3,
    permissions: ['tabs', 'scripting'],
    host_permissions: [
      'https://www.youtube.com/*',
      'https://open.spotify.com/*',
      'https://api.deezer.com/*'
    ],
    web_accessible_resources: [
      {
        resources: ['get-youtube-data.js'],
        matches: ['*://*.youtube.com/*']
      }
    ],
    browser_specific_settings: {
      gecko: {
        id: 'voca-lyrics@example.com',
        // @ts-expect-error
        data_collection_permissions: {
          required: ['none']
        }
      }
    }
  }
})
