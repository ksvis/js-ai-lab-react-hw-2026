import heroImg from './assets/hero.png'
import './App.css'
import { MenteeCardCssModule } from './components/MenteeCardCssModule/MenteeCardCssModule.jsx'
import { MenteeCardStyledComponents } from './components/MenteeCardStyledComponents/MenteeCardStyledComponents.jsx'
import { MenteeCardTailwind } from './components/MenteeCardTailwind/MenteeCardTailwind.jsx'

function App() {
  const menteeProps = {
    name: 'Maya Chen',
    headline: 'Frontend mentee • React + Vite',
    status: 'Actively learning',
    bio: 'Looking for feedback on component architecture, accessibility, and writing clean CSS across different styling approaches.',
    skills: ['React', 'CSS', 'A11y', 'Testing', 'Vite'],
    avatarUrl: heroImg,
    email: 'maya.chen@example.com',
  }

  return (
    <main className="page">
      <div className="showcase-grid" aria-label="Mentee card showcase">
        <div className="showcase-col">
          <h2 className="showcase-title">CSS Modules</h2>
          <MenteeCardCssModule {...menteeProps} />
        </div>

        <div className="showcase-col">
          <h2 className="showcase-title">styled-components</h2>
          <MenteeCardStyledComponents {...menteeProps} />
        </div>

        <div className="showcase-col">
          <h2 className="showcase-title">Tailwind CSS</h2>
          <MenteeCardTailwind {...menteeProps} />
        </div>
      </div>
    </main>
  )
}

export default App
