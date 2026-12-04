import { createContext, useContext } from 'react'
import styles from './Tabs.module.css'

// A compound component: <Tabs> holds the selected value and shares it
// through context, so each <Tabs.Tab> reads it without receiving props
const TabsContext = createContext(null)

export default function Tabs({ value, onChange, label, children }) {
  return (
    <TabsContext value={{ value, onChange }}>
      <div className={styles.tabs} role="group" aria-label={label}>
        {children}
      </div>
    </TabsContext>
  )
}

function Tab({ value, children }) {
  const tabs = useContext(TabsContext)
  const isSelected = tabs.value === value

  return (
    <button
      type="button"
      className={`${styles.tab} ${isSelected ? styles.selected : ''}`}
      aria-pressed={isSelected}
      onClick={() => tabs.onChange(value)}
    >
      {children}
    </button>
  )
}

Tabs.Tab = Tab
