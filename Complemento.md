# Restricciones Arquitectónicas y Operacionales — Frontend Móvil (Simulador de Celular)

Este documento complementa `FRONTEND_MOVIL.md` y define las restricciones obligatorias de arquitectura, sincronización, comunicación y comportamiento operacional para la aplicación móvil simuladora.

El objetivo es reducir ambigüedad durante generación automática de código y evitar decisiones implícitas inconsistentes.

---

# 1. Stack Tecnológico Obligatorio

La implementación debe utilizar obligatoriamente el siguiente stack:

|Componente|Tecnología|
|---|---|
|Framework móvil|React Native|
|Runtime|Expo|
|Lenguaje|TypeScript|
|Manejo de estado|Zustand|
|Navegación|React Navigation|
|Comunicación HTTP|Axios|
|Comunicación tiempo real|WebSocket API nativa|
|UI|React Native Paper|
|Arquitectura|Modular basada en features|

---

# 2. Restricciones Obligatorias

## Tecnologías prohibidas

Queda explícitamente prohibido utilizar:

- socket.io
    
- Firebase Realtime Database
    
- Redux
    
- MobX
    
- GraphQL
    
- polling periódico para sincronización
    
- long polling
    
- state management global basado en Context API
    

---

# 3. Arquitectura de Carpetas Obligatoria

La estructura mínima del proyecto debe seguir:

```txt
src/
├── app/
├── features/
│   ├── hospitales/
│   ├── ambulancias/
│   ├── incidentes/
│   └── conexion/
├── services/
│   ├── api/
│   ├── websocket/
│   └── storage/
├── store/
├── hooks/
├── components/
├── screens/
├── navigation/
├── types/
├── utils/
└── constants/
```

No debe utilizarse arquitectura monolítica basada únicamente en `screens/`.

---

# 4. Modelo Autoritativo del Estado

## Backend como fuente única de verdad

El backend es la única fuente autoritativa del estado del sistema.

El frontend móvil:

- NO debe asumir persistencia exitosa
    
- NO debe modificar estado global permanentemente sin ACK del backend
    
- NO debe resolver conflictos localmente
    
- NO debe sobrescribir estados sincronizados
    

---

## Flujo correcto

1. Usuario modifica control
    
2. Frontend envía evento
    
3. Backend valida
    
4. Backend responde ACK o ERROR
    
5. Frontend actualiza estado confirmado
    

---

# 5. Contrato Obligatorio de WebSocket

Todos los mensajes WebSocket deben utilizar JSON UTF-8.

---

## Estructura base

```json
{
  "event": "nombre_evento",
  "timestamp": "2026-06-07T18:00:00Z",
  "payload": {}
}
```

---

# 6. Eventos Permitidos

## hospital.ocupacion.actualizada

```json
{
  "event": "hospital.ocupacion.actualizada",
  "payload": {
    "hospital_id": 4,
    "camas_ocupadas": 87
  }
}
```

---

## ambulancia.estado.actualizado

```json
{
  "event": "ambulancia.estado.actualizado",
  "payload": {
    "ambulancia_id": 2,
    "estado": "fuera_servicio"
  }
}
```

---

## incidente.simulado

```json
{
  "event": "incidente.simulado",
  "payload": {
    "tipo": "paro_cardiaco",
    "descripcion": "Simulación manual"
  }
}
```

---

## ack

```json
{
  "event": "ack",
  "payload": {
    "success": true,
    "message": "Evento procesado"
  }
}
```

---

## error

```json
{
  "event": "error",
  "payload": {
    "code": "INVALID_STATE",
    "message": "Estado inválido"
  }
}
```

---

# 7. Manejo de Reconexión

La app debe implementar:

- reconexión automática
    
- exponential backoff
    
- detección de desconexión
    
- reintentos limitados
    

---

## Restricciones

- Máximo 5 intentos consecutivos
    
- Delay incremental:
    
    - 1s
        
    - 2s
        
    - 4s
        
    - 8s
        
    - 16s
        

---

# 8. Throttling Obligatorio

Los sliders de ocupación hospitalaria NO deben emitir eventos continuamente.

---

## Restricción

Máximo:

- 10 eventos por segundo por slider
    

---

## Estrategia

- enviar únicamente el último valor del intervalo
    
- descartar eventos intermedios
    
- evitar flooding del backend
    

---

# 9. Validaciones Obligatorias

## Hospitales

`camas_ocupadas`:

- no puede ser negativa
    
- no puede exceder `capacidad_total`
    
- debe ser entero
    

---

## Ambulancias

Estados permitidos:

```txt
disponible
en_ruta
fuera_servicio
```

No se permiten estados arbitrarios.

---

# 10. Manejo de Errores

Toda operación debe contemplar:

- timeout
    
- desconexión
    
- rechazo del backend
    
- payload inválido
    
- pérdida temporal de red
    

---

## Restricción UI

La aplicación nunca debe fallar silenciosamente.

Todo error debe reflejarse visualmente mediante:

- snackbar
    
- toast
    
- banner
    
- indicador de conexión
    

---

# 11. Sincronización

El frontend:

- no debe cachear estados críticos indefinidamente
    
- debe resincronizar datos al reconectar
    
- debe refrescar recursos tras pérdida de conexión
    

---

# 12. Política Offline

La app NO es offline-first.

---

## Restricciones

Sin conexión:

- no se permite simulación
    
- no se permite modificación de estados
    
- debe mostrarse indicador visual de desconexión
    

---

# 13. Restricciones de UI/UX

La aplicación debe priorizar:

- rapidez
    
- claridad
    
- mínima cantidad de pasos
    
- legibilidad inmediata
    

---

## Pantallas mínimas obligatorias

### Pantalla principal

Debe mostrar:

- estado conexión
    
- lista hospitales
    
- sliders ocupación
    
- estados ambulancias
    
- botones simulación incidentes
    

---

# 14. Restricciones de Performance

La aplicación debe:

- evitar rerenders innecesarios
    
- evitar listeners duplicados
    
- cerrar conexiones WebSocket al desmontar pantallas
    
- evitar memory leaks
    

---

# 15. Seguridad

El simulador utilizará autenticación simple basada en token temporal.

---

## Restricciones

- toda conexión WebSocket debe incluir token
    
- requests HTTP deben incluir Authorization Bearer
    
- no almacenar tokens en texto plano persistente
    

---

# 16. Restricción Final de Implementación

La prioridad del proyecto es:

1. estabilidad
    
2. sincronización consistente
    
3. baja latencia
    
4. simplicidad operacional
    
5. claridad arquitectónica
    

NO priorizar:

- animaciones complejas
    
- microinteracciones innecesarias
    
- abstracciones excesivas
    
- optimización prematura
    
- arquitecturas enterprise sobredimensionadas