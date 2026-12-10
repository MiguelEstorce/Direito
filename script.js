(function () {
  var A = [
    ["Constituição, art. 3º, I", "Construir uma sociedade livre, justa e solidária é objetivo fundamental da República."],
    ["Constituição, art. 5º, II", "Ninguém é obrigado a fazer ou deixar de fazer algo senão em virtude de lei."],
    ["Constituição, art. 5º, LIV", "Ninguém será privado da liberdade ou de seus bens sem o devido processo legal."],
    ["Constituição, art. 5º, LXXIV", "O Estado presta assistência jurídica integral a quem comprovar insuficiência de recursos."],
    ["Constituição, art. 133", "O advogado é indispensável à administração da justiça."],
    ["Código Civil, art. 422", "Os contratantes devem guardar a boa-fé na conclusão e na execução do contrato."],
    ["Código Penal, art. 1º", "Não há crime sem lei anterior que o defina, nem pena sem prévia cominação legal."],
    ["CDC, art. 6º", "Informação clara e adequada sobre produtos e serviços é direito básico do consumidor."],
    ["In dubio pro reo", "Na dúvida, decide-se em favor do acusado."],
    ["Ubi societas, ibi ius", "Onde há sociedade, há direito."]
  ];

  var ld = document.getElementById('ld');
  var sec = document.getElementById('sec');
  var n = document.getElementById('n');
  var ln = document.getElementById('ln');
  var used = [], band = 0, start = Date.now(), DUR = 4800;
  var loaderActive = true;

  function spawn() {
    if (used.length >= A.length) used = [];
    var i;
    do {
      i = Math.floor(Math.random() * A.length);
    } while (used.indexOf(i) > -1);
    used.push(i);

    var e = document.createElement('div');
    e.className = 'art';
    var b = document.createElement('b');
    b.textContent = A[i][0];
    e.appendChild(b);
    e.appendChild(document.createTextNode(A[i][1]));

    var W = window.innerWidth, H = window.innerHeight, w = Math.min(250, W - 40);
    e.style.maxWidth = w + 'px';
    e.style.left = (20 + Math.random() * (W - w - 40)) + 'px';
    e.style.top = (band++ % 2 ? H * 0.76 + Math.random() * H * 0.06 : H * 0.05 + Math.random() * H * 0.07) + 'px';
    ld.appendChild(e);

    setTimeout(function () {
      e.remove();
    }, 3900);
  }

  document.body.style.overflow = 'hidden';

  var fr = new Promise(function (r) {
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(r);
    } else {
      r();
    }
    setTimeout(r, 1500);
  });

  fr.then(function () {
    start = Date.now();
    spawn();
    var t1 = setInterval(spawn, 1700);
    var t2 = setInterval(function () {
      var k = Math.min(1, (Date.now() - start) / DUR);
      var p = Math.round((1 - Math.pow(1 - k, 1.6)) * 100);
      n.textContent = p;
      ln.style.width = p + '%';
      sec.style.setProperty('--p', p / 100);

      if (k >= 1) {
        clearInterval(t1);
        clearInterval(t2);
        setTimeout(function () {
          ld.classList.add('done');
          loaderActive = false;
          document.body.style.overflow = '';
          init();
          setTimeout(function () {
            ld.setAttribute('aria-hidden', 'true');
            ld.style.visibility = 'hidden';
          }, 1300);
        }, 400);
      }
    }, 50);
  });

  function init() {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (x) {
        if (x.isIntersecting) {
          x.target.classList.add('in');
          io.unobserve(x.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.rv').forEach(function (e) {
      io.observe(e);
    });

    var so = new IntersectionObserver(function (es) {
      es.forEach(function (x) {
        if (!x.isIntersecting) return;
        var el = x.target, v = +el.dataset.n, s = el.dataset.s || '', t0 = performance.now();
        (function f(t) {
          var k = Math.min(1, (t - t0) / 1600);
          el.textContent = Math.round(v * (1 - Math.pow(1 - k, 3))) + s;
          if (k < 1) requestAnimationFrame(f);
        })(t0);
        so.unobserve(el);
      });
    }, { threshold: 0.5 });
    document.querySelectorAll('[data-n]').forEach(function (e) {
      so.observe(e);
    });
  }

  var mq = document.getElementById('mq');
  if (mq) mq.innerHTML += mq.innerHTML;

  var hd = document.getElementById('hd'), pg = document.getElementById('pg');
  function sc() {
    if (hd) hd.classList.toggle('sc', scrollY > 30);
    if (pg) {
      var h = document.documentElement.scrollHeight - innerHeight;
      pg.style.width = (h > 0 ? scrollY / h * 100 : 0) + '%';
    }
  }
  sc();
  addEventListener('scroll', sc, { passive: true });

  /* MENU LATERAL */
  var nl = document.getElementById('nl');
  var mn = document.getElementById('mn');

  function setMenu(open) {
    if (!nl || !mn) return;
    nl.classList.toggle('open', open);
    mn.setAttribute('aria-expanded', open ? 'true' : 'false');
    mn.textContent = open ? '✕' : '§';
    if (!loaderActive) {
      document.body.style.overflow = open ? 'hidden' : '';
    }
  }

  if (mn && nl) {
    mn.onclick = function (e) {
      e.stopPropagation();
      setMenu(!nl.classList.contains('open'));
    };

    nl.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        setMenu(false);
      }
    });

    document.addEventListener('click', function (e) {
      if (nl.classList.contains('open') && !nl.contains(e.target) && e.target !== mn) {
        setMenu(false);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nl.classList.contains('open')) {
        setMenu(false);
      }
    });
  }

  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();

  /* FOTO DE CAPA: defina o endereço da imagem abaixo */
  var FOTO = 'img/fotoadv.jpeg';
  if (FOTO) {
    var im = document.getElementById('foto');
    var mono = document.getElementById('mono');
    if (im) {
      im.src = FOTO;
      im.hidden = false;
    }
    if (mono) mono.hidden = true;
  }
})();