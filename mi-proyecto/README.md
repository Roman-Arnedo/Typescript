# LaTalla - Catálogo de Perfumes

Aplicación frontend desarrollada con Vite y TypeScript para gestionar y visualizar un catálogo de perfumes.

## Tecnologías utilizadas

- HTML
- CSS
- TypeScript
- Vite

## Modelos de datos

Los modelos se encuentran organizados dentro de `src/models/`.

### Perfume

Representa un perfume del catálogo. Contiene información como nombre, precio, stock, volumen, descripción y estado.

Se relaciona con las entidades `Marca` y `Categoria`.

### Marca

Representa la marca fabricante del perfume. Contiene un identificador, nombre y país de origen.

### Categoria

Representa la categoría a la que pertenece un perfume.

### EstadoPerfume

Es un Type Alias que utiliza una unión de literales para limitar los estados posibles de un perfume:

- `disponible`
- `sin-stock`
- `discontinuado`

## Relaciones entre entidades

La interfaz `Perfume` utiliza composición para incorporar objetos de tipo `Marca` y `Categoria`.

De esta manera, cada perfume tiene asociada una marca y una categoría.

## Colección de perfumes

Se utiliza un array tipado `Perfume[]` que contiene los perfumes del catálogo.

La función `listarPerfumes()` utiliza el método `map()` para obtener los nombres de los perfumes y devolverlos como una cadena de texto.

## DTO y Mapper

Se utiliza la interfaz `NuevoPerfumeDTO` para representar los datos necesarios para crear un nuevo perfume.

A diferencia de `Perfume`, el DTO no incluye el identificador, ya que este se asigna al crear la entidad.

La función `crearPerfume()` recibe los datos del DTO y un identificador, y devuelve un objeto compatible con la interfaz `Perfume`.

## Estructura del proyecto

```text
src/
├── models/
│   ├── perfume.ts
│   ├── marca.ts
│   └── categoria.ts
├── mappers/
│   └── perfume.mapper.ts
├── main.ts
└── style.css
```

## Instalación y ejecución

Instalar las dependencias:

```bash
npm install
```

Iniciar el servidor de desarrollo:

```bash
npm run dev
```

Compilar el proyecto para producción:

```bash
npm run build
```

---

Proyecto correspondiente a la Preentrega 2 de TypeScript.