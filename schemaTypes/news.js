// feud-cms/schemaTypes/news.js
export default {
    name: 'news',
    title: 'Noticia / Evento',
    type: 'document',
    fields: [
        {
            name: 'title',
            title: 'Título de la Noticia',
            type: 'string',
            validation: Rule => Rule.required()
        },
        {
            name: 'shortDesc',
            title: 'Descripción Corta',
            type: 'text',
            rows: 2,
            validation: Rule => Rule.required()
        },
        {
            name: 'fullContent',
            title: 'Contenido Completo',
            type: 'array',
            of: [{type: 'block'}]
        },
        {
            name: 'image',
            title: 'Imagen Principal',
            type: 'image',
            options: { hotspot: true },
            validation: Rule => Rule.required()
        }
    ]
}