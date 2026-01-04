# Prompts de la Sesión - Configuración de Testing con Jest

Este documento contiene todos los prompts compartidos durante la sesión de configuración de testing unitario con Jest y TypeScript.

---

## 1. Configuración Inicial de Testing (Backend)

**Prompt:**
```
Actua com un experto en calidad de Software.

Tu misión será preparar el proyecto para poder ejecutar tests unitarios desde consola usando el comando npm test.

A continuación te dejo 1 tutoriales que te ayudara con esta tarea
@Browser https://medium.com/@angelygranados/c%C3%B3mo-empezar-a-hacer-unit-testing-con-jest-gu%C3%ADa-b%C3%A1sica-ca6d9654672

Recuerda que el código está escrito en Typescript. La mejor opción es utilizar ts-jest
```

**Contexto:** Configuración inicial de Jest con ts-jest para el backend del proyecto.

---

## 2. Corrección de Error: Tipos de Jest en tsconfig.json

**Prompt:**
```
For the code present, we get this error:
```
Cannot find type definition file for 'jest'.
  The file is in the program because:
    Entry point of type library 'jest' specified in compilerOptions
```
Fix it, verify, and then give a concise explanation. @backend/tsconfig.json:1-3
```

**Contexto:** Error al especificar tipos de Jest explícitamente en tsconfig.json. Se solucionó removiendo la especificación explícita de tipos.

---

## 3. Configuración de Testing para Frontend

**Prompt:**
```
Realiza el mismo proceso para @frontend/
```

**Contexto:** Aplicar la misma configuración de Jest con ts-jest para el frontend del proyecto.

---

## 4. Corrección de Error: jest-environment-jsdom

**Prompt:**
```
@zsh (135-151)
```

**Error mostrado:**
```
TypeError: Cannot read properties of undefined (reading 'html')
at new JSDOMEnvironment (node_modules/jest-environment-jsdom/build/index.js:72:44)
```

**Contexto:** Faltaba la dependencia `jest-environment-jsdom` en el frontend. Se agregó junto con `jest` como devDependencies.

---

## 5. Corrección de Error: Sintaxis ES6 en archivos JS

**Prompt:**
```
@zsh (202-258)
```

**Error mostrado:**
```
SyntaxError: Cannot use import statement outside a module
```

**Contexto:** Jest no transformaba archivos `.js` con sintaxis ES6. Se agregó `babel-jest` y configuración de Babel para transformar archivos JavaScript.

---

## 6. Verificación de Convenciones y Buenas Prácticas

**Prompt:**
```
Revisa esta pagina:
https://medium.com/@angelygranados/c%C3%B3mo-empezar-a-hacer-unit-testing-con-jest-gu%C3%ADa-b%C3%A1sica-ca6d9654672

Confirmame que usaste las convenciones y buenas practicas que ahi se explican
```

**Contexto:** Verificación de que se siguieron las convenciones del artículo de Medium sobre testing con Jest.

---

## 7. Aplicación de Convención: Carpeta __test__ dentro de src

**Prompt:**
```
Quiero aplicar esto:

Por convención, lo ideal es que generes una carpeta llamada __test__, donde vas a ir creando la estructura de tus pruebas, tal como está organizado tu código. De esta forma, será más fácil entender a qué corresponde cada prueba que realices.
```

**Contexto:** Reorganización de tests en carpetas `__test__` siguiendo la estructura del código fuente dentro de `src/`.

---

## 8. Reorganización: Carpeta __test__ en la Raíz del Proyecto

**Prompt:**
```
Quiero que la carpeta __test__ este al mismo nivel que src, public, node_modules, etc.. tanto en backend como en Frontend
```

**Contexto:** Movimiento de las carpetas `__test__` desde dentro de `src/` a la raíz de cada proyecto (backend y frontend).

---

## 9. Corrección de Error: Tipos de Jest en Frontend

**Prompt:**
```
For the code present, we get this error:
```
Cannot find name 'jest'.
```
Fix it, verify, and then give a concise explanation. @frontend/__test__/services/candidateService.test.ts:4-7
```

**Contexto:** TypeScript no reconocía las funciones globales de Jest porque `__test__` no estaba incluido en `tsconfig.json` y faltaban los tipos de Jest.

---

## 10. Generación de Documentación de Prompts

**Prompt:**
```
Ahora genera un archivo prompts.md con todos los prompts que te he compartido en esta session
```

**Contexto:** Creación de este documento con todos los prompts de la sesión.

---

## 11. Creación de Suite de Tests Unitarios para Inserción de Candidatos

**Prompt:**
```
Actua como un experto en Calidad de Software

Tu misión será crear una suite de tests unitarios en Jest para la funcionalidad de insertar candidatos en base de datos. Utiliza buenas prácticas de testing en la medida de lo posible. Solamente genera los test unitarios para la funcionalidad de inserción de nuevos candidatos

Hay 2 familias principales de tests, recepción de los datos del formulario y guardado en la base de datos. 
-Genera test que cubran ambos procesos con al menos 2 test.
-Genera test de casos extremos.
```

**Contexto:** Creación de una suite completa de tests unitarios para la funcionalidad de inserción de candidatos, cubriendo tanto el frontend (recepción de datos del formulario) como el backend (guardado en base de datos), incluyendo casos extremos.

