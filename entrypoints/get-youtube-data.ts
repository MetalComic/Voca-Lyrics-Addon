declare global {
  interface Window {
    ytInitialData?: any // Puedes poner 'any' o definir una interfaz si quieres autocompletado
  }
}

interface Song {
  title: string
  artist: string
  album: string
  image: string
}

interface YoutubeData {
  title: string
  songs: Song[]
}

export default defineUnlistedScript(() => {
  console.log('Hello from the main world')

  function getDomDataYt (): YoutubeData {
    const title = (document.querySelector('#title h1 yt-formatted-string') as HTMLElement)?.title
    // Seleccionamos todos los contenedores de contenido
    const containers = document.querySelectorAll('.yt-video-attribute-view-model__content-container')

    if (containers.length <= 1) {
      console.warn('No hay elementos de música disponibles después del primero.')
      return { title, songs: [] }
    }

    // Ignoramos el primer elemento (índice 0)
    const musicContainers = Array.from(containers).slice(1)

    // Extraemos los datos
    const songs = musicContainers.map(container => {
      const titleEl = container.querySelector('.yt-video-attribute-view-model__title') as HTMLElement
      const title = titleEl != null ? titleEl.innerText : ''
      const artistEl = container.querySelector('.yt-video-attribute-view-model__subtitle span') as HTMLElement
      const artist = artistEl != null ? artistEl.innerText : ''
      const albumEl = container.querySelector('.yt-video-attribute-view-model__secondary-subtitle span') as HTMLElement
      const album = albumEl != null ? albumEl.innerText : ''
      const imageEl = container.querySelector('img') as HTMLImageElement
      const image = imageEl != null ? imageEl.src : ''

      return { title, artist, album, image }
    })

    return { title, songs }
  }

  function getJsonDataYt (): YoutubeData {
    try {
      const playerResponse = (window as any).document.querySelector('#movie_player')?.getPlayerResponse?.()

      const data = window.ytInitialData

      if (typeof data === 'undefined' || data === null) {
        console.warn('No se encontró ytInitialData en esta página.')
        return { title: '', songs: [] }
      }

      // Obtenemos el título del video
      const titleEl = playerResponse
        ? playerResponse.videoDetails?.title
        : data.contents?.twoColumnWatchNextResults?.results?.results?.contents
          ?.find((c: any) => c.videoPrimaryInfoRenderer)
          ?.videoPrimaryInfoRenderer?.title?.runs?.[0]?.text

      const engagementPanels = (window as any).ytInitialData?.engagementPanels

      if (!Array.isArray(engagementPanels)) return { title: titleEl, songs: [] }

      let musicCards: any[] = []

      // Buscamos en todos los paneles (tu lógica de búsqueda dinámica que ya tenemos)
      engagementPanels.forEach((panel: any) => {
        const panelItems = panel?.engagementPanelSectionListRenderer?.content
          ?.structuredDescriptionContentRenderer?.items

        if (panelItems && Array.isArray(panelItems)) {
          const foundCards = panelItems
            .filter((item: any) => item.horizontalCardListRenderer)
            .flatMap((item: any) => item.horizontalCardListRenderer.cards || [])

          if (foundCards.length > 0) {
            musicCards = [...musicCards, ...foundCards]
          }
        }
      })

      const songs = musicCards.map(card => {
        const model = card.videoAttributeViewModel || {}
        return {
          title: model.title || '',
          artist: model.subtitle || '',
          album: model.secondarySubtitle?.content || '',
          image: model.image?.sources?.[0]?.url || ''
        }
      })

      return { title: titleEl, songs }
    } catch (e) {
      console.error('Error extrayendo datos de YouTube:', e)
      return { title: '', songs: [] }
    }
  }

  function tryStrategies (strategies: Array<() => YoutubeData>): YoutubeData | undefined {
    for (const strategy of strategies) {
      try {
        const result = strategy()
        if (result) {
          console.log('Usando estrategia: ', strategy.name)
          return result
        }
      } catch (error) {
        console.error('Error en la estrategia:', error)
      }
    }
  }

  const youtubeData = tryStrategies([getDomDataYt, getJsonDataYt])

  const event = new CustomEvent('youtube-data-ready', { detail: youtubeData })

  window?.dispatchEvent(event)
})
