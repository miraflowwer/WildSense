import L from 'leaflet'
import landscape from '../../shared/img/corridor.svg'

// The illustration supplies context only. Scenario geometry and distances
// come from the same coordinates as the risk engine.
export function addScenarioMap(map: L.Map) {
  const bounds = L.latLngBounds([10.76, 74.48], [12.76, 78.48])
  map.setMinZoom(9).setMaxZoom(16).setMaxBounds(bounds)
  map.attributionControl.setPrefix(false)
  L.imageOverlay(landscape, bounds, {
    pane: 'tilePane',
    attribution: 'Illustrative map · Simulated data',
  }).addTo(map)

  const observer = new ResizeObserver(() => map.invalidateSize({ pan: false }))
  observer.observe(map.getContainer())
  map.once('unload', () => observer.disconnect())
}
