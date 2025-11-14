// =======================================================================
// 1. VALIDACIÓN DE TIEMPO (SECUENCIAL e ITERATIVA)
// =======================================================================
function validarPlanTiempo() {
    // --- ESTRUCTURA SECUENCIAL (Obtener entrada) ---
    const duracionClase = parseFloat(document.getElementById('duracion-clase').value) || 0;
    const actividadesInputs = document.querySelectorAll('.duracion-actividad');
    
    let tiempoTotalActividades = 0; // Inicializamos el acumulador
    const resultadoBox = document.getElementById('resultado-tiempo');
    
    // 1. Limpiar clases de estado anteriores
    resultadoBox.className = 'resultado-box status-pending';

    // --- ESTRUCTURA ITERATIVA (Ciclo for para sumar) ---
    // Recorre cada input de actividad y suma su valor.
    for (let i = 0; i < actividadesInputs.length; i++) {
        const tiempoActividad = parseFloat(actividadesInputs[i].value) || 0;

        // ESTRUCTURA SECUENCIAL: Acumulación dentro del ciclo
        tiempoTotalActividades += tiempoActividad;
    }

    // --- ESTRUCTURA SECUENCIAL (Cálculo de diferencia) ---
    const tiempoDiferencia = duracionClase - tiempoTotalActividades;

    // 2. Mostrar resultados intermedios
    document.getElementById('tiempo-suma').textContent = tiempoTotalActividades;
    document.getElementById('tiempo-diferencia').textContent = tiempoDiferencia;

    // --- ESTRUCTURA CONDICIONAL (Evaluación del plan) ---
    const estadoPlanElement = document.getElementById('estado-plan');
    let estadoTexto = '';
    let statusClass = '';

    if (tiempoDiferencia < 0) {
        // Bloque de código si el tiempo PLANIFICADO ES MAYOR al tiempo de clase (¡Error!)
        estadoTexto = `❌ ¡ALERTA DE SOBRECARGA! Se excede por ${Math.abs(tiempoDiferencia)} minutos.`;
        statusClass = 'status-error';
    } else if (tiempoDiferencia <= 5 && tiempoDiferencia >= 0) {
        // Bloque de código si el plan es ÓPTIMO (queda poco tiempo "muerto")
        estadoTexto = `✅ ¡PLAN ÓPTIMO! Quedan solo ${tiempoDiferencia} minutos.`;
        statusClass = 'status-success';
    } else {
        // Bloque de código si queda DEMASIADO tiempo libre (Más de 5 minutos)
        estadoTexto = `🔶 TIEMPO LIBRE. Quedan ${tiempoDiferencia} minutos. Considera una actividad de refuerzo.`;
        statusClass = 'status-alert';
    }
    
    // 3. Aplicar estilos y texto según la condición
    estadoPlanElement.textContent = estadoTexto;
    resultadoBox.classList.add(statusClass);
}

// =======================================================================
// 2. ASIGNACIÓN DE RECURSOS (CONDICIONAL con switch)
// =======================================================================
function asignarRecursos() {
    // --- ESTRUCTURA SECUENCIAL (Obtener entrada del select) ---
    const nivel = document.getElementById('nivel-curso').value;
    const listaRecursosElement = document.getElementById('lista-recursos');
    const justificacionElement = document.getElementById('justificacion-recursos');

    let recursos = [];
    let justificacion = '';
    
    // Limpiar lista anterior
    listaRecursosElement.innerHTML = ''; 

    // --- ESTRUCTURA CONDICIONAL (Switch para asignar recursos) ---
    // Usamos 'switch' para manejar múltiples niveles de manera limpia.
    switch (nivel) {
        case 'inicial':
            recursos = [
                "🖍️ Materiales manipulables y tangibles (bloques, plastilina).",
                "🎶 Canciones y videos cortos educativos.",
                "🖼️ Pizarrón o papelógrafos grandes con imágenes a color."
            ];
            justificacion = "El enfoque debe ser lúdico y altamente visual, priorizando la motricidad fina y gruesa.";
            break;
        case 'media':
            recursos = [
                "💻 Presentaciones multimedia interactivas (Prezi, Genially).",
                "📝 Documentos colaborativos en línea (Google Docs/Sheets).",
                "🎲 Debates guiados y análisis de casos (Fichas y roles)."
            ];
            justificacion = "Se fomenta la colaboración y el pensamiento crítico, utilizando herramientas digitales adecuadas para su edad.";
            break;
        case 'superior':
            recursos = [
                "📊 Análisis de bases de datos y software especializado (e.g., Python, SPSS).",
                "📖 Artículos científicos y papers de investigación.",
                "🗣️ Seminarios, mesas redondas y exposiciones de alto nivel."
            ];
            justificacion = "El foco es la autonomía, la investigación profunda y el manejo de información compleja y especializada.";
            break;
        default:
            recursos = ["Selecciona un nivel de curso válido."];
            justificacion = "Error de selección.";
            break;
    }

    // --- ESTRUCTURA SECUENCIAL (Mostrar la salida) ---
    // Iteramos sobre el array de recursos y los añadimos como elementos <li> al HTML.
    recursos.forEach(recurso => {
        const li = document.createElement('li');
        li.innerHTML = recurso; // Usamos innerHTML para el emoji/decoración
        listaRecursosElement.appendChild(li);
    });
    
    justificacionElement.textContent = justificacion;
}

// Inicializar la función de recursos al cargar la página
window.onload = asignarRecursos;