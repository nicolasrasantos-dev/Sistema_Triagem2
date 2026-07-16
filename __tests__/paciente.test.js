const Paciente = require('../models/paciente')

describe('Teste unitário do sistema de triagem de pacientes', ()=>{
    test('Teste do cálculo do IMC do Ronaldo', ()=>{
        const paciente = new Paciente('Ronaldo',95,1.80,90,110,'M')
        expect(paciente.calcularIMC()).toBeCloseTo(29.32,2)
    })
    test('Teste de classificação de IMC do Ronaldo',()=>{
        const paciente = new Paciente('Ronaldo',95,1.80,90,110,'M')
        expect(paciente.classificarIMC()).toBe('Sobrepeso')
    })
    test('Teste de cálculo do RCQ do Ronaldo', ()=>{
        const paciente = new Paciente('Ronaldo',95,1.80,90,110,'M')
        expect(paciente.calcularRCQ()).toBeCloseTo(0.82,2)
    })
    test('Teste de classificação do RCQ do Ronaldo', ()=>{
        const paciente = new Paciente('Ronaldo',95,1.80,90,110,'M')
        expect(paciente.classificarRQC()).toBe('Risco Baixo')
    })
})