import { useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Configuracion from './pages/Configuracion';
import NuevaFactura from './pages/NuevaFactura';
// Importamos REGLAS_INICIALES
import { CENTROS_INICIALES, RUTAS_INICIALES, REGLAS_INICIALES } from './utils/data'; 

function App() {
  const [centros, setCentros] = useState(CENTROS_INICIALES);
  const [rutas, setRutas] = useState(RUTAS_INICIALES);
  
  // ESTADO 3: Reglas del Sistema
  const [reglas, setReglas] = useState(REGLAS_INICIALES);

  return (
    <BrowserRouter>
      <nav className="navbar navbar-dark bg-dark mb-4">
        <div className="container">
          <Link className="navbar-brand" to="/">Sistema Facturas v3</Link>
          <div>
            <Link className="btn btn-outline-light me-2" to="/">Dashboard</Link>
            <Link className="btn btn-outline-info" to="/config">Configuración ⚙️</Link>
          </div>
        </div>
      </nav>

      <div className="container">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          
          {/* Pasamos 'reglas' a NuevaFactura */}
          <Route path="/nueva" element={<NuevaFactura centros={centros} rutas={rutas} reglas={reglas} />} />
          
          {/* Pasamos 'reglas' y 'setReglas' a Configuración */}
          <Route 
            path="/config" 
            element={
              <Configuracion 
                centros={centros} setCentros={setCentros} 
                rutas={rutas} setRutas={setRutas}
                reglas={reglas} setReglas={setReglas}
              />
            } 
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;