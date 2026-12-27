import { ReactNode } from 'react'

/** The <h1> of project pages. Set `hasOwnHeading` on <Page> when using it. */
const ProjectHeading = ({ children }: { children: ReactNode }) => (
  <h1>
    {children}

    <style jsx>{`
      h1 {
        text-transform: uppercase;
        font-size: 16px;
        font-weight: 600;
        border-bottom: 3px solid black;
        padding-bottom: 8px;
        margin: 0.83em 0 16px;
      }
    `}</style>
  </h1>
)

export default ProjectHeading
