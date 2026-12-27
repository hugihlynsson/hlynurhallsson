import type { Issue } from '../content/types'
import Picture from './picture'
import styles from './blattblad.module.css'

const BlattBlad = ({ cover, version, time, contributors }: Issue) => (
  <article>
    {cover && <Picture image={cover} alt={`BlattBlað ${version}`} />}

    <h2 className={styles.title}>
      {!cover && 'Blatt Blað '}
      {version} {time}
    </h2>

    <ul className={styles.contributors}>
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
  </article>
)

export default BlattBlad
