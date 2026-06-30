import type { Metadata } from 'next'
import { ZapStarContent } from './ZapStarContent'

export const metadata: Metadata = {
  title: 'Zap Star',
  description: 'Zap Star APK download links.',
}

export default function ZapStarPage() {
  return <ZapStarContent />
}
