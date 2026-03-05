import {Routes, Route} from 'react-router-dom'
import MainLayer from './pages/MainLayer'
import HomePage from './pages/HomePage'

function App() {

  return (
    <Routes>
      <Route element={<MainLayer/>}>
        <Route index element={<HomePage/>}></Route>
      </Route>
    </Routes>
  )
}

export default App
