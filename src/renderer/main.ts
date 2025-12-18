console.log("Hola desde proceso de render")
import { Product } from '../shared/types';

declare global {
    interface Window {
        inventoryApi: any;
    }
}

const list = document.getElementById('list')!;
const addBtn = document.getElementById('add')!;

async function load() {
    list.innerHTML = '';
    const products: Product[] = await window.inventoryApi.getAll();

    products.forEach(p => {
        const li = document.createElement('li');
        li.textContent = `Nombre: ${p.nombre} Unidades: ${p.tipoUnidades} Cantidad: ${p.cantidad}`
        li.onclick = async () => {
            await window.inventoryApi.delete(p.id);
            load();
        };
        list.appendChild(li);
    })
}

addBtn.addEventListener('click', async () => {
    const name = (document.getElementById('name') as HTMLInputElement).value;
    const quantity = Number((document.getElementById('quantity') as HTMLInputElement).value);


    if (!name) return;


    await window.inventoryApi.create({ name, quantity });
    load();
});


load();