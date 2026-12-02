import type { Perfume, NuevoPerfumeDTO } from "../models/perfume";

export function crearPerfume(datos: NuevoPerfumeDTO, id: number): Perfume {
    return {
    ...datos,
    id: id
};
}