# Mindful App — Proyecto listo para convertir en app móvil

Este proyecto contiene tu app de mindfulness lista para compilarse como
aplicación Android e iOS usando **Capacitor**.

---

## 1. Programas que debes instalar en tu computadora

| Programa | Para qué sirve | Dónde bajarlo |
|---|---|---|
| **Node.js** (versión 18 o superior) | Ejecutar el proyecto y sus comandos | https://nodejs.org (descarga la versión "LTS") |
| **Android Studio** | Compilar y generar el `.apk`/`.aab` para Google Play | https://developer.android.com/studio |
| **Xcode** (solo si tienes Mac) | Compilar la app para iPhone / App Store | Se descarga desde la Mac App Store |
| **Git** (opcional pero recomendado) | Guardar versiones de tu código | https://git-scm.com |

> Si no tienes Mac, puedes saltarte Xcode por ahora y compilar solo Android.
> Para iOS sin Mac, más abajo te explico la alternativa (Codemagic/Ionic Appflow).

---

## 2. Primeros pasos (una sola vez)

Abre una terminal dentro de la carpeta del proyecto (`mindful-app`) y ejecuta:

```bash
npm install
```

Esto descarga todas las librerías necesarias (React, Capacitor, íconos, etc).

Para probar que todo funciona en tu navegador antes de tocar nada nativo:

```bash
npm run dev
```

Abre el link que aparece (normalmente `http://localhost:5173`) y verifica que tu app se vea bien.

---

## 3. Preparar la app para Android

```bash
npm run build
npx cap add android
npx cap sync
npx cap open android
```

El último comando abre **Android Studio**. Ahí:
1. Espera que termine de indexar el proyecto (barra inferior)
2. Ve a `Build > Generate Signed Bundle / APK`
3. Sigue el asistente para crear una "keystore" (guárdala, la necesitarás siempre)
4. Genera el `.aab` (formato que pide Google Play)

Luego subes ese `.aab` a [Google Play Console](https://play.google.com/console)
(cuenta de desarrollador, pago único de $25 USD).

---

## 4. Preparar la app para iOS (requiere Mac)

```bash
npx cap add ios
npx cap sync
npx cap open ios
```

Esto abre **Xcode**. Ahí:
1. Selecciona tu equipo de desarrollador (Apple Developer, $99 USD/año)
2. `Product > Archive` para generar el build
3. Sube el archivo a **App Store Connect** desde el mismo Xcode

### Si no tienes Mac
Puedes usar un servicio en la nube que compila iOS sin necesitar una Mac física:
- [Codemagic](https://codemagic.io) (tiene plan gratuito limitado)
- [Ionic Appflow](https://ionic.io/appflow)

Ambos se conectan a tu repositorio de código y generan el build de iOS por ti.

---

## 5. Cada vez que cambies el código

Después de editar `src/App.jsx`, repite:

```bash
npm run build
npx cap sync
```

Y vuelve a abrir Android Studio / Xcode para generar el nuevo build.

---

## 6. Notas importantes

- Los datos (racha y diario) ahora se guardan con `localStorage`, es decir,
  quedan guardados en el propio dispositivo del usuario. Si luego quieres que
  los usuarios tengan sus datos sincronizados entre dispositivos, necesitarás
  agregar una base de datos en la nube (por ejemplo Firebase).
- El ícono y nombre de la app se configuran en `capacitor.config.json`
  (`appId` y `appName`) — cámbialos por los tuyos antes de publicar.
- Antes de publicar necesitas también un ícono de app (1024x1024 px) y
  capturas de pantalla, que las tiendas piden al subir la app.
