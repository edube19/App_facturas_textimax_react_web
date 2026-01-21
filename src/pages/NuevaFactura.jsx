import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { LUGARES_COMUNES, KILOMETRAJE_INICIO } from "../utils/data";

const INITIAL_FORM = {
  n_vale: "", fecha_servicio: new Date().toISOString().split('T')[0],
  hora_inicio: "", hora_final: "", tiempo_espera: "",
  origen: "", destino: "", tipo: "", peaje: 0, ruta: 0, km: 0
};

function NuevaFactura({ centros, rutas, reglas }) {
  const [activeTab, setActiveTab] = useState(centros[0]?.id || "");
  const [facturas, setFacturas] = useState([]);
  const [form, setForm] = useState(INITIAL_FORM);
  const [kmActual, setKmActual] = useState(KILOMETRAJE_INICIO);

  // Reglas activas para la factura actual 
  // Inicializando las reglas activas con todas las que existen por defecto
  const [reglasActivas, setReglasActivas] = useState(reglas.map(r => r.id));

  // Función para prender/apagar reglas
  const toggleRegla = (idRegla) => {
    if (reglasActivas.includes(idRegla)) {
        setReglasActivas(reglasActivas.filter(id => id !== idRegla));
    } else {
        setReglasActivas([...reglasActivas, idRegla]);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    let newValue = type === "checkbox" ? checked : value;
    if (["n_vale", "origen", "destino", "tiempo_espera"].includes(name)) newValue = newValue.toUpperCase();

    setForm(prev => {
      const updated = { ...prev, [name]: newValue };

      // --- LÓGICA CONDICIONAL ---
      // Solo ejecutamos autocompletado si la regla 'REGLA_RUTAS' está ACTIVA
      if (reglasActivas.includes('REGLA_RUTAS')) {
          if (name === "origen" || name === "destino" || name === "tipo") {
            const match = rutas.find(r => 
              r.origen === updated.origen && r.destino === updated.destino && r.tipo === updated.tipo
            );
            if (match) {
                updated.peaje = match.peaje; updated.ruta = match.ruta; updated.km = match.km;
            }
          }
      }
      return updated;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const centroInfo = centros.find(c => c.id === activeTab);
    const nuevaFila = {
      ...form, id: Date.now(),
      centro: centroInfo.nombre, usuario: centroInfo.usuario, aprueba: centroInfo.aprueba,
      km_origen_calculado: kmActual, km_final_calculado: kmActual + Number(form.km)
    };
    setFacturas([...facturas, nuevaFila]);
    setKmActual(prev => prev + Number(form.km));
    setForm({ ...INITIAL_FORM, fecha_servicio: form.fecha_servicio });
  };

  const eliminarFila = (id) => setFacturas(facturas.filter(f => f.id !== id));

  return (
    <div className="pb-5">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>🧾 Registro de Facturas</h2>
        <div className="text-end">
          <span className="badge bg-warning text-dark me-2">
            KM Actual: {kmActual.toFixed(1)}
          </span>
          <Link to="/" className="btn btn-outline-secondary btn-sm">
            Volver
          </Link>
        </div>
      </div>

      <ul className="nav nav-tabs mb-3">
        {centros.map((c) => (
          <li className="nav-item" key={c.id}>
            <button
              className={`nav-link ${
                activeTab === c.id ? "active fw-bold" : ""
              }`}
              onClick={() => setActiveTab(c.id)}
            >
              {c.nombre}
            </button>
          </li>
        ))}
      </ul>

      <div className="card p-4 shadow-sm mb-4 border-top-0">
        {/* CABECERA: Info del Centro + SELECTOR DE REGLAS */}
        <div className="d-flex justify-content-between align-items-start mb-3 border-bottom pb-2">
          <div>
            <h5 className="text-primary mb-0">
              Ingreso: <strong>{activeTab}</strong>
            </h5>
            <small className="text-muted">
              Responsable: {centros.find((c) => c.id === activeTab)?.usuario}
            </small>
          </div>

          {/* PANEL DE REGLAS */}
          <div className="bg-light p-2 rounded border">
            <small className="d-block fw-bold text-muted mb-1">
              Reglas Aplicadas:
            </small>
            <div className="d-flex gap-3">
              {reglas.map((r) => (
                <div className="form-check form-switch" key={r.id}>
                  <input
                    className="form-check-input"
                    type="checkbox"
                    checked={reglasActivas.includes(r.id)}
                    onChange={() => toggleRegla(r.id)}
                    disabled={r.obligatorio} // Bloquea si es obligatoria (Centros)
                  />
                  <label className="form-check-label small">{r.nombre}</label>
                </div>
              ))}
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          {/* El resto del formulario es igual... */}
          <div className="row g-3">
            <div className="col-md-2">
              <label className="form-label">N° Vale</label>
              <input
                type="text"
                className="form-control"
                name="n_vale"
                value={form.n_vale}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-2">
              <label className="form-label">Fecha</label>
              <input
                type="date"
                className="form-control"
                name="fecha_servicio"
                value={form.fecha_servicio}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-2">
              <label className="form-label">Hora Inicio</label>
              <input
                type="time"
                className="form-control"
                name="hora_inicio"
                value={form.hora_inicio}
                onChange={handleChange}
              />
            </div>
            <div className="col-md-2">
              <label className="form-label">Hora Final</label>
              <input
                type="time"
                className="form-control"
                name="hora_final"
                value={form.hora_final}
                onChange={handleChange}
              />
            </div>
            <div className="col-md-2">
              <label className="form-label">T. Espera</label>
              <input
                type="text"
                className="form-control"
                name="tiempo_espera"
                value={form.tiempo_espera}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-3">
              <label className="form-label">Origen</label>
              <input
                list="listaLugares"
                className="form-control"
                name="origen"
                value={form.origen}
                onChange={handleChange}
              />
            </div>
            <div className="col-md-3">
              <label className="form-label">Destino</label>
              <input
                list="listaLugares"
                className="form-control"
                name="destino"
                value={form.destino}
                onChange={handleChange}
              />
            </div>
            <div className="col-md-2">
              <label className="form-label">Tipo</label>
              <select
                className="form-select"
                name="tipo"
                value={form.tipo}
                onChange={handleChange}
                required
              >
                <option value="">Select...</option>
                <option value="IDA">IDA</option>
                <option value="VUELTA">VUELTA</option>
                <option value="IDA Y VUELTA">IDA Y VUELTA</option>
              </select>
            </div>

            <div className="col-md-2">
              <label className="form-label">Peaje (S/)</label>
              <input
                type="number"
                step="0.1"
                className="form-control"
                name="peaje"
                value={form.peaje}
                onChange={handleChange}
              />
            </div>
            <div className="col-md-2">
              <label className="form-label">Ruta (S/)</label>
              <input
                type="number"
                step="0.1"
                className="form-control"
                name="ruta"
                value={form.ruta}
                onChange={handleChange}
              />
            </div>
            <div className="col-md-2">
              <label className="form-label fw-bold text-success">
                KM Recorrido
              </label>
              <input
                type="number"
                step="0.1"
                className="form-control border-success"
                name="km"
                value={form.km}
                onChange={handleChange}
              />
            </div>

            <div className="col-12 text-end mt-3">
              <button type="submit" className="btn btn-primary px-5">
                ➕ Agregar
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Tabla Resumen (Simplificada para el ejemplo) */}
      <div className="card shadow-sm">
        <div className="card-header bg-dark text-white">
          Facturas Registradas ({facturas.length})
        </div>
        <div className="table-responsive">
          <table className="table table-striped mb-0 text-center">
            <thead>
              <tr>
                <th>Centro</th>
                <th>Vale</th>
                <th>Ruta</th>
                <th>Total</th>
                <th>Acción</th>
              </tr>
            </thead>
            <tbody>
              {facturas.map((f) => (
                <tr key={f.id}>
                  <td>{f.centro}</td>
                  <td>{f.n_vale}</td>
                  <td>
                    {f.origen}-{f.destino}
                  </td>
                  <td>S/ {(Number(f.peaje) + Number(f.ruta)).toFixed(2)}</td>
                  <td>
                    <button
                      onClick={() => eliminarFila(f.id)}
                      className="btn btn-sm btn-danger"
                    >
                      X
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <datalist id="listaLugares">
        {LUGARES_COMUNES.map((l) => (
          <option key={l} value={l} />
        ))}
      </datalist>
    </div>
  );
}

export default NuevaFactura;