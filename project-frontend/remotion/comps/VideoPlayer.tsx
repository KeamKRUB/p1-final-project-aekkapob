'use client'

import { useState, useRef } from 'react'
import { Player } from '@remotion/player'
import { Box, Button, useTheme, alpha } from '@mui/material'
import PlayArrowIcon from '@mui/icons-material/PlayArrow'
import PauseIcon from '@mui/icons-material/Pause'
import FullscreenIcon from '@mui/icons-material/Fullscreen'

export default function VideoPlayer() {
  const theme = useTheme()
  const [isPlaying, setIsPlaying] = useState(false)
  const playerRef = useRef<any>(null)

  const handlePlayPause = () => {
    if (playerRef.current) {
      if (isPlaying) {
        playerRef.current.pause()
      } else {
        playerRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const handleFullscreen = () => {
    if (playerRef.current) {
      playerRef.current.requestFullscreen()
    }
  }

  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        maxWidth: 1200,
        mx: 'auto',
        borderRadius: 4,
        overflow: 'hidden',
        boxShadow: '0 30px 80px rgba(26, 26, 26, 0.12)',
      }}
    >
      <Player
        ref={playerRef}
        component={require('../src/RealEstateShowcase').default}
        durationInFrames={270}
        compositionWidth={1920}
        compositionHeight={1080}
        fps={30}
        style={{
          width: '100%',
          aspectRatio: '16/9',
        }}
        autoPlay={false}
        loop={true}
        controls={false}
      />

      {/* Custom controls overlay */}
      <Box
        sx={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          background: `linear-gradient(180deg, transparent 0%, ${alpha(
            theme.palette.primary.main,
            0.8
          )} 100%)`,
          p: 3,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 2,
        }}
      >
        <Button
          onClick={handlePlayPause}
          variant="contained"
          sx={{
            minWidth: 'auto',
            width: 56,
            height: 56,
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.9)',
            color: theme.palette.primary.main,
            '&:hover': {
              background: 'white',
              transform: 'scale(1.1)',
            },
          }}
        >
          {isPlaying ? <PauseIcon /> : <PlayArrowIcon />}
        </Button>

        <Button
          onClick={handleFullscreen}
          variant="outlined"
          sx={{
            minWidth: 'auto',
            width: 48,
            height: 48,
            borderRadius: '50%',
            borderColor: 'rgba(255, 255, 255, 0.6)',
            color: 'white',
            '&:hover': {
              borderColor: 'white',
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
            },
          }}
        >
          <FullscreenIcon />
        </Button>
      </Box>

      {/* Play button overlay when paused */}
      {!isPlaying && (
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        >
          <Button
            onClick={handlePlayPause}
            variant="contained"
            sx={{
              minWidth: 'auto',
              width: 80,
              height: 80,
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.95)',
              color: theme.palette.primary.main,
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
              '&:hover': {
                background: 'white',
                transform: 'scale(1.1)',
                boxShadow: '0 12px 40px rgba(0, 0, 0, 0.3)',
              },
            }}
          >
            <PlayArrowIcon sx={{ fontSize: 40 }} />
          </Button>
        </Box>
      )}
    </Box>
  )
}