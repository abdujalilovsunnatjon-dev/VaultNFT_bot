const tg = window.Telegram.WebApp;
tg.expand();

document.getElementById("openVault").onclick = () => {
    tg.sendData(JSON.stringify({
        action: "open_vault"
    }));
};
