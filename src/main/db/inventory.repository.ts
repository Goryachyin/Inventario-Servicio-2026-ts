import { db } from './database';
import { Product } from '../../shared/types';


export const InventoryRepository = {
getAll(): Product[] {
    // @ts-expect-error
    return db.prepare('SELECT * FROM productos').all();
},


create(product: Product) {
return db.prepare(`
    INSERT INTO productos (nombre, descripcion, tipoUnidades, cantidad)
    VALUES (@nombre, @descripcion, @tipoUnidades, @cantidad)
    `).run(product);
},


delete(id: number) {
return db.prepare('DELETE FROM productos WHERE id = ?').run(id);
}
};