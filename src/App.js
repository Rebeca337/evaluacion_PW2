import {Routes, Route} from 'react-router-dom'
import Inicio from './pagina/Inicio'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Inicio/>} />
    </Routes>
  );
}

export default App
