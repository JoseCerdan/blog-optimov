# Cómo se genera optimov.com

La web es un único `index.html` (en la raíz del repo), servido gratis por GitHub Pages con el dominio optimov.com (archivo `CNAME`).

`index.html` se genera así, desde la raíz del repo:

```bash
cp build/base.html index.html            # base sin la sección de fisio (= git show 65cce9c:index.html)
python3 build/patch_physio.py index.html # añade la sección #physio (precios, Stripe, Cal.com, WhatsApp, textos ES/EN)
python3 build/patch_dafo.py index.html   # cambios del DAFO, formularios (Google Forms), títulos, etc.
python3 build/patch_synrevia.py index.html # artículo de lanzamiento de Synrevia (22/12/2026)
python3 build/test_pages.py              # opcional: comprueba que no hay errores JS (Playwright)
git add index.html && git commit -m "..." && git push
```

Para cambiar textos de la web, edita los diccionarios `T.es` / `T.en` dentro de los scripts de `build/` y vuelve a generar. No edites `index.html` a mano: se sobrescribe.

Otros archivos: `articles.js`, `template.html`, `template_web.html` son las fuentes originales de los artículos y de la plantilla (ya incluidas en `base.html`).
