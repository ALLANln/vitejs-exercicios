import Saudacao from './components/saudacao';
import Perfil from './components/perfil';
import Contador from './components/contador';
import Interruptor from './components/interruptor';

function App() {
  return (
    <div>
      <Saudacao />

      <Perfil nome="Allan" />
      <Perfil nome="Jeferson" />

      <Contador />

      <Interruptor />
    </div>
  );
}

export default App;
