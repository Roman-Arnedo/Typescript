import type { Marca } from "./marca";
import type { Categoria } from "./categoria";

export type EstadoPerfume =
    | "disponible"
    | "sin-stock"
    | "discontinuado";


export interface Perfume {
    readonly id: number;
    readonly nombre: string;
    precio: number;
    stock: number;
    readonly marca: Marca;
    readonly categoria: Categoria;
    volumen: number;
    descripcion?: string;
    estado: EstadoPerfume;
}

export interface NuevoPerfumeDTO {
    readonly nombre: string;
    precio: number;
    stock: number;
    readonly marca: Marca;
    readonly categoria: Categoria;
    volumen: number;
    descripcion?: string;
    estado: EstadoPerfume;
}