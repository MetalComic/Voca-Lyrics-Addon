<div align="center">

# 🎵 Voca Lyrics
### Sincroniza tu mundo musical con letras en tiempo real. 
#### *Una experiencia auditiva elevada.*

[![Built with WXT](https://img.shields.io/badge/Built%20with-WXT-blue?style=for-the-badge&logo=googledomains&logoColor=white)](https://wxt.dev)
[![React](https://img.shields.io/badge/React%2019-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS%204-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![TypeScript](https://img.shields.io/badge/TypeScript%205-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

</div>

---

## 🌟 Descripción

**Voca Lyrics** es una extensión de navegador moderna y minimalista diseñada para amantes de la música que desean sumergirse en las letras mientras escuchan sus plataformas favoritas. Con una integración profunda en **YouTube**, Voca Lyrics identifica automáticamente lo que estás escuchando y te presenta la letra sincronizada en un panel lateral elegante y altamente personalizable.

## ✨ Funcionalidades Principales

- 🔍 **Identificación Inteligente**: Con un solo toque, la extensión analiza los metadatos del video de YouTube (o Spotify/Deezer) para encontrar la canción exacta.
- ⏱️ **Sincronización en Tiempo Real**: Las letras se desplazan automáticamente al ritmo de la música, permitiéndote seguir cada verso sin esfuerzo.
- 🎨 **Personalización Profunda**:
  - **Temas Dinámicos**: Modos Claro, Oscuro y Sistema con acentos de color intercambiables (Classic, Orange, Vibrant, Voca).
  - **Fondos Inmersivos**: Elige entre fondos simples, gradientes animados, mallas dinámicas o incluso desenfoque basado en el arte del álbum.
  - **Tipografía a Medida**: Ajusta el tamaño de fuente y la alineación (Izquierda, Centro, Derecha) para una lectura perfecta.
- 🌍 **Soporte Multi-fuente**: Si la identificación automática falla, busca manualmente en **Last.fm** o **Deezer**.
- 🛠️ **Control de Reproducción**: Gestiona play/pausa, siguiente, anterior y bucle directamente desde el panel lateral.
- 🛡️ **Soporte para SponsorBlock**: Identifica y salta automáticamente segmentos no musicales en videos de YouTube.

## 📸 Capturas de Pantalla

<div align="center">
  <table style="border-collapse: collapse; border: none;">
    <tr>
      <td align="center" style="border: none;">
        <img src="assets/screenshots/home.png" width="220" alt="Home - Identificación"/><br/>
        <sub><b>Inicio e Identificación</b></sub>
      </td>
      <td align="center" style="border: none;">
        <img src="assets/screenshots/lyrics.png" width="220" alt="Lyrics - Sincronización"/><br/>
        <sub><b>Letras Sincronizadas</b></sub>
      </td>
      <td align="center" style="border: none;">
        <img src="assets/screenshots/settings.png" width="220" alt="Settings - Personalización"/><br/>
        <sub><b>Ajustes y Temas</b></sub>
      </td>
    </tr>
  </table>
</div>

---

## 🚀 Instalación y Desarrollo

### Requisitos
- [Bun](https://bun.sh/) (recomendado) o Node.js
- Un navegador compatible con Web Extensions (Chrome, Edge, Firefox, Brave)

### Configuración del Desarrollador
1. **Clona el repositorio**:
   ```bash
   git clone https://github.com/MetalComic/voca-lyrics.git
   cd voca-lyrics
   ```

2. **Instala las dependencias**:
   ```bash
   bun install
   ```

3. **Configura las variables de entorno**:
   Crea un archivo `.env` en la raíz (puedes basarte en `.env.example` si existe) y añade tus API keys:
   ```env
   WXT_LAST_FM_API_KEY=tu_api_key_aqui
   ```

4. **Ejecuta en modo desarrollo**:
   ```bash
   bun run dev
   ```

5. **Cargar en el navegador**:
   - Ve a `chrome://extensions/`
   - Activa el **Modo de desarrollador**.
   - Haz clic en **Cargar descomprimida** y selecciona la carpeta `.output/chrome-mv3`.

---

## 🛠️ Stack Tecnológico

Voca Lyrics utiliza las tecnologías más punteras en el ecosistema de extensiones y frontend:

- **Framework**: [WXT (Web Extension Toolbox)](https://wxt.dev/)
- **Frontend**: [React 19](https://react.dev/)
- **Estilos**: [Tailwind CSS v4](https://tailwindcss.com/) & [PostCSS](https://postcss.org/)
- **Animaciones**: [Motion (Framer Motion)](https://motion.dev/)
- **UI Components**: [Shadcn UI](https://ui.shadcn.com/) & [Radix UI](https://www.radix-ui.com/)
- **Iconos**: [Lucide React](https://lucide.dev/)
- **Estado**: [Zustand](https://zustand-demo.pmnd.rs/)

---

## 🤝 Créditos y Apoyo

Desarrollado con ❤️ por **[MetalComic](https://github.com/MetalComic)**.

Si te gusta este proyecto y quieres ayudar a mantenerlo vivo, ¡puedes apoyarme en Ko-fi!

<div align="center">

[![Support me on Ko-fi](https://img.shields.io/badge/Support%20me%20on%20Ko--fi-F16061?style=for-the-badge&logo=ko-fi&logoColor=white)](https://ko-fi.com/metalcomic)

</div>

---

## 📄 Licencia

Este proyecto es privado. Todos los derechos reservados por el autor.

---

<p align="center">
  <i>Voca Lyrics - Transformando tu forma de escuchar.</i>
</p>
