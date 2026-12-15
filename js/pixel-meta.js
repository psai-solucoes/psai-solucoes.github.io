// Pixel da Meta na página inicial (só PageView), ligado ao abrir a página, sem aviso de cookies.
// Reaproveita o /f/js/pixel.js do repositório de formulários (mesmo domínio).
// O Pixel ID vem do banco (config meta_pixel_id, pela view pública): sem ID, nada carrega.
(function () {
  "use strict";
  if (window.PSAI_PIXEL) return;

  var SUPABASE = "https://lqxnyfloljgzoagmytuq.supabase.co";
  var CHAVE_PUBLICA = "sb_publishable_YsoI0MAcxxvTbKSmn5TZvA_bGzL444Q"; // pública: só lê a view

  function pixelId() {
    return fetch(SUPABASE + "/rest/v1/formularios_publicados?select=meta_pixel_id&slug=eq.checagem", {
      headers: { apikey: CHAVE_PUBLICA, Accept: "application/json" },
    })
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(function (l) { return (l && l[0] && l[0].meta_pixel_id) || null; })
      .catch(function () { return null; });
  }

  var s = document.createElement("script");
  s.src = "/f/js/pixel.js";
  s.async = true;
  s.onload = function () {
    pixelId().then(function (id) {
      if (id && window.PSAI_PIXEL) window.PSAI_PIXEL.iniciar(id, null, null);
    });
  };
  document.head.appendChild(s);
})();
