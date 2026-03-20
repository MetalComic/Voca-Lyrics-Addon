export default defineContentScript({
  matches: ['*://*.youtube.com/*'],
  async main () {
    let ytListener: ((e: Event) => void) | null = null
    browser.runtime.onMessage.addListener((message, _, sendResponse) => {
      const video = document.querySelector('video')

      if (message.type === 'ytChangeEvent') {
        if (ytListener == null) {
          ytListener = () => {
            console.log('VocaLyrics: change video')
            void browser.runtime.sendMessage({
              type: 'ytVideoChanged',
              url: location.href,
              videoId: new URL(location.href).searchParams.get('v')
            })
          }

          window.addEventListener('yt-navigate-finish', ytListener)
        }
        sendResponse({ ok: true })
        return true
      } else if (message.type === 'ytRemoveListener') {
        if (ytListener != null) {
          window.removeEventListener('yt-navigate-finish', ytListener)
          ytListener = null
          console.log('VocaLyrics: Listener removido')
        }
        sendResponse({ ok: true })
        return true
      }

      if (message.type === 'searchSongs') {
        const handleEvent = (e: Event): void => {
          if (e instanceof CustomEvent) {
            sendResponse({ data: e.detail })
          }
        }

        window.addEventListener('youtube-data-ready', handleEvent, { once: true })

        injectScript('/get-youtube-data.js', { keepInDom: true })
          .then(() => console.log('2. Script inyectado con éxito'))
          .catch(err => {
            console.error('Error inyectando:', err)
            sendResponse({ data: null })
          })

        return true
      }

      if (message.type === 'controller') {
        console.log('VocaLyrics: Controller action ', message.actionCtrl)
        if (message.actionCtrl === 'play') {
          (document.querySelector('.ytp-play-button') as HTMLButtonElement)?.click()
          // void video?.play()
        }

        if (message.actionCtrl === 'pause') {
          void video?.pause()
        }

        if (message.actionCtrl === 'next') {
          (document.querySelector('.ytp-next-button') as HTMLButtonElement)?.click()
        }

        if (message.actionCtrl === 'back') {
          (document.querySelector('.ytp-prev-button') as HTMLButtonElement)?.click()
        }

        if (message.actionCtrl === 'loop') {
          const loopBtn = Array.from(document.querySelectorAll('.ytp-menuitem'))
            .find(item => item.querySelector('.ytp-menuitem-label')?.textContent === 'Loop') as HTMLButtonElement
          loopBtn.click()
        }
      }

      if (message.type === 'seek') {
        console.log('VocaLyrics: Salto de línea a ', message.time)
        if (video != null) {
          video.currentTime = message.time
        }
        sendResponse({ success: true })
        return
      }

      if (message.type === 'skip') {
        console.log('VocaLyrics: Intro Time is ', message.segments[0].segment[1])
        if (video != null && video.currentTime !== 0) {
          video.currentTime = message.segments[0].segment[1]
        }
        sendResponse({ success: true })
        return
      }

      if (message.type === 'getStatus') {
        const time = video != null ? video.currentTime : 0
        const isPlaying = video != null ? !video.paused : false

        // YouTube specific state detection
        const shuffleBtn = document.querySelector('.ytp-shuffle-button')
        const isShuffle = shuffleBtn?.getAttribute('aria-pressed') === 'true'

        const repeatBtn = document.querySelector('.ytp-playlist-repeat-button')
        let repeatMode: 'none' | 'one' | 'all' = 'none'
        if (repeatBtn !== null && repeatBtn !== undefined) {
          const label = repeatBtn.getAttribute('aria-label')?.toLowerCase() ?? ''
          if (label.includes('single')) repeatMode = 'one'
          else if (label.includes('repeat')) repeatMode = 'all'
        }

        sendResponse({
          currentTime: time,
          isPlaying,
          isShuffle,
          repeatMode
        })
      }

      if (message.type === 'getDataVideo') {
        const duration = video?.duration
        sendResponse({ dataVideo: { duration } })
      }
      return true
    })
  }
})
