import {app, BrowserWindow, ipcMain, shell} from 'electron';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const createWindow = () => {
  const mainWindow = new BrowserWindow({
    width: 800, 
    height: 600,
    webPreferences: {
      preload:  `${__dirname}/preload.js`,
    },
  });
   if(app.isPackaged){
      mainWindow.loadFile(path.join(__dirname, './index.html'));
   }else{
    let url = `http://localhost:5173`;
    mainWindow.loadURL(url);
   }
    // mainWindow.webContents.openDevTools();
    ipcMain.handle('open-external', (event, url) => {
      shell.openExternal(url);
    });
};

app.whenReady().then(() => {
  createWindow();
    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
}); 