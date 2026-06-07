import {type FunctionComponent, type PropsWithChildren} from 'react'
import type { Metadata } from "next"
import "./globals.css"

import {getSessionProfileFromCookie} from '@/lib/sessionUtils'
import Navbar from '@/components/navbar'



export const metadata: Metadata = {
  title: "Napoleonic Nations",
  description: "Explore the major and minor powers of the Napoleonic Wars",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}



const RootLayout: FunctionComponent<PropsWithChildren> = async ({children}) => {

  const profile = await getSessionProfileFromCookie()

  return (
    <html lang="en">
    <body className="font-sans antialiased">
    <Navbar profile={profile}/>
      {children}
    </body>
    </html>
  )
}

export default RootLayout