**Resultados:**
- ✅ Tests del backend: `backend/src/tests/application/candidateService.test.ts`
  - 2 tests de casos de éxito (guardado en BD)
  - 2 tests de validación de datos
  - 6 tests de casos extremos
- ✅ Tests del frontend: `frontend/src/test/services/candidateService.test.ts` (ampliado)
  - 2 tests de recepción de datos del formulario
  - 2 tests de manejo de errores
  - 6 tests de casos extremos

**Buenas prácticas implementadas:**
- Patrón Arrange-Act-Assert (AAA)
- Mocks para aislar dependencias
- Cobertura de casos de éxito y error
- Tests de casos extremos y límites
- Nombres descriptivos en español
- Tests independientes y aislados

---

## 12. Corrección de Error: Manejo de Errores de Red en candidateService

**Prompt:**
```
@zsh (377-438)
```

**Error mostrado:**
```
expect(received).rejects.toThrow(expected)

Expected substring: "Error al enviar datos del candidato:"
Received message:   "Cannot read properties of undefined (reading 'data')"

at data (src/services/candidateService.js:24:80)
```

**Contexto:** El servicio `candidateService.js` intentaba acceder a `error.response.data` sin verificar si `error.response` existía, causando un error cuando ocurrían errores de red donde `error.response` es `undefined`.

**Solución implementada:**
- Uso de encadenamiento opcional (`?.`) para manejar casos donde `error.response` es `undefined`
- Implementación de fallback: `error.response?.data || error.message || 'Error desconocido'`
- Corrección aplicada tanto en `sendCandidateData` como en `uploadCV` para consistencia

**Archivos modificados:**
- `frontend/src/services/candidateService.js`

---

## 13. Actualización de Documentación de Prompts

**Prompt:**
```
Actualiza el fichero @prompts.md para la nueva ubicacion de los casos de prueba y annade todos los prompts que hemos compartido en esta session
```

**Contexto:** Actualización del archivo `prompts.md` con:
- Nueva estructura de ubicación de tests (`src/tests/` en backend y `src/test/` en frontend)
- Todos los prompts de la sesión actual
- Resumen detallado de los tests creados
- Información sobre la corrección de errores implementada

---

## Resumen de Cambios Realizados

### Backend
- ✅ Configuración de Jest con ts-jest
- ✅ Creación de `jest.config.js`
- ✅ Actualización de `tsconfig.json`
- ✅ Test de validación: `src/tests/application/validator.test.ts`
- ✅ Test de servicio de candidatos: `src/tests/application/candidateService.test.ts`
- ✅ Script `npm test` configurado

### Frontend
- ✅ Configuración de Jest con ts-jest para React
- ✅ Creación de `jest.config.js` con soporte para React y JSX
- ✅ Creación de `babel.config.js` para transformar archivos JS
- ✅ Creación de `setupTests.ts` para jest-dom
- ✅ Actualización de `tsconfig.json` para incluir `src/test` y tipos de Jest
- ✅ Test de servicio de candidatos: `src/test/services/candidateService.test.ts`
- ✅ Dependencias agregadas: `jest`, `jest-environment-jsdom`, `ts-jest`, `babel-jest`, `@babel/core`, `@babel/preset-env`, `@babel/preset-react`, `identity-obj-proxy`, `jest-transform-stub`, `axios`
- ✅ Script `npm test` configurado
- ✅ Corrección de manejo de errores en `candidateService.js`

### Estructura Final de Tests
```
backend/
  └── src/
      └── tests/
          └── application/
              ├── candidateService.test.ts
              └── validator.test.ts

frontend/
  └── src/
      └── test/
          └── services/
              └── candidateService.test.ts
```

---

## Resumen de Tests Creados en Esta Sesión

### Tests del Backend (`backend/src/tests/application/candidateService.test.ts`)

**Casos de éxito (2 tests):**
1. Guardar candidato básico sin educación, experiencia o CV
2. Guardar candidato completo con educación, experiencia laboral y CV

**Validación de datos (2 tests):**
1. Error cuando la validación falla
2. Error cuando el email ya existe en la base de datos

**Casos extremos (6 tests):**
1. Candidato con múltiples educaciones
2. Candidato con múltiples experiencias laborales
3. Error genérico de base de datos
4. Candidato sin campos opcionales (phone, address)
5. Candidato con CV pero sin educación ni experiencia
6. Manejo de errores de conexión

### Tests del Frontend (`frontend/src/test/services/candidateService.test.ts`)

**Recepción de datos del formulario (2 tests):**
1. Envío de datos básicos del candidato correctamente
2. Envío de datos completos con educación, experiencia y CV

**Manejo de errores (2 tests):**
1. Error de validación del servidor
2. Error de red o conexión

**Casos extremos (6 tests):**
1. Candidato con múltiples educaciones y experiencias
2. Candidato sin campos opcionales
3. Error cuando el email ya existe
4. Error 500 del servidor
5. Candidato con CV pero sin otros datos adicionales
6. Error cuando response.data es undefined

**Total:** 18 tests unitarios (10 en backend + 8 en frontend)

---

## Referencias

- [Artículo Medium: Cómo empezar a hacer Unit Testing con Jest](https://medium.com/@angelygranados/c%C3%B3mo-empezar-a-hacer-unit-testing-con-jest-gu%C3%ADa-b%C3%A1sica-ca6d9654672)
- [Documentación oficial de Jest](https://jestjs.io/)
- [Documentación de ts-jest](https://kulshekhar.github.io/ts-jest/)

