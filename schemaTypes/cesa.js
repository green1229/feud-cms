// feud-cms/schemaTypes/cesa.js
export default {
    name: 'cesa',
    title: 'CESA (Comité Estudiantil)',
    type: 'document',
    fields: [
        {
            name: 'name',
            title: 'Nombre de la Facultad o Escuela (Ej: FADER, FMYN)',
            type: 'string',
            validation: Rule => Rule.required()
        },
        {
            name: 'carrera',
            title: 'Área de Estudio que Representa',
            type: 'string',
        },
        {
            name: 'president',
            title: 'Nombre del Presidente/a del CESA',
            type: 'string',
            validation: Rule => Rule.required()
        }
    ]
}