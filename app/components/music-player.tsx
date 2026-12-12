'use client'

import { useCallback, useRef, useState } from 'react'

const albums = [
  {
    url: 'https://soundcloud.com/nataliagranato/sets/celestial',
    label: 'Ato I',
    title: 'Ascensão e Fagulhas',
  },
  {
    url: 'https://soundcloud.com/nataliagranato/sets/celeste',
    label: 'Ato II',
    title: 'A Colisão, o Encanto e a Luz de Kandinsky',
  },
] as const

type Sound = { title?: string; duration?: number }
type Widget = {
  bind: (event: string, callback: (event?: { currentPosition?: number }) => void) => void
  getCurrentSound: (callback: (sound: Sound) => void) => void
  getDuration: (callback: (duration: number) => void) => void
  getPosition: (callback: (position: number) => void) => void
  getVolume: (callback: (volume: number) => void) => void
  isPaused: (callback: (paused: boolean) => void) => void
  load: (url: string, options: Record<string, unknown>) => void
  next: () => void
  pause: () => void
  play: () => void
  prev: () => void
  seekTo: (milliseconds: number) => void
  setVolume: (volume: number) => void
}

declare global {
  interface Window {
    SC?: {
      Widget: ((iframe: HTMLIFrameElement) => Widget) & {
        Events: Record<string, string>
      }
    }
  }
}

function formatTime(milliseconds: number) {
  if (!Number.isFinite(milliseconds)) return '0:00'
  const seconds = Math.max(0, Math.floor(milliseconds / 1000))
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
}

function clampVolume(value: number) {
  if (!Number.isFinite(value)) return 80
  return Math.max(0, Math.min(100, Math.round(value)))
}

type IconName =
  | 'play'
  | 'pause'
  | 'previous'
  | 'next'
  | 'volume-muted'
  | 'volume-low'
  | 'volume-high'

function Icon({ name }: { name: IconName }) {
  if (name === 'play') {
    return <path d="m9 7 8 5-8 5V7Z" fill="currentColor" stroke="none" />
  }
  if (name === 'pause') {
    return <path d="M9 7v10M15 7v10" />
  }
  if (name === 'previous') {
    return <path d="M7 6v12M17 7l-7 5 7 5V7Z" />
  }
  if (name === 'next') {
    return <path d="M17 6v12M7 7l7 5-7 5V7Z" />
  }
  if (name === 'volume-muted') {
    return <path d="M11 5 6 9H3v6h3l5 4V5ZM16 9l5 6M21 9l-5 6" />
  }
  if (name === 'volume-low') {
    return <path d="M11 5 6 9H3v6h3l5 4V5ZM15.5 9.5a4 4 0 0 1 0 5" />
  }
  return <path d="M11 5 6 9H3v6h3l5 4V5ZM15.5 9.5a4 4 0 0 1 0 5M18 7a7.5 7.5 0 0 1 0 10" />
}

