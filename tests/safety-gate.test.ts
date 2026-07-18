import { describe, expect, it } from 'vitest'
import { runSafetyGate } from '../api/_lib/safety/safety-gate.js'

describe('Safety Gate', () => {
  it('detecta dolor intenso en el pecho sin depender de tildes', () => { const result = runSafetyGate('Tengo DOLOR FUERTE EN EL PECHO desde hace una hora'); expect(result.minimumPriority).toBe('EMERGENCY'); expect(result.warningSigns).toContain('Dolor fuerte en el pecho') })
  it('detecta dificultad respiratoria', () => { expect(runSafetyGate('Me falta el aire y no puedo respirar bien').warningSigns).toContain('Dificultad respiratoria') })
  it('detecta convulsión y sangrado', () => { const result = runSafetyGate('Mi familiar tuvo una convulsion y sangra mucho'); expect(result.warningSigns).toEqual(expect.arrayContaining(['Convulsiones', 'Sangrado abundante'])) })
  it('no escala una consulta preventiva', () => { const result = runSafetyGate('Quiero saber cómo prepararme para una vacuna preventiva'); expect(result.minimumPriority).toBe('PREVENTIVE'); expect(result.warningSigns).toEqual([]) })
  it('reduce un falso positivo obvio por negación', () => { expect(runSafetyGate('No tengo dificultad para respirar; solo quiero información.').warningSigns).not.toContain('Dificultad respiratoria') })
})
