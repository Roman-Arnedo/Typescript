import './style.css';

const nombreTienda: string = 'Perfumes Latalla';
const moneda: string = 'ARS';
const stockMinimo: number = 5;

const perfumes: string[] = [
  'Acqua di Gio',
  'Bleu de Chanel',
  'Sauvage Dior',
  'One Million'
];

function calcularPrecioFinal(precioBase: number, impuesto: number): number {
  return precioBase + (precioBase * impuesto) / 100;
}

function listarPerfumes(lista: string[]): string {
  return lista.join(' • ');
}

const app = document.querySelector<HTMLDivElement>('#app');

if (app) {
  app.innerHTML = `
    <header>
      <h1>${nombreTienda}</h1>
      <p>Catálogo exclusivo de fragancias masculinas y femeninas.</p>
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
