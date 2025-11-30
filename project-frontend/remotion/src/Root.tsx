import { Composition } from 'remotion'
import RealEstateShowcase from './RealEstateShowcase'

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="RealEstateShowcase"
        component={RealEstateShowcase}
        durationInFrames={270} // 9 seconds at 30fps
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  )
}