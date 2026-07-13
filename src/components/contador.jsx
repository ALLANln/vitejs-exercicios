import { useState } from 'react';

function Contador() {
  const [numero, setNumero] = useState(0);

  function incrementar() {
    setNumero(numero + 1);
  }

  return (
    <div>
      <p>{numero}</p>
      <button onClick={incrementar}>+1</button>
    </div>
  );
}

export default Contador;