'use client'

import { useEffect } from 'react'

const apkLinks = [
  {
    label: 'zebracat latest version apk',
    href: 'https://drive.google.com/file/d/19NotKhky9evAYRumiIVoltuK5oXojZ87/view?usp=drive_link',
  },
  {
    label: 'wilyer apk',
    href: 'https://drive.google.com/file/d/1FDXKRymOIGcREI8AxmFDHY-KyBeuxnby/view?usp=drive_link',
  },
]

export function ZapStarContent() {
  useEffect(() => {
    document.body.classList.add('zap-star-route')

    return () => {
      document.body.classList.remove('zap-star-route')
    }
  }, [])

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#090719] px-6">
      <div className="flex flex-col items-center gap-6 text-center">
        {apkLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-2xl font-bold text-violet-500 underline underline-offset-4 transition-colors hover:text-violet-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-4 focus-visible:ring-offset-[#090719]"
          >
            {link.label}
          </a>
        ))}
      </div>
    </div>
  )
}