export function MusicPlayer() {
  const widgetRef = useRef<Widget | null>(null)
  const lastVolumeRef = useRef(80)
  const pendingPlayRef = useRef(false)
  const [scriptReady, setScriptReady] = useState(false)
  const [ready, setReady] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [albumIndex, setAlbumIndex] = useState(0)
  const [trackTitle, setTrackTitle] = useState('HEAVENLY')
  const [position, setPosition] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(80)

  // O widget do SoundCloud custa ~1,2 MB de JS e meio segundo de main thread.
  // Só carrega quando alguém pede para tocar.
  const loadWidget = useCallback(() => {
    if (window.SC) {
      setScriptReady(true)
      return
    }
    if (document.getElementById('soundcloud-api')) return
    const script = document.createElement('script')
    script.id = 'soundcloud-api'
    script.src = 'https://w.soundcloud.com/player/api.js'
    script.async = true
    script.onload = () => setScriptReady(true)
    document.head.appendChild(script)
  }, [])

  const syncTrack = useCallback(() => {
    const widget = widgetRef.current
    if (!widget) return
    widget.getCurrentSound((sound) => {
      setTrackTitle(sound?.title || 'HEAVENLY')
      if (sound?.duration) setDuration(sound.duration)
    })
    widget.getDuration(setDuration)
    widget.getPosition(setPosition)
    widget.getVolume((value) => {
      const nextVolume = clampVolume(value)
      if (nextVolume > 0) lastVolumeRef.current = nextVolume
      setVolume(nextVolume)
    })
    widget.isPaused((paused) => setPlaying(!paused))
  }, [])

  const initializeWidget = useCallback((iframe: HTMLIFrameElement | null) => {
    if (!iframe || !window.SC || widgetRef.current) return

    const widget = window.SC.Widget(iframe)
    const events = window.SC.Widget.Events
    widgetRef.current = widget
    widget.bind(events.READY, () => {
      setReady(true)
      syncTrack()
      if (pendingPlayRef.current) {
        pendingPlayRef.current = false
        widget.play()
      }
    })
    widget.bind(events.PLAY, syncTrack)
    widget.bind(events.PAUSE, () => setPlaying(false))
    widget.bind(events.PLAY_PROGRESS, (event) => {
      if (event?.currentPosition != null) setPosition(event.currentPosition)
    })
    widget.bind(events.FINISH, syncTrack)
  }, [syncTrack])

  function changeAlbum(index: number) {
    const widget = widgetRef.current
    if (!widget || index === albumIndex) return
    setAlbumIndex(index)
    setPosition(0)
    setDuration(0)
    setTrackTitle('Carregando…')
    setPlaying(false)
    widget.load(albums[index].url, {
      auto_play: false,
      hide_related: true,
      show_comments: false,
      show_user: false,
      show_reposts: false,
      show_teaser: false,
      callback: syncTrack,
    })
  }

  function togglePlayback() {
    if (!ready) {
      pendingPlayRef.current = true
      loadWidget()
      return
    }
    const widget = widgetRef.current
    if (!widget) return
    widget.isPaused((paused) => (paused ? widget.play() : widget.pause()))
  }

  function toggleMute() {
    const widget = widgetRef.current
    if (!widget || !ready) return
    const nextVolume = volume === 0 ? (lastVolumeRef.current || 80) : 0
    if (volume > 0) lastVolumeRef.current = volume
    setVolume(nextVolume)
    widget.setVolume(nextVolume)
  }

  const album = albums[albumIndex]
  const progress = duration ? Math.min(100, (position / duration) * 100) : 0

  return (
    <section id="musica" className="music-player" aria-label="Player de música">
      {scriptReady && (
        <iframe
          ref={initializeWidget}
          title="Fonte de áudio"
          src={`https://w.soundcloud.com/player/?url=${encodeURIComponent(albums[0].url)}&auto_play=false&hide_related=true&show_comments=false&show_user=false&show_reposts=false&show_teaser=false`}
          allow="autoplay"
          className="music-player-source"
          tabIndex={-1}
          aria-hidden="true"
        />
      )}

      <div className="music-player-heading">
        <div className="music-player-mark" aria-hidden="true">NG</div>
        <div className="min-w-0">
          <p className="music-player-kicker">Natália Granato · HEAVENLY</p>
          <p className="music-player-title" title={trackTitle}>{trackTitle}</p>
        </div>
      </div>

      <div className="music-player-controls">
        <button type="button" onClick={() => widgetRef.current?.prev()} disabled={!ready} aria-label="Faixa anterior">
          <svg viewBox="0 0 24 24" aria-hidden="true"><Icon name="previous" /></svg>
        </button>
        <button type="button" className="music-player-play" onClick={togglePlayback} aria-label={playing ? 'Pausar' : 'Reproduzir'}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><Icon name={playing ? 'pause' : 'play'} /></svg>
        </button>
        <button type="button" onClick={() => widgetRef.current?.next()} disabled={!ready} aria-label="Próxima faixa">
          <svg viewBox="0 0 24 24" aria-hidden="true"><Icon name="next" /></svg>
        </button>
      </div>

      <div className="music-player-timeline">
        <span>{formatTime(position)}</span>
        <input
          type="range"
          min="0"
          max="100"
          step="0.1"
          value={progress}
          onChange={(event) => widgetRef.current?.seekTo((Number(event.target.value) / 100) * duration)}
          disabled={!duration}
          aria-label="Posição da faixa"
          style={{ '--player-progress': `${progress}%` } as React.CSSProperties}
        />
        <span>{formatTime(duration)}</span>
      </div>

      <div className="music-player-bottom">
        <div className="music-player-albums" aria-label="Escolher álbum">
          {albums.map((item, index) => (
            <button
              key={item.url}
              type="button"
              className={index === albumIndex ? 'is-active' : ''}
              onClick={() => changeAlbum(index)}
              disabled={!ready}
              aria-pressed={index === albumIndex}
              title={item.title}
            >
              <span className="music-player-album-label">{item.label}</span>
            </button>
          ))}
          <span className="sr-only">{album.title}</span>
        </div>

        <div className="music-player-volume" aria-label="Volume do player">
          <button
            type="button"
            className="music-player-mute"
            onClick={toggleMute}
            disabled={!ready}
            aria-label={volume === 0 ? 'Ativar som' : 'Silenciar'}
            title={volume === 0 ? 'Ativar som' : 'Silenciar'}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <Icon
                name={
                  volume === 0
                    ? 'volume-muted'
                    : volume <= 50
                      ? 'volume-low'
                      : 'volume-high'
                }
              />
            </svg>
          </button>
          <input
            type="range"
            min="0"
            max="100"
            step="1"
            value={volume}
            onChange={(event) => {
              const nextVolume = clampVolume(Number(event.target.value))
              if (nextVolume > 0) lastVolumeRef.current = nextVolume
              setVolume(nextVolume)
              widgetRef.current?.setVolume(nextVolume)
            }}
            disabled={!ready}
            aria-label="Volume do player"
            style={{ '--player-volume': `${volume}%` } as React.CSSProperties}
          />
          <span>{volume}%</span>
        </div>
      </div>
    </section>
  )
}
