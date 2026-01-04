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

## Resumen de Cambios Realizados

### Backend
- ✅ Configuración de Jest con ts-jest
- ✅ Creación de `jest.config.js`
- ✅ Actualización de `tsconfig.json`
- ✅ Test de ejemplo: `__test__/application/validator.test.ts`
- ✅ Script `npm test` configurado

### Frontend
- ✅ Configuración de Jest con ts-jest para React
- ✅ Creación de `jest.config.js` con soporte para React y JSX
- ✅ Creación de `babel.config.js` para transformar archivos JS
- ✅ Creación de `setupTests.ts` para jest-dom
- ✅ Actualización de `tsconfig.json` para incluir `__test__` y tipos de Jest
- ✅ Test de ejemplo: `__test__/services/candidateService.test.ts`
- ✅ Dependencias agregadas: `jest`, `jest-environment-jsdom`, `ts-jest`, `babel-jest`, `@babel/core`, `@babel/preset-env`, `@babel/preset-react`, `identity-obj-proxy`, `jest-transform-stub`, `axios`
- ✅ Script `npm test` configurado

### Estructura Final
```
backend/
  ├── __test__/
  │   └── application/
  │       └── validator.test.ts
  └── src/

frontend/
  ├── __test__/
  │   └── services/
  │       └── candidateService.test.ts
  └── src/
```

---

## Referencias

- [Artículo Medium: Cómo empezar a hacer Unit Testing con Jest](https://medium.com/@angelygranados/c%C3%B3mo-empezar-a-hacer-unit-testing-con-jest-gu%C3%ADa-b%C3%A1sica-ca6d9654672)
- [Documentación oficial de Jest](https://jestjs.io/)
- [Documentación de ts-jest](https://kulshekhar.github.io/ts-jest/)

