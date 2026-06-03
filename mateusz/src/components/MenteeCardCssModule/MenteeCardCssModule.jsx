import { MenteeCardBase } from '../MenteeCardBase/MenteeCardBase.jsx'
import styles from './MenteeCardCssModule.module.css'

export function MenteeCardCssModule(props) {
  return <MenteeCardBase {...props} classNames={styles} />
}
