// feud-cms/schemaTypes/index.js

// 1. Importar TODOS los esquemas individuales
import news from './news.js' 
import secretaria from './secretaria.js'
import cesa from './cesa.js'        // ⬅️ NUEVO
import convenio from './convenio.js'  // ⬅️ NUEVO

// 2. Exportar el array de esquemas
export const schemaTypes = [
    news,
    secretaria,
    cesa,    // ⬅️ REGISTRAR
    convenio // ⬅️ REGISTRAR
]