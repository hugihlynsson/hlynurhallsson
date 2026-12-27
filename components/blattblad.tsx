import type { Issue } from '../content/types'
import Picture from './picture'

const BlattBlad = ({ cover, version, time, contributors }: Issue) => (
  <article>
    {cover && <Picture image={cover} alt={`BlattBlað ${version}`} />}

    <h2>
      {!cover && 'Blatt Blað '}
      {version} {time}
    </h2>

    <ul>
      {contributors.map((contributor, index) => (
        <li key={index}>
          {typeof contributor === 'string' ? (
            contributor
          ) : (
            <>
              {contributor.name} <em>{contributor.note}</em>
            </>
          )}
        </li>
      ))}
    </ul>

    <style jsx>{`
      h2 {
        font-size: 1em;
        text-transform: uppercase;
      }

      ul {
        padding: 0;
      }
      li {
        display: block;
        margin-right: 1em;
      }

      @media (min-width: 500px) {
        li {
          display: inline-block;
        }
      }
    `}</style>
  </article>
)

export default BlattBlad
