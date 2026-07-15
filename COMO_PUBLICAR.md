# Cómo publicar el curso y obtener un enlace para compartir

Esta carpeta contiene un sitio web completo y autocontenido (no necesita internet para funcionar una vez publicado, ni requiere que las personas que lo usen inicien sesión). Son 5 archivos:

- `index.html`
- `styles.css`
- `content.js`
- `chapters.js`
- `app.js`

## Opción recomendada: Netlify Drop (gratis, sin cuenta, 2 minutos)

1. Abra su navegador y vaya a **https://app.netlify.com/drop**
2. Arrastre la carpeta completa **`curso-politica-calidad-salud`** (o los 5 archivos juntos) hacia el recuadro de la página.
3. En unos segundos, Netlify le entregará un enlace público como `https://algo-al-azar.netlify.app`.
4. Copie ese enlace y compártalo por correo, WhatsApp o donde su equipo lo necesite. **Cualquier persona con el enlace puede entrar, sin necesidad de cuenta ni contraseña.**
5. (Opcional) Si crea una cuenta gratuita en Netlify, puede "reclamar" ese sitio para editarlo después o ponerle un nombre más fácil de recordar.

## Alternativas igualmente válidas

- **Intranet o servidor propio de la Secretaría de Salud / Gobernación de Antioquia:** entregue los 5 archivos a su equipo de TI para que los publiquen en cualquier servidor web interno o institucional (no requiere base de datos ni instalación especial, es un sitio 100% estático).
- **SharePoint / Google Sites / OneDrive con enlace público:** puede subir la carpeta y compartir el enlace a `index.html` con permisos de "cualquiera con el enlace puede ver".
- **GitHub Pages:** si su equipo usa GitHub, puede subir estos archivos a un repositorio y activar GitHub Pages gratis.

## Notas importantes

- El curso guarda el avance de cada persona **en su propio navegador** (no en un servidor central), por lo que cada usuario tiene su progreso independiente y privado.
- No se requiere ninguna configuración adicional, base de datos, ni conexión a internet después de cargar la página una vez (excepto para la carga inicial de los archivos).
- Si en el futuro se publica una actualización o corrección de la Política, solo es necesario editar los archivos `content.js` o `chapters.js` y volver a publicar.
