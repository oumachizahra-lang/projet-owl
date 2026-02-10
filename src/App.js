import React from 'react';
import Owl from './Owl'; // On importe ton composant

function App() {
  return (
    <div style={{ textAlign: 'center' }}>
      <h1>Mes Hiboux</h1>
      
      {/* On utilise le composant plusieurs fois avec des images différentes */}
      <Owl 
        image="brown-owl-tree-branch.jpg" 
        description="Un hibou majestueux." 
      />
      
      <Owl 
        image="brown-owl-tree-branch.jpg" 
        description="Une petite chouette." 
      />
    </div>
  );
}

export default App;