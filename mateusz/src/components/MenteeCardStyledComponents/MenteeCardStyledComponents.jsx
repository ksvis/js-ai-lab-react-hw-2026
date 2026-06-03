import { createGlobalStyle } from 'styled-components'
import { MenteeCardBase } from '../MenteeCardBase/MenteeCardBase.jsx'

const classNames = {
  card: 'mc-sc-card',
  header: 'mc-sc-header',
  avatar: 'mc-sc-avatar',
  identity: 'mc-sc-identity',
  name: 'mc-sc-name',
  headline: 'mc-sc-headline',
  status: 'mc-sc-status',
  bio: 'mc-sc-bio',
  skills: 'mc-sc-skills',
  skill: 'mc-sc-skill',
  actions: 'mc-sc-actions',
  primaryButton: 'mc-sc-primaryButton',
  secondaryLink: 'mc-sc-secondaryLink',
}

const MenteeCardStyles = createGlobalStyle`
  .mc-sc-card {
    width: 340px;
    max-width: 100%;
    text-align: left;
    background: var(--bg);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 16px;
    box-shadow: var(--shadow);
    display: flex;
    flex-direction: column;
    gap: 12px;
    box-sizing: border-box;
  }

  .mc-sc-header {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .mc-sc-avatar {
    width: 48px;
    height: 48px;
    border-radius: 999px;
    object-fit: cover;
    border: 1px solid var(--border);
    background: var(--code-bg);
    flex: 0 0 auto;
  }

  .mc-sc-identity {
    min-width: 0;
    flex: 1 1 auto;
  }

  .mc-sc-name {
    margin: 0;
    font-size: 18px;
    line-height: 1.2;
    font-weight: 600;
    font-family: var(--heading);
    color: var(--text-h);
  }

  .mc-sc-headline {
    margin: 2px 0 0;
    font-size: 14px;
    color: var(--text);
  }

  .mc-sc-status {
    margin-left: auto;
    font-size: 12px;
    color: var(--accent);
    background: var(--accent-bg);
    border: 1px solid var(--accent-border);
    padding: 4px 8px;
    border-radius: 999px;
    white-space: nowrap;
  }

  .mc-sc-bio {
    margin: 0;
    color: var(--text);
    font-size: 15px;
  }

  .mc-sc-skills {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  .mc-sc-skill {
    font-size: 12px;
    color: var(--text-h);
    background: var(--social-bg);
    border: 1px solid var(--border);
    padding: 4px 8px;
    border-radius: 999px;
  }

  .mc-sc-actions {
    display: flex;
    gap: 10px;
  }

  .mc-sc-primaryButton {
    flex: 1 1 0;
    font-family: var(--mono);
    font-size: 16px;
    padding: 8px 12px;
    border-radius: 10px;
    color: var(--accent);
    background: var(--accent-bg);
    border: 2px solid transparent;
    cursor: pointer;
  }

  .mc-sc-primaryButton:hover {
    border-color: var(--accent-border);
  }

  .mc-sc-primaryButton:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }

  .mc-sc-secondaryLink {
    flex: 1 1 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-family: var(--mono);
    font-size: 16px;
    padding: 8px 12px;
    border-radius: 10px;
    color: var(--text-h);
    border: 1px solid var(--border);
    text-decoration: none;
    box-sizing: border-box;
  }

  .mc-sc-secondaryLink:hover {
    box-shadow: var(--shadow);
  }

  .mc-sc-secondaryLink:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }

  .mc-sc-secondaryLink[aria-disabled='true'] {
    opacity: 0.55;
    cursor: not-allowed;
  }
`

export function MenteeCardStyledComponents(props) {
  return (
    <>
      <MenteeCardStyles />
      <MenteeCardBase {...props} classNames={classNames} />
    </>
  )
}
