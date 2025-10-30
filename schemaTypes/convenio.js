// feud-cms/schemaTypes/convenio.js
export default {
    name: 'convenio',
    title: 'Convenio / Descuento',
    type: 'document',
    fields: [
        {
            name: 'name',
            title: 'Nombre del Comercio/Empresa',
            type: 'string',
            validation: Rule => Rule.required()
        },
        {
            name: 'category',
            title: 'Categoría (Ej: comida, entretenimiento, servicios)',
            type: 'string',
            options: {
                list: [
                    { title: 'Comida', value: 'comida' },
                    { title: 'Entretenimiento', value: 'entretenimiento' },
                    { title: 'Servicios', value: 'servicios' },
                    { title: 'Educación', value: 'educacion' },
                    // Puedes añadir más categorías aquí
                ],
            },
            validation: Rule => Rule.required()
        },
        {
            name: 'description',
            title: 'Descripción del Descuento (Ej: 20% en consumo total)',
            type: 'string',
            validation: Rule => Rule.required()
        },
        {
            name: 'details',
            title: 'Letra Chica / Restricciones (Ej: Válido solo en efectivo)',
            type: 'string',
        },
        {
            name: 'icon',
            title: 'Ícono de FontAwesome (Ej: fas fa-coffee)',
            type: 'string',
        },
        {
            name: 'logo',
            title: 'Logotipo del Comercio',
            type: 'image',
            options: { hotspot: true },
        }
    ]
}