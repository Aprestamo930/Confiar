window.addEventListener('load', () => {
  console.log('[app.js] load event fired');
  try {
    const ls = document.getElementById('loading-screen');
    const ms = document.getElementById('main-screen');
    console.log('[app.js] loading-screen element:', ls);
    console.log('[app.js] main-screen element:', ms);

    setTimeout(() => {
      if (ls) {
        ls.classList.add('hidden');
        console.log('[app.js] hidden loading-screen');
      } else {
        console.warn('[app.js] #loading-screen not found');
      }
      if (ms) {
        ms.classList.remove('hidden');
        console.log('[app.js] shown main-screen');
      } else {
        console.warn('[app.js] #main-screen not found');
      }
    }, 1500);

    const payButton = document.getElementById('pay-now');
    const overlay = document.getElementById('clabe-overlay');
    console.log('[app.js] pay-now element:', payButton);
    console.log('[app.js] clabe-overlay element:', overlay);
    if (payButton && overlay) {
      payButton.addEventListener('click', () => {
        overlay.classList.remove('hidden');
        console.log('[app.js] pay-now clicked, overlay shown');
      });
    } else {
      console.warn('[app.js] pay-now or clabe-overlay not found');
    }

    const copyBtn = document.getElementById('copy-clabe');
    console.log('[app.js] copy-clabe element:', copyBtn);
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        try {
          const clabeEl = document.querySelector('.clabe-number');
          const clabe = clabeEl ? clabeEl.textContent.trim() : '';
          if (!clabe) {
            console.warn('[app.js] CLABE element empty or not found');
            alert('No se encontró la CLABE para copiar');
            return;
          }
          await navigator.clipboard.writeText(clabe);
          console.log('[app.js] CLABE copied:', clabe);
          alert('CLABE copiada al portapapeles');
        } catch (e) {
          console.error('[app.js] Clipboard error', e);
          alert('No fue posible copiar la CLABE: ' + e);
        }
      });
    }

    const historial = document.getElementById('historial');
    const cuenta = document.getElementById('cuenta');
    if (historial) historial.addEventListener('click', () => alert('Error, En mantenimiento lamentamos la molestia'));
    if (cuenta) cuenta.addEventListener('click', () => alert('Error, En mantenimiento lamentamos la molestia'));

  } catch (err) {
    console.error('[app.js] uncaught error in load handler', err);
  }
});

// Mostrar modal al presionar "Pagar ahora"
document.addEventListener("DOMContentLoaded", function() {
  const pagarBtn = Array.from(document.querySelectorAll('button')).find(btn => btn.textContent.trim() === 'Pagar ahora') || document.getElementById("pagarBtn");
  const modal = document.getElementById("clabeModal");
  const copyBtn = document.getElementById("copyClabeBtn");
  const clabeText = "012180015771328192";

  if (pagarBtn) {
    pagarBtn.addEventListener("click", () => {
      modal.style.display = "block";
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      navigator.clipboard.writeText(clabeText).then(() => {
        alert("CLABE copiada al portapapeles");
      });
    });
  }

  // Cerrar modal si se hace click fuera del contenido
  window.addEventListener("click", (event) => {
    if (event.target === modal) {
      modal.style.display = "none";
    }
  });
});


// Forzar funcionalidad de copiar CLABE exacta
document.addEventListener("DOMContentLoaded", function() {
  const copyBtn = document.getElementById("copyClabeBtn");
  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      const clabe = "012180015771328192";
      navigator.clipboard.writeText(clabe).then(() => {
        alert("CLABE copiada al portapapeles: " + clabe);
      }).catch(err => {
        console.error("Error al copiar CLABE:", err);
      });
    });
  }
});


if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('service-worker.js')
      .then(reg => console.log('✅ ServiceWorker registrado con scope:', reg.scope))
      .catch(err => console.error('❌ Error al registrar ServiceWorker:', err));
  });
}
