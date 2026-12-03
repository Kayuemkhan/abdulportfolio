import PropTypes from 'prop-types'

const paths = {
  github: <path d='M12 2.4a9.6 9.6 0 0 0-3.04 18.71c.48.09.66-.21.66-.47v-1.68c-2.69.59-3.26-1.14-3.26-1.14-.44-1.12-1.08-1.42-1.08-1.42-.88-.6.07-.59.07-.59.97.07 1.48 1 1.48 1 .87 1.48 2.27 1.05 2.83.8.09-.63.34-1.06.61-1.3-2.15-.25-4.41-1.08-4.41-4.8 0-1.06.38-1.93 1-2.61-.1-.25-.43-1.24.1-2.58 0 0 .82-.26 2.64 1a9.16 9.16 0 0 1 4.8 0c1.82-1.26 2.64-1 2.64-1 .53 1.34.2 2.33.1 2.58.62.68 1 1.55 1 2.61 0 3.73-2.26 4.55-4.42 4.8.35.3.66.88.66 1.77v2.62c0 .26.18.56.66.47A9.6 9.6 0 0 0 12 2.4Z' fill='currentColor' stroke='none' />,
  linkedin: <><path d='M6.1 9.3v8.2M6.1 6.3v.1' /><path d='M10.4 17.5V9.3m0 3.55c0-2.2 1.2-3.55 3.1-3.55 1.8 0 3.05 1.35 3.05 3.55v4.65M10.4 12.85v-3.55' /></>,
  mail: <><rect x='3.4' y='5.2' width='17.2' height='13.6' rx='1.5' /><path d='m4.2 6.2 7.8 6.1 7.8-6.1' /></>,
  sun: <><circle cx='12' cy='12' r='3.2' /><path d='M12 2.5v2M12 19.5v2M21.5 12h-2M4.5 12h-2M18.72 5.28l-1.42 1.42M6.7 17.3l-1.42 1.42M18.72 18.72 17.3 17.3M6.7 6.7 5.28 5.28' /></>,
  moon: <path d='M19.5 15.1A7.85 7.85 0 0 1 8.9 4.5 7.86 7.86 0 1 0 19.5 15.1Z' />,
  menu: <path d='M4 7h16M4 12h16M4 17h16' />,
  close: <path d='m6 6 12 12M18 6 6 18' />,
  external: <><path d='M13.5 4.5h6v6M19.2 4.8 11 13' /><path d='M17 13.5v4.2A2.3 2.3 0 0 1 14.7 20H6.3A2.3 2.3 0 0 1 4 17.7V9.3A2.3 2.3 0 0 1 6.3 7H10.5' /></>,
  arrowUp: <><path d='m7.5 11 4.5-4.5 4.5 4.5M12 6.8v10.7' /></>,
}

const Icon = ({ name, title }) => (
  <svg aria-hidden={title ? undefined : 'true'} aria-label={title} viewBox='0 0 24 24' role={title ? 'img' : undefined}>
    {paths[name]}
  </svg>
)

Icon.propTypes = {
  name: PropTypes.oneOf(Object.keys(paths)).isRequired,
  title: PropTypes.string,
}

Icon.defaultProps = { title: undefined }

export default Icon
