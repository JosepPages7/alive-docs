---
title: Declaración de privacidad
description: Cómo tratan los datos ALive Analysis, ALive AI y este sitio web.
permalink: /es/privacy/
lang: es
---

# Declaración de privacidad

Última actualización: 1 de enero de 2027 · [English](../../privacy/)

Esta declaración cubre ALive Analysis y ALive AI, dos aplicaciones para Microsoft Dynamics 365 Business Central publicadas por Pages'7, y este sitio web.

## En resumen

- ALive Analysis no envía sus datos del negocio a ningún sitio. Pages'7 nunca los ve.
- ALive AI, una aplicación aparte y opcional, envía metadatos al proveedor de IA que elija su administrador, con la clave propia de su empresa. Si su administrador lo permite, los usuarios también pueden enviar imágenes que adjunten. Pages'7 no recibe nada de ello.
- Este sitio web no usa cookies, no tiene analítica ni formularios.

## ALive Analysis

- Se ejecuta dentro de su entorno de Business Central. Los Workspaces, los valores de filtro guardados y las instantáneas se guardan en tablas de Business Central de su propio tenant. Pages'7 no tiene acceso a ellos.
- No hace ninguna llamada propia al exterior: ni a Pages'7 ni a ningún otro servidor.
- Las exportaciones a Excel o CSV se generan en el navegador del usuario y se quedan con ese usuario. Solo pueden hacerlas los usuarios que tienen el propio permiso de exportación de Business Central.
- Señales de uso y de errores: la aplicación registra recuentos, duraciones y categorías fijas (por ejemplo, cuántos Datasets tuvo una ejecución y cuánto tardó) a través de la telemetría de Business Central. Nunca contienen un valor de un registro, un filtro, un nombre ni el texto de un error. Van a la telemetría de su entorno si su administrador la ha configurado, y pueden ir también al recurso de Azure Application Insights de Pages'7, junto con los identificadores técnicos que Business Central añade a toda señal de una aplicación, como el tenant y el entorno. Pages'7 solo los usa para entender cómo se usa la aplicación y para corregir errores.

## ALive AI (opcional)

- ALive AI es una aplicación aparte. Sin ella, nunca se contacta con ningún servicio de IA.
- Cuando un usuario pide algo al asistente, ALive AI envía una petición al proveedor que haya configurado su administrador (Anthropic, Azure OpenAI, Google Gemini, Mistral, OpenAI o un endpoint compatible con su API), con la clave propia de su empresa. El proveedor trata la petición según sus propias condiciones y su declaración de privacidad.
- Una petición contiene metadatos: definiciones de tablas y campos, definiciones de Workspaces, scripts y el texto que escribe el usuario. Nunca contiene una fila devuelta por una consulta, un informe o un script. Los valores de un Workspace o script existente se sustituyen por marcadores antes de enviar nada, salvo que el usuario elija enviar un script tal cual. Como el texto que escribe el usuario se envía tal cual, no debería incluir datos personales. En una pregunta sobre los datos de un Workspace, los nombres que la aplicación reconoce en los datos cargados se sustituyen antes por marcadores. Todo lo demás se envía tal cual, incluidos los nombres mal escritos y los que también son palabras de uso común o forman parte del título de una columna o de un Dataset.
- Las imágenes están desactivadas de forma predeterminada. Si su administrador las permite, los usuarios pueden adjuntar imágenes de una muestra (como una captura de un informe) para describir un Workspace. Una imagen se envía tal cual, con los datos del negocio o personales que muestre, y se avisa al usuario cada vez antes de enviarla. ALive AI descarta lo que una cámara guarda en el archivo, como el lugar, y no conserva la imagen en Business Central. La descripción que devuelve el proveedor es texto y queda registrada como cualquier otra respuesta.
- Cada petición queda registrada en su Business Central (cuándo, quién, qué proveedor y qué se envió y recibió), para que su administrador pueda leerla. En lugar de una imagen, el registro solo tiene su tamaño. Las entradas del registro se eliminan tras el periodo de retención que fije su administrador (90 días de forma predeterminada).
- La clave del proveedor se guarda cifrada en el almacenamiento aislado de Business Central. Nunca se escribe en un registro ni se vuelve a mostrar.
- Pages'7 no recibe ninguna petición, respuesta ni clave.

## Obtener las aplicaciones

Cuando las aplicaciones estén en Microsoft AppSource, Microsoft se encargará de la compra, la facturación y las pruebas según la [Declaración de privacidad de Microsoft](https://privacy.microsoft.com/es-es/privacystatement). Microsoft puede compartir con Pages'7 los datos de contacto que un cliente facilite al obtener una aplicación.

## Este sitio web

- Está alojado en GitHub Pages. GitHub puede registrar datos técnicos, como direcciones IP, para prestar y proteger el servicio ([declaración de privacidad de GitHub](https://docs.github.com/es/site-policy/privacy-policies/github-general-privacy-statement)).
- No usa cookies y no tiene analítica, seguimiento, scripts ni fuentes de terceros, ni formularios.

## Cambios

Esta página cambia cuando cambia lo que las aplicaciones hacen con los datos. La fecha del principio indica la última versión.

## Contacto

Pages'7 · [github.com/JosepPages7](https://github.com/JosepPages7)
