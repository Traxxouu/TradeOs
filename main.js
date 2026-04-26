const { app, BrowserWindow, Tray, Menu, nativeImage, shell } = require('electron')
const path = require('path')

let mainWindow
let tray

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 900,
    minHeight: 600,
    title: 'TRADE OS',
    backgroundColor: '#080808',
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
    },
    // Pas de frame native, on garde le look de l'app
    frame: true,
    autoHideMenuBar: true,
  })

  mainWindow.loadFile('src/index.html')

  // Ouvre les liens externes dans le navigateur par défaut
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url)
    return { action: 'deny' }
  })

  // Cacher dans la barre des tâches au lieu de fermer
  mainWindow.on('close', (e) => {
    if (!app.isQuiting) {
      e.preventDefault()
      mainWindow.hide()
    }
  })
}

function createTray() {
  // Icône simple en base64 (carré vert 16x16)
  const iconData = Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAABGdBTUEAALGPC/xhBQAAAAlwSFlzAAAOwgAADsIBFShKgAAAAFtJREFUOBFjYBgFgx8oKCj8Z2BgKAfiBiA2BBKM6BowMDAwMuCQJFcDA8MAYQ2kFUxMTIwMDAyMDFDAwMBITh2oAWSDIQMWBgYGRgYQoJeBGgAAKSwMCQBQrhIAAAAASUVORK5CYII=',
    'base64'
  )
  const icon = nativeImage.createFromBuffer(iconData)

  tray = new Tray(icon)

  const contextMenu = Menu.buildFromTemplate([
    {
      label: '📈 Ouvrir TRADE OS',
      click: () => {
        mainWindow.show()
        mainWindow.focus()
      }
    },
    { type: 'separator' },
    {
      label: '🌐 TradingView',
      click: () => shell.openExternal('https://tradingview.com')
    },
    {
      label: '📅 Calendrier Éco',
      click: () => shell.openExternal('https://investing.com/economic-calendar/')
    },
    { type: 'separator' },
    {
      label: '❌ Quitter',
      click: () => {
        app.isQuiting = true
        app.quit()
      }
    }
  ])

  tray.setToolTip('TRADE OS — Prince')
  tray.setContextMenu(contextMenu)

  tray.on('double-click', () => {
    mainWindow.show()
    mainWindow.focus()
  })
}

app.whenReady().then(() => {
  createWindow()
  createTray()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  // On garde le process vivant via le tray
  if (process.platform !== 'darwin') {
    // Ne pas quitter, laisser le tray gérer
  }
})
