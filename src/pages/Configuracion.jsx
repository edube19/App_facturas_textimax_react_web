import { useState } from "react";
import { LUGARES_COMUNES } from "../utils/data";

function Configuracion({ centros, setCentros, rutas, setRutas, reglas, setReglas }) {
  
  // ==================== 1. CENTROS ====================
  const [nombre, setNombre] = useState("");
  const [usuario, setUsuario] = useState("");
  const [aprueba, setAprueba] = useState("");
  const [editandoCentroId, setEditandoCentroId] = useState(null);

  const guardarCentro = (e) => {
    e.preventDefault();
    if (editandoCentroId) {
      setCentros(centros.map(c => c.id === editandoCentroId ? { ...c, nombre: nombre.toUpperCase(), usuario: usuario.toUpperCase(), aprueba: aprueba.toUpperCase() } : c));
      cancelarEdicionCentro();
    } else {
      setCentros([...centros, { id: nombre.toUpperCase(), nombre: nombre.toUpperCase(), usuario: usuario.toUpperCase(), aprueba: aprueba.toUpperCase() }]);
      setNombre(""); setUsuario(""); setAprueba("");
    }
  };
  const iniciarEdicionCentro = (c) => { setEditandoCentroId(c.id); setNombre(c.nombre); setUsuario(c.usuario); setAprueba(c.aprueba); };
  const cancelarEdicionCentro = () => { setEditandoCentroId(null); setNombre(""); setUsuario(""); setAprueba(""); };
  const eliminarCentro = (id) => { if (window.confirm("¿Eliminar?")) setCentros(centros.filter(c => c.id !== id)); };

  // ==================== 2. RUTAS ====================
  const initialFormRuta = { origen: "", destino: "", tipo: "IDA", peaje: 0, ruta: 0, km: 0 };
  const [formRuta, setFormRuta] = useState(initialFormRuta);
  const [editandoRutaId, setEditandoRutaId] = useState(null);

  const handleRutaChange = (e) => setFormRuta({ ...formRuta, [e.target.name]: e.target.value.toUpperCase() });

  const guardarRuta = (e) => {
    e.preventDefault();
    const data = { ...formRuta, peaje: Number(formRuta.peaje), ruta: Number(formRuta.ruta), km: Number(formRuta.km) };
    if (editandoRutaId) {
      setRutas(rutas.map(r => r.id === editandoRutaId ? { ...data, id: editandoRutaId } : r));
      cancelarEdicionRuta();
    } else {
      setRutas([...rutas, { ...data, id: Date.now() }]);
      setFormRuta(initialFormRuta);
    }
  };
  const iniciarEdicionRuta = (r) => { setEditandoRutaId(r.id); setFormRuta(r); };
  const cancelarEdicionRuta = () => { setEditandoRutaId(null); setFormRuta(initialFormRuta); };
  const eliminarRuta = (id) => { if (window.confirm("¿Eliminar regla?")) setRutas(rutas.filter(r => r.id !== id)); };

  // ==================== 3. REGLAS (NUEVO) ====================
  const [nombreRegla, setNombreRegla] = useState("");
  const [descRegla, setDescRegla] = useState("");

  const guardarRegla = (e) => {
    e.preventDefault();
    const nueva = { 
      id: `REGLA_${Date.now()}`, 
      nombre: nombreRegla, 
      descripcion: descRegla, 
      obligatorio: false // Por defecto las nuevas son opcionales
    };
    setReglas([...reglas, nueva]);
    setNombreRegla(""); setDescRegla("");
  };

  const eliminarRegla = (id) => {
    // No permitimos borrar la regla de Centros porque rompe la app
    if(id === 'REGLA_CENTROS') return alert("Esta regla es del sistema y no se puede borrar.");
    if(window.confirm("¿Eliminar definición de regla?")) setReglas(reglas.filter(r => r.id !== id));
  };

  // ==================== RENDER ====================
  return (
    <div className="pb-5">
      <h2 className="mb-4">⚙️ Configuración del Sistema</h2>

      {/* SECCIÓN 1: CENTROS */}
      <div className="card shadow-sm mb-4">
        <div className="card-header bg-primary text-white"><h5>🏢 Centros de Costos</h5></div>
        <div className="card-body row">
          <div className="col-md-8">
            <table className="table table-sm">
                <thead><tr><th>Nombre</th><th>Usuario</th><th>Aprueba</th><th></th></tr></thead>
                <tbody>{centros.map(c => <tr key={c.id}><td>{c.nombre}</td><td>{c.usuario}</td><td>{c.aprueba}</td><td className="text-end"><button onClick={()=>iniciarEdicionCentro(c)} className="btn btn-sm btn-outline-primary me-1">✏️</button><button onClick={()=>eliminarCentro(c.id)} className="btn btn-sm btn-outline-danger">🗑</button></td></tr>)}</tbody>
            </table>
          </div>
          <div className="col-md-4 border-start">
             <h6>{editandoCentroId ? "Editar" : "Nuevo"}</h6>
             <form onSubmit={guardarCentro}>
                <input className="form-control mb-1" placeholder="Nombre" value={nombre} onChange={e=>setNombre(e.target.value)} required/>
                <input className="form-control mb-1" placeholder="Usuario" value={usuario} onChange={e=>setUsuario(e.target.value)} required/>
                <input className="form-control mb-1" placeholder="Aprueba" value={aprueba} onChange={e=>setAprueba(e.target.value)} required/>
                <button className="btn btn-sm btn-primary w-100">{editandoCentroId?"Actualizar":"Guardar"}</button>
             </form>
          </div>
        </div>
      </div>

      {/* SECCIÓN 2: RUTAS */}
      <div className="card shadow-sm mb-4 border-info">
        <div className="card-header bg-info text-white"><h5>🛣️ Rutas Predefinidas</h5></div>
        <div className="card-body">
             <form onSubmit={guardarRuta} className="row g-1 mb-3">
                <div className="col-2"><input placeholder="Origen" className="form-control form-control-sm" name="origen" value={formRuta.origen} onChange={handleRutaChange} list="lugares" required/></div>
                <div className="col-2"><input placeholder="Destino" className="form-control form-control-sm" name="destino" value={formRuta.destino} onChange={handleRutaChange} list="lugares" required/></div>
                <div className="col-2"><select className="form-select form-select-sm" name="tipo" value={formRuta.tipo} onChange={handleRutaChange}><option>IDA</option><option>VUELTA</option><option>IDA Y VUELTA</option></select></div>
                <div className="col-1"><input type="number" placeholder="Peaje" className="form-control form-control-sm" name="peaje" value={formRuta.peaje} onChange={handleRutaChange}/></div>
                <div className="col-1"><input type="number" placeholder="Ruta" className="form-control form-control-sm" name="ruta" value={formRuta.ruta} onChange={handleRutaChange}/></div>
                <div className="col-1"><input type="number" placeholder="KM" className="form-control form-control-sm" name="km" value={formRuta.km} onChange={handleRutaChange}/></div>
                <div className="col-2"><button className="btn btn-success btn-sm w-100">{editandoRutaId?"💾":"➕"}</button></div>
             </form>
             <div className="table-responsive" style={{maxHeight:'200px', overflowY:'auto'}}>
                <table className="table table-sm text-center">
                    <thead><tr><th>Origen</th><th>Destino</th><th>Tipo</th><th>Peaje</th><th>Ruta</th><th>KM</th><th></th></tr></thead>
                    <tbody>{rutas.map(r=><tr key={r.id}><td>{r.origen}</td><td>{r.destino}</td><td>{r.tipo}</td><td>{r.peaje}</td><td>{r.ruta}</td><td>{r.km}</td><td><button onClick={()=>iniciarEdicionRuta(r)} className="btn btn-sm btn-outline-primary me-1">✏️</button><button onClick={()=>eliminarRuta(r.id)} className="btn btn-sm btn-outline-danger">✖</button></td></tr>)}</tbody>
                </table>
             </div>
        </div>
      </div>

      {/* SECCIÓN 3: REGLAS DEL SISTEMA (NUEVO) */}
      <div className="card shadow-sm border-secondary">
        <div className="card-header bg-secondary text-white"><h5>🛠️ Definición de Reglas Disponibles</h5></div>
        <div className="card-body row">
            <div className="col-md-8">
                <p className="small text-muted">Define qué funcionalidades extra pueden activarse al crear facturas.</p>
                <ul className="list-group">
                    {reglas.map(r => (
                        <li key={r.id} className="list-group-item d-flex justify-content-between align-items-center">
                            <div>
                                <strong>{r.nombre}</strong> {r.obligatorio && <span className="badge bg-danger">Obligatorio</span>}
                                <br/><small className="text-muted">{r.descripcion}</small>
                            </div>
                            {!r.obligatorio && (
                                <button onClick={() => eliminarRegla(r.id)} className="btn btn-sm btn-outline-danger border-0">🗑</button>
                            )}
                        </li>
                    ))}
                </ul>
            </div>
            <div className="col-md-4 border-start">
                <h6>+ Nueva Regla</h6>
                <form onSubmit={guardarRegla}>
                    <input className="form-control mb-2" placeholder="Nombre Regla" value={nombreRegla} onChange={e=>setNombreRegla(e.target.value)} required />
                    <input className="form-control mb-2" placeholder="Descripción breve" value={descRegla} onChange={e=>setDescRegla(e.target.value)} required />
                    <button className="btn btn-secondary btn-sm w-100">Agregar Definición</button>
                </form>
            </div>
        </div>
      </div>

      <datalist id="lugares">{LUGARES_COMUNES.map(l=><option key={l} value={l}/>)}</datalist>
    </div>
  );
}
export default Configuracion;