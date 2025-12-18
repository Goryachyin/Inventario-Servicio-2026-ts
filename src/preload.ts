import { contextBridge, ipcRenderer } from 'electron';
import { Product } from './shared/types';


contextBridge.exposeInMainWorld('inventoryAPI', {
getAll: (): Promise<Product[]> => ipcRenderer.invoke('inventory:getAll'),
create: (product: Product) => ipcRenderer.invoke('inventory:create', product),
delete: (id: number) => ipcRenderer.invoke('inventory:delete', id)
});