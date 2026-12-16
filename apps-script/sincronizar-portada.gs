/**
 * PORTADA DEL CATÁLOGO WEB — Malhuayza Motors
 * Lee la carpeta "PortadaMalhuayza" de Google Drive y escribe en la pestaña "Portada"
 * (columnas D y E) el nombre y el ID de cada imagen. Así, en la columna "Valor" basta con
 * escribir el nombre del archivo (por ejemplo: fondo-pc, fondo-movil, moto).
 *
 * Cómo instalarlo (una sola vez):
 *  1. Abre el Apps Script donde está la sincronización de fotos del catálogo (la que corre cada hora).
 *  2. Pega este archivo completo como un archivo nuevo (+ › Secuencia de comandos › "Portada").
 *  3. Al final de tu función de sincronización horaria agrega la línea:   sincronizarPortada();
 *     (o crea un activador por hora solo para sincronizarPortada).
 *  4. Ejecútalo una vez a mano para dar permisos.
 */
const PORTADA_SHEET_ID = "1CEQ4axp5YfYPoi7AMtYjZ21W7TwCQNWXTarzxrNtz28";   // Catálogo Vendedores - Malhuayza Motors
const PORTADA_CARPETA = "PortadaMalhuayza";

function sincronizarPortada() {
  const hoja = SpreadsheetApp.openById(PORTADA_SHEET_ID).getSheetByName("Portada");
  if (!hoja) return;
  const carpetas = DriveApp.getFoldersByName(PORTADA_CARPETA);
  if (!carpetas.hasNext()) return;                       // aún no existe la carpeta
  const carpeta = carpetas.next();

  const filas = [];
  const archivos = carpeta.getFiles();
  while (archivos.hasNext()) {
    const f = archivos.next();
    if (!/^image\//.test(f.getMimeType())) continue;      // solo imágenes
    try {                                                 // la web necesita poder ver la imagen
      if (f.getSharingAccess() !== DriveApp.Access.ANYONE_WITH_LINK)
        f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    } catch (e) {}
    filas.push([f.getName(), f.getId()]);
  }
  filas.sort((a, b) => a[0].localeCompare(b[0]));

  hoja.getRange("D2:E40").clearContent();
  if (filas.length) hoja.getRange(2, 4, Math.min(filas.length, 39), 2).setValues(filas.slice(0, 39));
}
