# HazmeMiFirma

Generador de firmas online: escribes tu nombre y el motor propone doce diseños de firma de trazo continuo, con pluma de presión o fina.
Todo se calcula en el navegador; no hay servidor ni base de datos y ningún dato del usuario sale de su equipo.
La única excepción es el formulario de `contacto.html`, que envía el mensaje mediante Web3Forms solo cuando la persona pulsa «Enviar».

## Estructura

- `index.html`: la aplicación completa (motor + interfaz en un solo archivo).
- `privacidad.html`, `aviso-legal.html`, `404.html`: páginas estáticas.
- `contacto.html` + `contacto.js`: formulario de contacto (Web3Forms; la clave es pública y no revela el correo de destino). Validación, campo trampa para robots y un mensaje por minuto.
- `.well-known/security.txt`: dónde reportar fallos de seguridad.
- `_headers`: cabeceras de seguridad para Cloudflare Pages (CSP, X-Frame-Options, etc.).
- `robots.txt`, `sitemap.xml`, `og-image.png`, iconos y `site.webmanifest`: SEO y vista previa.
- `fonts/`: Hanken Grotesk (SIL Open Font License 1.1, ver `fonts/OFL.txt`), servida desde el propio sitio.
- Trazos de letra del motor (dentro de `index.html`): fuentes de una línea EMS Allure, Felix, Swiss, Brush, Society, Capitol, Qwandry e Invite de Sheldon B. Michaels (SIL Open Font License 1.1; derivadas de Allura, Felipa, Italianno, Alex Brush, Mrs Saint Delafield, Sacramento, Qwigley y Tangerine; conversión SVG de Windell H. Oskay, gitlab.com/oskay/svg-fonts) y Hershey Script (dominio público).
- `firma-con-dos-apellidos.html`, `firma-para-el-ine.html`, `como-hacer-una-firma.html`, `ideas-de-firmas.html`: guías; ejemplos en `img/guias/` e `img/ideas/`.

## Despliegue

Cloudflare Pages conectado a este repositorio, rama `main`, sin comando de compilación y con `/` como directorio de salida.

**Importante:** el `<script>` principal de `index.html` está autorizado en la CSP por su hash SHA-256.
Si cambias ese script, recalcula el hash y actualízalo en `_headers`:

```sh
python3 -c "import re,hashlib,base64;h=open('index.html',encoding='utf-8').read();s=re.search(r'<script>(.*?)</script>',h,re.S).group(1);print(base64.b64encode(hashlib.sha256(s.encode()).digest()).decode())"
```

## Aviso

Las firmas generadas son diseños de referencia sin validez legal. No deben usarse para imitar la firma de otra persona.
