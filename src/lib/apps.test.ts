import { describe, expect, it } from 'vitest'
import { filterApps } from './apps'

const apps = [
  { id: 'a', name: 'Facturación', description: 'Emite y consulta facturas', category: 'contabilidad', keywords: ['iva'] },
  { id: 'b', name: 'Inventario', description: 'Stock por bodega', category: 'operaciones' },
  { id: 'c', name: 'Manual', description: 'Guías de facturación interna', category: 'informacion' },
]

describe('filterApps', () => {
  it('returns everything for an empty query', () => {
    expect(filterApps(apps, '  ', 'all')).toHaveLength(3)
  })

  it('ignores accents and case', () => {
    expect(filterApps(apps, 'FACTURACION', 'all').map((a) => a.id)).toEqual(['a', 'c'])
  })

  it('puts name matches before description matches', () => {
    const ids = filterApps([apps[2], apps[0]], 'facturacion', 'all').map((a) => a.id)
    expect(ids).toEqual(['a', 'c'])
  })

  it('requires every word to match, and also searches keywords', () => {
    expect(filterApps(apps, 'iva factura', 'all').map((a) => a.id)).toEqual(['a'])
    expect(filterApps(apps, 'iva stock', 'all')).toEqual([])
  })

  it('limits results to one category', () => {
    expect(filterApps(apps, '', 'operaciones').map((a) => a.id)).toEqual(['b'])
  })
})
