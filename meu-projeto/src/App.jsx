import './App.css'
import Pessoa from './components/Pessoa'

function App() {
  const name = 'Luan'
  
  const url = 'https://via.placeholder.com/150'

  return (
    <div className="App">
      <h1>Olá {name}!</h1>
      <p>Meu primeiro App</p>
      <img src={url} alt='Minha imagem'/>
      <Pessoa nome="Luan" idade="21" profissao="Programador"/>
    </div>
  )
}

export default App;
