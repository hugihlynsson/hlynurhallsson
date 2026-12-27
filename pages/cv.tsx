import { GetStaticProps } from 'next'

import Page from '../components/page'
import { cv } from '../content/cv'
import type { CVSection } from '../content/types'

const CVList = ({ entries, note }: Omit<CVSection, 'title'>) => (
  <div className="cv-list">
    {note && <p className="cv-note">{note}</p>}
    {entries.map(({ year, items }, i) => (
      <div key={i} className="cv-row">
        <div className="cv-year">{year}</div>
        <div className="cv-items">
          {items.map((item, j) => (
            <p key={j} className="cv-item">
              {item}
            </p>
          ))}
        </div>
      </div>
    ))}
    <style jsx>{`
      .cv-list {
        margin-top: 8px;
      }
      .cv-note {
        margin: 0 0 8px;
        font-style: italic;
      }
      .cv-row {
        display: flex;
        gap: 16px;
        padding: 4px 0;
      }
      .cv-year {
        flex-shrink: 0;
        width: 106px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
      }
      .cv-items {
        flex: 1;
        min-width: 0;
      }
      .cv-item {
        margin: 0;
      }
      .cv-item + .cv-item {
        margin-top: 2px;
      }
      @media (max-width: 560px) {
        .cv-row {
          flex-direction: column;
          gap: 2px;
          padding: 8px 0;
        }
        .cv-year {
          width: auto;
        }
      }
    `}</style>
  </div>
)

interface Props {
  sections: CVSection[]
}

export const getStaticProps: GetStaticProps<Props> = () => ({
  props: { sections: cv },
})

const CV = ({ sections }: Props) => (
  <Page
    path="/cv"
    title="CV"
    description="Biography, exhibitions, performances, publications and bibliography of the visual artist Hlynur Hallsson."
  >
    {sections.map(({ title, ...section }) => (
      <section key={title}>
        <h2>{title}</h2>
        <CVList {...section} />
      </section>
    ))}

    <section>
      <h2>Slóðir - Links - Links</h2>
      <p>
        <a href="http://hlynur.is/" target="_blank" rel="noreferrer">
          hlynur.is
        </a>
        <br />
        <a href="http://www.hallsson.de/" target="_blank" rel="noreferrer">
          hallsson.de
        </a>
        <br />
        <a href="http://www.kuckei-kuckei.de/" target="_blank" rel="noreferrer">
          kuckei-kuckei.de
        </a>
      </p>
    </section>

    <style jsx>{`
      section {
        margin-bottom: 32px;
      }

      h2 {
        font-size: 16px;
        font-weight: 600;
        padding-bottom: 8px;
        border-bottom: 3px solid black;
      }
    `}</style>
  </Page>
)

export default CV
