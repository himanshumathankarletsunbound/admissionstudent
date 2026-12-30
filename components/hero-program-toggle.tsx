'use client'

import { useState } from 'react'

type Section = 'university' | 'summer' | 'competition' | 'case-studies'

export function HeroProgramToggle() {
  const [active, setActive] = useState<Section>('university')
  function select(section: Section) {
    setActive(section)
    window.dispatchEvent(new CustomEvent<Section>('admissions-section-change', { detail: section }))
  }
  return <div className="hero-program-toggle" aria-label="Admission result type">
    <button className={active === 'university' ? 'active' : ''} onClick={() => select('university')}>University admits</button>
    <button className={active === 'summer' ? 'active' : ''} onClick={() => select('summer')}>Summer program admits</button>
    <button className={active === 'competition' ? 'active' : ''} onClick={() => select('competition')}>Competition</button>
    <button className={active === 'case-studies' ? 'active' : ''} onClick={() => select('case-studies')}>Case Studies</button>
  </div>
}
