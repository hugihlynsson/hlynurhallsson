import type { AppProps } from 'next/app'
import { Inter } from 'next/font/google'

import '../styles/global.css'

// Only preloads latin, which covers Icelandic and German. Browsers still fetch
// the other subsets if a page uses a character from them.
const inter = Inter({ subsets: ['latin'] })

const App = ({ Component, pageProps }: AppProps) => (
  <>
    <style jsx global>{`
      body {
        font-family:
          ${inter.style.fontFamily}, BlinkMacSystemFont, -apple-system, Roboto,
          Helvetica, Arial, sans-serif;
      }
    `}</style>

    <Component {...pageProps} />
  </>
)

export default App
