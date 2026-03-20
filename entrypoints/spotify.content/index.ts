export default defineContentScript({
  matches: ['*://*.spotify.com/*'],
  async main () {
    browser.runtime.onMessage.addListener((message, _, sendResponse) => {
      const video = document.querySelector('video') // Spotify uses video for tracks sometimes or just handles playback

      if (message.type === 'getStatus') {
        const time = video != null ? video.currentTime : 0
        const isPlaying = video != null ? !video.paused : false

        // Spotify specific (basic selectors)
        const shuffleBtn = document.querySelector('[data-testid="control-button-shuffle"]')
        const isShuffle = shuffleBtn?.getAttribute('aria-checked') === 'true'

        const repeatBtn = document.querySelector('[data-testid="control-button-repeat"]')
        let repeatMode: 'none' | 'one' | 'all' = 'none'
        if (repeatBtn !== null && repeatBtn !== undefined) {
          const state = repeatBtn.getAttribute('aria-checked')
          if (state === 'mixed') repeatMode = 'one'
          else if (state === 'true') repeatMode = 'all'
        }

        sendResponse({
          currentTime: time,
          isPlaying,
          isShuffle,
          repeatMode
        })
      }

      if (message.type === 'controller') {
        if (message.actionCtrl === 'play') {
          (document.querySelector('[data-testid="control-button-playpause"]') as HTMLButtonElement)?.click()
        }
        if (message.actionCtrl === 'next') {
          (document.querySelector('[data-testid="control-button-skip-forward"]') as HTMLButtonElement)?.click()
        }
        if (message.actionCtrl === 'back') {
          (document.querySelector('[data-testid="control-button-skip-back"]') as HTMLButtonElement)?.click()
        }
        sendResponse({ success: true })
      }

      if (message.type === 'getDataVideo') {
        sendResponse({ dataVideo: { duration: video?.duration ?? 0 } })
      }

      return true
    })
  }
})
