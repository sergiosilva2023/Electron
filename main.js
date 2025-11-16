//console.log("Processo principal")
const { app, BrowserWindow, nativeImage, nativeTheme } = require("electron");

const createWindow = () => {
  // alterar o tema da aplicação
  //nativeTheme.themeSource = 'dark'
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    icon: "./src/public/img/logo.png",
    //resizable: false,
    //autoHideMenuBar: true,
    //titleBarStyle: "hidden",
  });

  win.loadFile("./src/views/index.html");
};

app.whenReady().then(() => {
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
