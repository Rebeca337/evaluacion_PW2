// Ubicación de cada grupo
const UBICACIONES = {
  1: 'Universidad Provincial UPATECO, Salta, Argentina',
  2: 'Plaza 9 de Julio, Salta, Argentina',
}

// Cambiar por 2 para mostrar la Plaza 9 de Julio
const GRUPO = 1

function Mapa() {
  const lugar = UBICACIONES[GRUPO]

  return (
    <iframe
      className="mapa"
      title={`Mapa de ${lugar}`}
      src={`https://www.google.com/maps?q=${encodeURIComponent(lugar)}&z=16&hl=es&output=embed`}
      allowFullScreen
    />
  )
}

export default Mapa
