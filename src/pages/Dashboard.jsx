import { Link } from 'react-router-dom';
//Pantalla de bienvenida
function Dashboard() {
  return (
    <div className="text-center">
      <h1 className="display-4 mb-4">Bienvenido</h1>
      <p className="lead text-muted">Selecciona una opción para comenzar</p>

      <div className="row justify-content-center mt-5">
        
        {/* Tarjeta 1: Crear Nueva */}
        <div className="col-md-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h3 className="card-title">📝 Nueva Factura</h3>
              <p className="card-text">Registrar un nuevo servicio de taxi o transporte.</p>
              <Link to="/nueva" className="btn btn-primary w-100 btn-lg">Ingresar</Link>
            </div>
          </div>
        </div>

        {/* Tarjeta 2: Configuración */}
        <div className="col-md-4">
          <div className="card shadow-sm h-100 border-info">
            <div className="card-body">
              <h3 className="card-title">⚙️ Configuración</h3>
              <p className="card-text">Administrar centros de costos, usuarios y rutas.</p>
              <Link to="/config" className="btn btn-outline-info w-100 btn-lg">Gestionar</Link>
            </div>
          </div>
        </div>

      </div>

      {/* Aquí luego pondremos el visor de "Últimas 4 facturas" */}
      <div className="mt-5 text-start">
        <h4>🕒 Actividad Reciente (Próximamente)</h4>
        <div className="alert alert-light border">No hay facturas recientes.</div>
      </div>
    </div>
  );
}

export default Dashboard;