// L'enllaç porta les dades darrere de "#", que el navegador no envia mai al servidor:
//   #t=<número del fil>&a=<compte de Gmail>
// Sense dades vàlides, obre l'app a la safata d'entrada.
function linksFrom(hash) {
  const params = new URLSearchParams(hash.replace(/^#/, ""));
  const thread = params.get("t") ?? "";
  const account = params.get("a") ?? "";
  if (!/^\d{1,20}$/.test(thread) || !/^[^\s@&?#/]+@[^\s@&?#/]+$/.test(account)) {
    return { app: "googlegmail://", web: "https://mail.google.com/mail/" };
  }
  const user = encodeURIComponent(account);
  return {
    app: `googlegmail://conversation/?conversationID=thread-f:${thread}&account=${user}`,
    web: `https://mail.google.com/mail/?authuser=${user}#all/thread-f:${thread}`,
  };
}

function open() {
  const { app, web } = linksFrom(location.hash);
  document.getElementById("app").href = app;
  document.getElementById("web").href = web;
  location.href = app;
}

addEventListener("hashchange", open);
open();
