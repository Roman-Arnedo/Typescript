import './style.css';
import type { Perfume } from "./models/perfume";
import type { Marca } from "./models/marca";
import type { Categoria } from "./models/categoria";
import { crearPerfume } from "./mappers/perfume.mapper";
import type { NuevoPerfumeDTO } from "./models/perfume";

const categoriaHombre: Categoria={
    id: 1,
    nombre: "Hombre"
}

const marcaArmani: Marca={
        id: 1,
        nombre: "Armani",
        paisOrigen: "Italia"
}

const marcaDior: Marca={
        id: 2,
        nombre: "Dior",
        paisOrigen: "Francia"
}

const marcaChanel: Marca = {
    id: 3,
    nombre: "Chanel",
    paisOrigen: "Francia"
};

const marcaPacoRabanne: Marca={
        id: 4,
        nombre: "Paco Rabanne",
        paisOrigen: "España"
}

const perfume1: Perfume = {
    id: 1,
    nombre: "Acqua di Gio",
    precio: 120000,
    stock: 5,
    marca:marcaArmani,
    categoria:categoriaHombre,
    volumen: 100,
    estado: "disponible"
};

const perfume2: Perfume = {
    id: 2,
    nombre: "Dior Sauvage",
    precio: 150000,
    stock: 8,
    marca: marcaDior,
    categoria:categoriaHombre,
    volumen: 100,
    descripcion: "Fragancia fresca y amaderada, con notas cítricas y especiadas. Intensa, elegante y versátil.",
    estado: "disponible"
};

const perfume3: Perfume = {
    id: 3,
    nombre: "Bleu de Chanel",
    precio: 180000,
    stock: 6,
    marca: marcaChanel,
    categoria: categoriaHombre,
    volumen: 100,
    descripcion: "Fragancia elegante y amaderada, con notas cítricas y aromáticas.",
    estado: "disponible"
};

const nuevoPerfume: NuevoPerfumeDTO = {
    nombre: "Invictus",
    precio: 140000,
    stock: 10,
    marca: marcaPacoRabanne,
    categoria: categoriaHombre,
    volumen: 100,
    estado: "disponible"
};

const perfume4: Perfume = crearPerfume(nuevoPerfume, 4);


const nombreTienda: string = 'Perfumes Latalla';
const moneda: string = 'ARS';

const perfumes: Perfume[] = [
    perfume1,
    perfume2,
    perfume3,
    perfume4
];

function listarPerfumes(lista: Perfume[]): string {
    return lista.map((perfume) => {
        return perfume.nombre;
    }).join(' • ');
}
const app = document.querySelector<HTMLDivElement>('#app');

if (app) {
  app.innerHTML = `
    <header>
      <h1>${nombreTienda}</h1>
      <p>Catálogo exclusivo de fragancias masculinas y femeninas.</p>
      <p>Moneda: ${moneda}</p>
    </header>
    <main>
      <section>
        <h2>Fragancias disponibles</h2>
        <button id="btn-catalogo" type="button">Ver catálogo</button>
        <p id="detalle-catalogo"></p>
      </section>
    </main>
  `;
}

const boton = document.querySelector<HTMLButtonElement>('#btn-catalogo');
const detalle = document.querySelector<HTMLParagraphElement>('#detalle-catalogo');

boton?.addEventListener('click', () => {
  if (detalle) {
    detalle.textContent = listarPerfumes(perfumes);
  }
});
