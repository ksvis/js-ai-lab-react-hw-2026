export function MenteeCardBase({
  name,
  headline,
  bio,
  skills = [],
  avatarUrl,
  status,
  email,
  onConnect,
  classNames = {},
  ...articleProps
}) {
  const safeSkills = Array.isArray(skills) ? skills : []

  return (
    <article className={classNames.card ?? ''} {...articleProps}>
      <header className={classNames.header ?? ''}>
        <img
          className={classNames.avatar ?? ''}
          src={avatarUrl}
          width={48}
          height={48}
          alt={name ? `${name} avatar` : 'Mentee avatar'}
          loading="lazy"
        />

        <div className={classNames.identity ?? ''}>
          <h3 className={classNames.name ?? ''}>{name}</h3>
          <p className={classNames.headline ?? ''}>{headline}</p>
        </div>

        <span className={classNames.status ?? ''}>{status}</span>
      </header>

      <p className={classNames.bio ?? ''}>{bio}</p>

      <ul className={classNames.skills ?? ''}>
        {safeSkills.map((skill) => (
          <li key={String(skill)} className={classNames.skill ?? ''}>
            {skill}
          </li>
        ))}
      </ul>

      <footer className={classNames.actions ?? ''}>
        <button
          type="button"
          className={classNames.primaryButton ?? ''}
          onClick={() => onConnect?.()}
        >
          Connect
        </button>

        <a
          className={classNames.secondaryLink ?? ''}
          href={email ? `mailto:${email}` : undefined}
          aria-disabled={email ? undefined : 'true'}
          onClick={(e) => {
            if (!email) e.preventDefault()
          }}
        >
          Email
        </a>
      </footer>
    </article>
  )
}
