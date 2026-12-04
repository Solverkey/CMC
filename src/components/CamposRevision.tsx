'use client'

import { useState } from 'react'
import { SelectorCatalogo, SelectorInstalacion } from '@/components/Selectores'

type Empresa = { id: string; nombre: string }
type Documento = { id: string; titulo: string; empresaId: string }
type Instalacion = { id: string; nombre: string; empresaId: string }

/** Al revisar un envío, CMC elige la empresa y, dentro de ella, un documento existente o uno nuevo. */
export function CamposRevision({
  empresas,
  documentos,
  instalaciones,
  empresaInicial,
  documentoInicial,
  titulo,
  relacion,
  caducidad,
}: {
  empresas: Empresa[]
  documentos: Documento[]
  instalaciones: Instalacion[]
  empresaInicial: string
  documentoInicial: string
  titulo: string
  relacion: string
  caducidad: string
}) {
  const [empresa, setEmpresa] = useState(empresaInicial)
  const [destino, setDestino] = useState(documentoInicial)
  const docs = documentos.filter((d) => d.empresaId === empresa)
  const inst = instalaciones.filter((i) => i.empresaId === empresa)
  const nuevo = destino === ''

  return (
    <>
      <div className="field">
        <label htmlFor="empresaDestino">Empresa</label>
        <select
          className="input"
          id="empresaDestino"
          name="empresaDestino"
          value={empresa}
          onChange={(e) => {
            setEmpresa(e.target.value)
            setDestino('')
          }}
        >
          {empresas.map((e) => (
            <option key={e.id} value={e.id}>{e.nombre}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="documentoDestino">Documento</label>
        <select className="input" id="documentoDestino" name="documentoDestino" value={destino} onChange={(e) => setDestino(e.target.value)}>
          <option value="">Crear un documento nuevo</option>
          {docs.map((d) => (
            <option key={d.id} value={d.id}>{d.titulo}</option>
          ))}
        </select>
      </div>
      {nuevo ? (
        <div className="field">
          <label htmlFor="categoriaDestino">Instalación del documento nuevo</label>
          <SelectorInstalacion key={empresa} id="categoriaDestino" name="categoriaDestino" empresaId={empresa} instalaciones={inst} />
        </div>
      ) : null}
      <div className="row">
        <div className="field" style={{ flex: '1 1 200px' }}>
          <label htmlFor="tituloFinal">Nombre definitivo</label>
          <SelectorCatalogo tipo="documento" etiqueta="Nombre definitivo" id="tituloFinal" name="tituloFinal" valor={titulo} />
        </div>
        <div className="field" style={{ flex: '1 1 160px' }}>
          <label htmlFor="relacionFinal">Tipo de relación</label>
          <SelectorCatalogo tipo="relacion" etiqueta="Tipo de relación" id="relacionFinal" name="relacionFinal" valor={relacion} />
        </div>
      </div>
      <div className="row">
        <div className="field" style={{ flex: '1 1 0' }}><label htmlFor="fechaEmision">Emisión</label><input className="input" id="fechaEmision" name="fechaEmision" type="date" /></div>
        <div className="field" style={{ flex: '1 1 0' }}><label htmlFor="fechaCaducidad">Caducidad</label><input className="input" id="fechaCaducidad" name="fechaCaducidad" type="date" defaultValue={caducidad} /></div>
        <div className="field" style={{ flex: '1 1 0' }}><label htmlFor="fechaAviso">Aviso</label><input className="input" id="fechaAviso" name="fechaAviso" type="date" /></div>
      </div>
      <div className="field"><label htmlFor="motivoRechazo">Motivo, si lo rechaza</label><textarea className="input" id="motivoRechazo" name="motivoRechazo" rows={2} /></div>
    </>
  )
}
