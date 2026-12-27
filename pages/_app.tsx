import type { AppProps } from 'next/app'
import { Inter } from 'next/font/google'

import '../styles/global.css'

const inter = Inter({ subsets: ['latin', 'latin-ext'] })

const App = ({ Component, pageProps }: AppProps) => (
  <>
    <style jsx global>{`
      body {
        font-family:
          ${inter.style.fontFamily},
          BlinkMacSystemFont,
          -apple-system,
          Roboto,
          Helvetica,
          Arial,
          sans-serif;
      }
    `}</style>

    <Component {...pageProps} />
  </>
)

export default App
