import { MenteeCardBase } from '../MenteeCardBase/MenteeCardBase.jsx'

const classNames = {
  card: 'w-[340px] max-w-full text-left bg-[var(--bg)] border border-[var(--border)] rounded-xl p-4 shadow-[var(--shadow)] flex flex-col gap-3 box-border',
  header: 'flex items-center gap-3',
  avatar:
    'h-12 w-12 rounded-full object-cover border border-[var(--border)] bg-[var(--code-bg)] flex-none',
  identity: 'min-w-0 flex-1',
  name: 'm-0 text-[18px] leading-[1.2] font-semibold [font-family:var(--heading)] text-[var(--text-h)]',
  headline: 'm-0 mt-[2px] text-[14px] text-[var(--text)]',
  status:
    'ml-auto text-[12px] text-[var(--accent)] bg-[var(--accent-bg)] border border-[var(--accent-border)] px-2 py-1 rounded-full whitespace-nowrap',
  bio: 'm-0 text-[15px] text-[var(--text)]',
  skills: 'm-0 p-0 list-none flex flex-wrap gap-1.5',
  skill:
    'text-[12px] text-[var(--text-h)] bg-[var(--social-bg)] border border-[var(--border)] px-2 py-1 rounded-full',
  actions: 'flex gap-2.5',
  primaryButton:
    'flex-1 font-mono text-[16px] px-3 py-2 rounded-[10px] text-[var(--accent)] bg-[var(--accent-bg)] border-2 border-transparent hover:border-[var(--accent-border)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-2',
  secondaryLink:
    'flex-1 inline-flex items-center justify-center font-mono text-[16px] px-3 py-2 rounded-[10px] text-[var(--text-h)] border border-[var(--border)] no-underline box-border hover:shadow-[var(--shadow)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)] focus-visible:outline-offset-2 aria-[disabled=true]:opacity-55 aria-[disabled=true]:cursor-not-allowed',
}

export function MenteeCardTailwind(props) {
  return <MenteeCardBase {...props} classNames={classNames} />
}
