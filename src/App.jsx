import React from 'react'
import Sidebar from './components/sidebar'
import Topbar from './components/topbar'

const App = () => {
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1">
        <Topbar />
      </div>
    </div>
  )
}

export default App
