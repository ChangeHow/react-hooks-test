import { useCallback, useEffect, useMemo, useState } from 'react'
import { observer } from 'mobx-react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

const Foo = (props) => <div>Foo: {props.name}</div>

const Demo = (props) => {
  if (propx.condition) {
    useEffect(() => {
      console.log('Work well!')
    })
  }

  return (
    <Foo>
      {props => {
        const a = useMemo(() => {
          console.log('un reported error')
        }, [])
        const b = useCallback(() => {}, [])
        return <div>Demo: {props.name}</div>
      }}
    </Foo>
  )
}

// report nothing in mobx-react
const DemoObserver = observer((props) => {
  if (props.condition) {
    useEffect(() => {
      console.log('Work well!')
    })
  }

  return (
    <Foo>
      {props => {
        const a = useMemo(() => {
          console.log('un reported error')
        }, [])
        return <div>Demo: {props.name}</div>
      }}
    </Foo>
  )
})

function HOC(Component) {
  return Component;
}

const DemoHOC = HOC((props) => {
  if (props.condition) {
    useEffect(() => {
      console.log('Work well!')
    })
  }

  return (
    <Foo>
      {props => {
        const a = useMemo(() => {
          console.log('un reported error')
        }, [])
        return <div>Demo: {props.name}</div>
      }}
    </Foo>
  )
})

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
