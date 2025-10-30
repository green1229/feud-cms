// feud-cms/schemaTypes/secretaria.js
export default {
    name: 'secretaria',
    title: 'Secretaría FEUD',
    type: 'document',
    fields: [
        {
            name: 'name',
            title: 'Nombre de la Secretaría',
            type: 'string',
            validation: Rule => Rule.required()
        },
        {
            name: 'icon',
            title: 'Ícono de FontAwesome (Ej: fas fa-handshake)',
            type: 'string',
            validation: Rule => Rule.required()
        },
        {
            name: 'description',
            title: 'Descripción Corta',
            type: 'text',
            rows: 2,
            validation: Rule => Rule.required()
        },
        {
            name: 'members',
            title: 'Miembros',
            type: 'array',
            of: [{
                type: 'object',
                fields: [
                    {name: 'name', title: 'Nombre', type: 'string'},
                    {name: 'title', title: 'Cargo/Rol', type: 'string'}
                ]
            }]
        }
    ]
}