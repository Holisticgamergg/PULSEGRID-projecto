# Requisitos y Contratos de Métodos — Frontend Móvil (Simulador de Celular)

Este documento define la especificación de los componentes y métodos para la aplicación móvil que actúa como simulador de hardware (reemplazando el ESP32 físico). Permite al usuario manipular los parámetros del sistema en tiempo real a través de controles deslizantes (potenciómetros simulados) y botones de acción.

> [!IMPORTANT]
> **RESTRICCIÓN CRÍTICA DE COMUNICACIÓN Y TIEMPO REAL:**
> Todo cambio de parámetros de simulación (ocupación de hospitales, estados de ambulancia e incidentes) debe ser enviado al backend utilizando **WebSockets nativos** para asegurar una propagación instantánea al panel de control principal.
>
> **Queda excluido el uso de `socket.io` o protocolos de alto overhead** para garantizar una respuesta ultra-rápida ante escenarios realistas de alta saturación y emergencias críticas de hospitales con demandas masivas de red.

> [!IMPORTANT]
> **MODELO DE OCUPACIÓN — NÚMERO DE CAMAS:**
> El control de ocupación hospitalaria en esta app trabaja con **número de camas ocupadas** (entero), no con porcentaje. El slider/potenciómetro va de `0` a `capacidad_total` del hospital seleccionado. El backend calcula el porcentaje automáticamente.

---

## 1. Conexión y Descubrimiento de Recursos

### `ConectarSimulador`
- **Descripción:** Establece la conexión del dispositivo móvil con el backend de simulación. Puede ser una conexión WebSocket o solicitudes HTTP según el flujo seleccionado.
- **Entradas:** Dirección del servidor (IP y puerto configurados manualmente).
- **Salidas:** Estado de la conexión ("Conectado" / "Desconectado").
- **Conectividad:** Se comunica con el Backend mediante `EstablecerCanalNotificaciones` (WebSocket) o peticiones REST.

### `ObtenerListaHospitalesSim`
- **Descripción:** Recupera la lista de todos los hospitales registrados en el sistema para cargarlos en los controles del simulador (desplegables o controles de potenciómetros).
- **Entradas:** Ninguna.
- **Salidas:** Colección de objetos hospital con ID, nombre, `camas_ocupadas` actual y `capacidad_total` (necesario para definir el rango máximo del slider).
- **Conectividad:** Realiza una petición HTTP GET al método del Backend: `CargarRecursosHospital` (`GET /hospitales`).

### `ObtenerListaAmbulanciasSim`
- **Descripción:** Recupera la lista de ambulancias del sistema para permitir simular cambios manuales en sus estados.
- **Entradas:** Ninguna.
- **Salidas:** Colección de objetos ambulancia con ID, código y estado actual.
- **Conectividad:** Realiza una petición HTTP GET al método del Backend: `CargarRecursosAmbulancia` (`GET /ambulancias`).

---

## 2. Métodos de Manipulación de Simulación

### `ModificarOcupacionHospital`
- **Descripción:** Control tipo deslizador (slider/potenciómetro táctil) en la pantalla del celular que permite ajustar el **número de camas ocupadas** de un hospital seleccionado. El slider tiene un rango de `0` a `capacidad_total` del hospital. Al mover el control, se envía inmediatamente la actualización al backend. La UI del celular muestra al usuario algo como: "45 camas ocupadas de 120".
- **Entradas:** ID del hospital (`hospital_id` - int), Número de camas ocupadas (`camas_ocupadas` - int, de 0 a `capacidad_total`).
- **Salidas:** Confirmación de actualización del estado local en el celular.
- **Conectividad:** Envía una actualización en tiempo real por WebSocket (o HTTP PATCH) al método del Backend: `ActualizarOcupacionHospital` (`PATCH /hospitales/{id}/ocupacion`). El backend calcula internamente `ocupacion_pct = (camas_ocupadas / capacidad_total) * 100`, verifica si se excede el umbral y transmite el cambio al Frontend Principal.

### `SimularIncidenteBoton`
- **Descripción:** Botones interactivos en la pantalla del celular correspondientes a diferentes tipos de incidentes (ej: "Simular Choque", "Simular Paro Cardiaco", "Simular Trauma"). Al presionarse, simula un incidente enviando coordenadas relativas a la ciudad configurada.
- **Entradas:** Tipo de incidente (`tipo` - string), descripción mock opcional.
- **Salidas:** Confirmación del envío del incidente.
- **Conectividad:** Envía una petición HTTP POST al método del Backend: `SimularIncidente` (`POST /incidentes/simular`). Esto hará que el backend despache una ambulancia y notifique al Frontend Principal.

### `ModificarEstadoAmbulancia`
- **Descripción:** Selector (dropdown o botones de estado) para forzar el cambio del estado operativo de una ambulancia (ej: simular avería cambiándola a `fuera_servicio` o liberarla cambiándola a `disponible`).
- **Entradas:** ID de la ambulancia (`ambulancia_id` - int), Nuevo estado (`estado` - string: 'disponible', 'en_ruta', 'fuera_servicio').
- **Salidas:** Confirmación de la actualización.
- **Conectividad:** Envía una petición HTTP PATCH al método del Backend: `ActualizarEstadoAmbulancia` (`PATCH /ambulancias/{id}/estado`).
