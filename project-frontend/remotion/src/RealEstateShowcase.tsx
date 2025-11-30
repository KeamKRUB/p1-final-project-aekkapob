import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from 'remotion'

const titleText = 'LUXURY REAL ESTATE'
const subtitleText = 'Where Dreams Meet Reality'
const features = [
  'Premium Properties',
  'Prime Locations',
  'Expert Guidance',
  'Smart Investment',
]

export default function RealEstateShowcase() {
  const frame = useCurrentFrame()
  const { fps, durationInFrames } = useVideoConfig()

  // Animation timings
  const titleStart = 0
  const _titleEnd = 60
  const subtitleStart = 30
  const _subtitleEnd = 90
  const featuresStart = 90
  const _featuresEnd = 210
  const ctaStart = 210
  const _ctaEnd = 270

  // Title animation
  const titleOpacity = spring({
    frame: frame - titleStart,
    fps,
    config: { damping: 20 },
  })

  const titleY = spring({
    frame: frame - titleStart,
    fps,
    config: { damping: 30 },
  })

  // Subtitle animation
  const subtitleOpacity = spring({
    frame: frame - subtitleStart,
    fps,
    config: { damping: 20 },
  })

  const subtitleScale = spring({
    frame: frame - subtitleStart,
    fps,
    config: { damping: 25 },
  })

  // Features animations
  const getFeatureAnimation = (index: number) => {
    const startFrame = featuresStart + index * 20
    const progress = spring({
      frame: frame - startFrame,
      fps,
      config: { damping: 20 },
    })

    return {
      opacity: progress,
      x: interpolate(progress, [0, 1], [-100, 0]),
      scale: interpolate(progress, [0, 1], [0.8, 1]),
    }
  }

  // CTA animation
  const ctaOpacity = spring({
    frame: frame - ctaStart,
    fps,
    config: { damping: 20 },
  })

  const ctaScale = spring({
    frame: frame - ctaStart,
    fps,
    config: { damping: 25 },
  })

  // Background gradient animation
  const gradientRotation = interpolate(frame, [0, durationInFrames], [0, 360])

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(${gradientRotation}deg, #1a1a1a 0%, #2d2d2d 25%, #d4af37 50%, #1a1a1a 75%, #2d2d2d 100%)`,
        backgroundSize: '400% 400%',
        animation: 'gradient 15s ease infinite',
      }}
    >
      {/* Animated background elements */}
      <div
        style={{
          position: 'absolute',
          top: '10%',
          left: '10%',
          width: 200,
          height: 200,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(212, 175, 55, 0.1) 0%, transparent 70%)',
          transform: `scale(${1 + Math.sin(frame * 0.05) * 0.2})`,
        }}
      />

      <div
        style={{
          position: 'absolute',
          bottom: '20%',
          right: '15%',
          width: 300,
          height: 300,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255, 255, 255, 0.05) 0%, transparent 70%)',
          transform: `scale(${1 + Math.cos(frame * 0.03) * 0.3})`,
        }}
      />

      {/* Content */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '80px',
        }}
      >
        {/* Title */}
        <div
          style={{
            opacity: titleOpacity,
            transform: `translateY(${interpolate(titleY, [0, 1], [50, 0])}px)`,
            textAlign: 'center',
            marginBottom: '40px',
          }}
        >
          <h1
            style={{
              fontSize: '120px',
              fontWeight: '200',
              color: '#ffffff',
              margin: 0,
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              lineHeight: 1.1,
            }}
          >
            {titleText.split('').map((char, index) => (
              <span
                key={index}
                style={{
                  display: 'inline-block',
                  animation: `fadeInUp 0.8s ${index * 0.1}s ease-out both`,
                }}
              >
                {char}
              </span>
            ))}
          </h1>
        </div>

        {/* Subtitle */}
        <div
          style={{
            opacity: subtitleOpacity,
            transform: `scale(${subtitleScale})`,
            textAlign: 'center',
            marginBottom: '80px',
          }}
        >
          <h2
            style={{
              fontSize: '48px',
              fontWeight: '300',
              color: '#d4af37',
              margin: 0,
              letterSpacing: '0.02em',
            }}
          >
            {subtitleText}
          </h2>
        </div>

        {/* Features */}
        <div style={{ marginBottom: '80px' }}>
          {features.map((feature, index) => {
            const animation = getFeatureAnimation(index)
            return (
              <div
                key={index}
                style={{
                  opacity: animation.opacity,
                  transform: `translateX(${animation.x}px) scale(${animation.scale})`,
                  textAlign: 'center',
                  marginBottom: '30px',
                }}
              >
                <div
                  style={{
                    fontSize: '32px',
                    fontWeight: '400',
                    color: '#ffffff',
                    letterSpacing: '0.02em',
                    padding: '20px 40px',
                    background: 'rgba(255, 255, 255, 0.1)',
                    backdropFilter: 'blur(10px)',
                    borderRadius: '50px',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                  }}
                >
                  {feature}
                </div>
              </div>
            )
          })}
        </div>

        {/* CTA */}
        <div
          style={{
            opacity: ctaOpacity,
            transform: `scale(${ctaScale})`,
            textAlign: 'center',
          }}
        >
          <div
            style={{
              fontSize: '36px',
              fontWeight: '500',
              color: '#ffffff',
              padding: '30px 60px',
              background: 'linear-gradient(135deg, #d4af37 0%, #c49f27 100%)',
              borderRadius: '50px',
              letterSpacing: '0.02em',
              boxShadow: '0 20px 60px rgba(212, 175, 55, 0.3)',
            }}
          >
            Start Your Journey Today
          </div>
        </div>
      </div>

      {/* CSS for animations */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes gradient {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
      `}</style>
    </AbsoluteFill>
  )
}