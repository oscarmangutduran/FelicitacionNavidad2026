import { useEffect, useImperativeHandle, useRef, forwardRef } from 'react'

const VIDEO_ID = 'aAkMkVFwAoo'

/**
 * Hidden inline YouTube IFrame API player for background carol playback.
 * Exposes play(), pauseAndReset(), and setMuted(boolean) via ref.
 */
const YouTubePlayer = forwardRef(function YouTubePlayer({ muted }, ref) {
  const containerRef = useRef(null)
  const playerRef = useRef(null)
  const readyRef = useRef(false)
  const pendingPlayRef = useRef(false)
  const mutedRef = useRef(muted)

  useEffect(() => {
    let isMounted = true

    const initPlayer = () => {
      if (!isMounted || !containerRef.current || !window.YT?.Player) return

      playerRef.current = new window.YT.Player(containerRef.current, {
        videoId: VIDEO_ID,
        width: '1',
        height: '1',
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          loop: 1,
          playlist: VIDEO_ID,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
        },
        events: {
          onReady: (event) => {
            readyRef.current = true
            if (mutedRef.current) {
              event.target.mute()
            } else {
              event.target.unMute()
            }
            if (pendingPlayRef.current) {
              pendingPlayRef.current = false
              event.target.playVideo()
            }
          },
        },
      })
    }

    if (window.YT?.Player) {
      initPlayer()
    } else {
      const prevCallback = window.onYouTubeIframeAPIReady
      window.onYouTubeIframeAPIReady = () => {
        if (typeof prevCallback === 'function') prevCallback()
        initPlayer()
      }

      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const tag = document.createElement('script')
        tag.src = 'https://www.youtube.com/iframe_api'
        tag.async = true
        document.body.appendChild(tag)
      }
    }

    return () => {
      isMounted = false
      if (playerRef.current?.destroy) {
        playerRef.current.destroy()
      }
    }
  }, [])

  useEffect(() => {
    mutedRef.current = muted
    if (!readyRef.current || !playerRef.current) return
    if (muted) {
      playerRef.current.mute()
    } else {
      playerRef.current.unMute()
    }
  }, [muted])

  useImperativeHandle(ref, () => ({
    play() {
      if (readyRef.current && playerRef.current) {
        if (mutedRef.current) {
          playerRef.current.mute()
        } else {
          playerRef.current.unMute()
        }
        playerRef.current.playVideo()
      } else {
        pendingPlayRef.current = true
      }
    },
    pauseAndReset() {
      pendingPlayRef.current = false
      if (readyRef.current && playerRef.current) {
        playerRef.current.pauseVideo()
        playerRef.current.seekTo(0, true)
      }
    },
  }))

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        width: '1px',
        height: '1px',
        opacity: 0.001,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    >
      <div ref={containerRef} />
    </div>
  )
})

export default YouTubePlayer
