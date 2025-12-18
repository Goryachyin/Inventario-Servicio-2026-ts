import { ipcMain } from 'electron';
import { InventoryRepository } from '../db/inventory.repository';


export function registerInventoryHandlers() {
ipcMain.handle('inventory:getAll', () => {
return InventoryRepository.getAll();
});


ipcMain.handle('inventory:create', (_, product) => {
return InventoryRepository.create(product);
});


ipcMain.handle('inventory:delete', (_, id: number) => {
return InventoryRepository.delete(id);
});
}