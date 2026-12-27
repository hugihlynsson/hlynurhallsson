import { ReactNode } from 'react'

const ProjectHeading = ({ children }: { children: ReactNode }) => (
  <h2>
    {children}

    <style jsx>{`
      h2 {
        text-transform: uppercase;
        font-size: 16px;
        font-weight: 600;
        border-bottom: 3px solid black;
        padding-bottom: 8px;
        margin-bottom: 16px;
      }
    `}</style>
  </h2>
)

export default ProjectHeading
