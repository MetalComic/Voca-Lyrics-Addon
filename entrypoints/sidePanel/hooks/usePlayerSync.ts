/* eslint-disable @typescript-eslint/explicit-function-return-type */
/* global browser */
import { useState, useEffect, useCallback } from 'react'
import { usePlayerStore } from '../store/playerStore'

export interface PlayerStatus {
  currentTime: number
  duration: number
  isPlaying: boolean
  isShuffle: boolean
  repeatMode: string
}

export function usePlayerSync (currentTab: any) {
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const { setIsPlaying, setIsShuffle, setRepeatMode } = usePlayerStore()

  // Fetch initial data (duration)
  useEffect(() => {
    if (currentTab?.id === undefined) return

    const fetchDuration = async () => {
      try {
        const id = currentTab.id
        if (id === undefined) return
        const res = await browser.tabs.sendMessage(id, { type: 'getDataVideo' })
        if (res?.dataVideo?.duration !== undefined) {
          setDuration(res.dataVideo.duration)
        }
      } catch (error) {
        console.error('Error fetching video duration:', error)
      }
    }

    void fetchDuration()
  }, [currentTab])

  // Sync status interval
  useEffect(() => {
    if (currentTab?.id === undefined) return

    const interval = setInterval(() => {
      void (async () => {
        try {
          const id = currentTab.id
          if (id === undefined) return
          const response = await browser.tabs.sendMessage(id, { type: 'getStatus' })

          if (response?.currentTime !== undefined) {
            setCurrentTime(response.currentTime)
          }
          if (response?.isPlaying !== undefined) setIsPlaying(response.isPlaying)
          if (response?.isShuffle !== undefined) setIsShuffle(response.isShuffle)
          if (response?.repeatMode !== undefined) setRepeatMode(response.repeatMode)
        } catch (error) {
          // Tab might be closed or not responding
        }
      })()
    }, 100)

    return () => clearInterval(interval)
  }, [currentTab, setIsPlaying, setIsShuffle, setRepeatMode])

  const sendCommand = useCallback(async (actionCtrl: string) => {
    if (currentTab?.id === undefined) return
    try {
      await browser.tabs.sendMessage(currentTab.id, { type: 'controller', actionCtrl })
    } catch (error) {
      console.error('Error sending controller command:', error)
    }
  }, [currentTab])

  const seek = useCallback(async (time: number) => {
    if (currentTab?.id === undefined) return
    try {
      await browser.tabs.sendMessage(currentTab.id, { type: 'seek', time })
    } catch (error) {
      console.error('Error sending seek command:', error)
    }
  }, [currentTab])

  return {
    currentTime,
    duration,
    sendCommand,
    seek
  }
}
