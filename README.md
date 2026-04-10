# Contador de Calorías - React Native

Aplicación móvil desarrollada con **React Native + Expo** para registrar alimentos y almacenar su información de forma local.  
El proyecto incluye navegación entre pantallas, componentes reutilizables y persistencia de datos con **AsyncStorage**. :contentReference[oaicite:0]{index=0}

## Vista general

Esta app está orientada a llevar un registro simple de alimentos consumidos.  
Actualmente el proyecto cuenta con una pantalla principal, una pantalla para agregar alimentos, un modal para registrar datos y un hook encargado de guardar y obtener información desde almacenamiento local. :contentReference[oaicite:1]{index=1}

## Tecnologías utilizadas

- **React Native**
- **Expo**
- **TypeScript**
- **React Navigation**
- **AsyncStorage**
- **React Native Elements / RNEUI** :contentReference[oaicite:2]{index=2}

## Dependencias principales

El proyecto usa, entre otras, estas librerías:

- `expo`
- `react`
- `react-native`
- `@react-navigation/native`
- `@react-navigation/native-stack`
- `@react-native-async-storage/async-storage`
- `@rneui/base`
- `@rneui/themed` :contentReference[oaicite:3]{index=3}

## Estructura del proyecto

```bash
contadorcalorias-reactnative
├── assets
├── src
│   ├── components
│   │   ├── AddFoodModal
│   │   ├── CallAction
│   │   ├── Header
│   │   ├── Icon
│   │   └── Search
│   ├── hooks
│   │   └── useFoodStorage.ts
│   ├── routes
│   │   ├── Routes.tsx
│   │   └── index.ts
│   ├── types
│   │   └── index.ts
│   └── views
│       ├── AddFood
│       └── Home
├── App.js
├── app.json
├── index.js
├── package.json
└── tsconfig.json
````

La estructura muestra una separación clara entre vistas, componentes, rutas, tipos y lógica de almacenamiento. ([GitHub][1])

## Funcionalidades actuales

* Navegación entre **Home** y **AddFood** mediante stack navigation. ([GitHub][2])
* Modal para agregar alimentos con los campos:

  * calorías
  * nombre
  * cantidad/provisión ([GitHub][3])
* Validación básica para evitar guardar formularios vacíos. ([GitHub][3])
* Almacenamiento local con **AsyncStorage**. ([GitHub][4])
* Obtención de alimentos guardados desde almacenamiento local. ([GitHub][4])
* Header reutilizable con botón de retroceso cuando la navegación lo permite. ([GitHub][5])

## Pantallas

### Home

Pantalla principal de la aplicación.
Desde aquí se muestra el encabezado y una acción para navegar hacia la pantalla de agregar alimento. ([GitHub][6])

### AddFood

Pantalla destinada al flujo de registro de alimentos.
Integra `Header`, `CallAction`, `Search`, `AddFoodModal` y el hook `useFoodStorage`. Además, muestra una alerta al guardar correctamente. ([GitHub][7])

## Lógica de almacenamiento

La persistencia se maneja en el hook `useFoodStorage`, el cual expone:

* `onSavedFood`: guarda un alimento en AsyncStorage.
* `onGetFoods`: obtiene la lista de alimentos guardados. ([GitHub][4])

La clave usada actualmente para el almacenamiento es:

```ts
@MyFood:Key
```

([GitHub][4])

## Tipos definidos

Actualmente el proyecto define:

```ts
export type RootStackParams = {
  Home: undefined;
  AddFood: undefined;
};

export type Food = {
  calories: string;
  name: string;
  amount: string;
};
```

También se incluye el tipo de props para el modal `AddFoodModalProps`. ([GitHub][8])

## Instalación

1. Clona el repositorio:

```bash
git clone https://github.com/FrancoDavid/contadorcalorias-reactnative.git
```

2. Entra al proyecto:

```bash
cd contadorcalorias-reactnative
```

3. Instala dependencias:

```bash
npm install
```

4. Inicia el proyecto:

```bash
npm run start
```

También puedes ejecutar:

```bash
npm run android
npm run ios
npm run web
```

Los scripts disponibles están definidos en `package.json`. ([GitHub][9])

## Scripts

```json
"start": "expo start",
"android": "expo start --android",
"ios": "expo start --ios",
"web": "expo start --web"
```

([GitHub][9])

## Objetivo del proyecto

Este proyecto parece estar enfocado en practicar conceptos clave de React Native como:

* organización por carpetas
* navegación entre pantallas
* creación de componentes reutilizables
* manejo de estado local
* uso de hooks personalizados
* persistencia local con AsyncStorage ([GitHub][10])

## Mejoras futuras sugeridas

* Mostrar una lista visual de los alimentos guardados.
* Calcular total de calorías.
* Editar y eliminar alimentos.
* Mejorar el tipado de `useNavigation`.
* Agregar estilos y feedback visual más completos.
* Incorporar pruebas básicas para componentes y lógica. ([GitHub][6])

## Estado del proyecto

Proyecto en construcción, con la base principal ya montada para continuar evolucionando una app de registro de alimentos y calorías.
Actualmente no se observa un README publicado en el repositorio. ([GitHub][1])

## Autor

**FrancoDavid**
Repositorio: `FrancoDavid/contadorcalorias-reactnative` ([GitHub][1])
