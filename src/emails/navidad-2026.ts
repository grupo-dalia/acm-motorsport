/**
 * Correo de Navidad 2026 (HTML con tablas y estilos en línea para que se vea bien en Gmail, Outlook y el móvil).
 * Dos públicos: el Club ACM (newsletter, con doble confirmación) y los clientes de la tienda anterior.
 * Lo envía el panel (/admin) con `sendBatch`; cada persona recibe su propio enlace de baja.
 */
export type Audience = "club" | "clientes";

export const navidad2026 = {
  id: "navidad-2026",
  subject: "Para Reyes, pide antes del 16 de diciembre (y un 10 % para ti)",
  html(audience: Audience, unsubscribe: string) {
    const intro =
      audience === "club"
        ? `      <p style="margin:0 0 16px;">Soy Andrés, de ACM Motorsport. Cuando te apuntaste al Club te prometí escribirte solo cuando hubiera algo que contar. Pues llega Navidad y hay algo: la tienda tiene camisetas y sudaderas nuevas, cada una impresa para quien la pide, y el envío es gratis hasta Reyes.</p>`
        : `      <p style="margin:0 0 16px;">Soy Andrés, de ACM Motorsport. Te escribo porque en su día compraste en la tienda, y la tienda ha cambiado bastante: ahora tiene web nueva, camisetas nuevas y cada prenda se imprime para el que la pide.</p>`;
    const why = audience === "club" ? "Te escribimos porque te apuntaste al Club ACM." : "Te escribimos porque compraste en ACM Motorsport.";
    const badge = audience === "club" ? "PARA EL CLUB ACM" : "SOLO PARA CLIENTES";
    return `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Regala gasolina · ACM Motorsport</title>
</head>
<body style="margin:0;padding:0;background:#eef1f7;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">Envío gratis hasta Reyes y un código solo para clientes: REYES10.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#eef1f7;">
<tr><td align="center" style="padding:24px 12px;">
  <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#ffffff;border-radius:8px;overflow:hidden;font-family:Arial,Helvetica,sans-serif;color:#0a1a44;">

    <tr><td style="background:#0a1a44;padding:18px 28px;">
      <span style="font:italic 900 22px Arial,Helvetica,sans-serif;color:#ffffff;letter-spacing:1px;">AC<span style="color:#e3141e;">M</span></span>
      <span style="font:italic 700 13px Arial,Helvetica,sans-serif;color:#c9d3ee;letter-spacing:4px;margin-left:6px;">MOTORSPORT</span>
    </td></tr>

    <tr><td>
      <a href="https://www.acmmotorsport.com/navidad?utm_source=email&utm_medium=email&utm_campaign=navidad-2026"><img src="https://www.acmmotorsport.com/og/navidad" width="600" alt="Regala gasolina: camisetas y sudaderas de ACM Motorsport. Envío gratis hasta Reyes." style="display:block;width:100%;height:auto;border:0;"></a>
    </td></tr>

    <tr><td style="padding:32px 28px 8px;font-size:17px;line-height:1.6;">
      <p style="margin:0 0 16px;">Hola,</p>
${intro}
      <p style="margin:0 0 16px;">Si tienes a alguien en la lista de regalos que tiene un 4x4, sigue el Dakar o no se pierde una carrera, esto le va a gustar más que otro par de calcetines.</p>
    </td></tr>

    <tr><td style="padding:8px 28px 8px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#0a1a44;border-radius:8px;">
        <tr><td style="padding:22px 24px;color:#ffffff;">
          <p style="margin:0;font-size:13px;letter-spacing:2px;color:#c9d3ee;">${badge}</p>
          <p style="margin:6px 0 0;font:italic 900 38px Arial,Helvetica,sans-serif;color:#ffffff;letter-spacing:2px;">REYES10</p>
          <p style="margin:6px 0 0;font-size:15px;line-height:1.5;color:#c9d3ee;">10 % en tu pedido hasta el 6 de enero. Escríbelo en la cesta, antes de pagar. Y el envío es gratis.</p>
        </td></tr>
      </table>
    </td></tr>

    <tr><td style="padding:24px 28px 4px;">
      <p style="margin:0 0 12px;font-weight:bold;font-size:17px;">Plazos (España peninsular y Baleares)</p>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:16px;">
        <tr><td style="padding:8px 0;border-top:1px solid #dfe4ef;">Para <b>Navidad</b></td><td align="right" style="padding:8px 0;border-top:1px solid #dfe4ef;">pide antes del <b>domingo 6 de diciembre</b></td></tr>
        <tr><td style="padding:8px 0;border-top:1px solid #dfe4ef;">Para <b>Reyes</b></td><td align="right" style="padding:8px 0;border-top:1px solid #dfe4ef;">pide antes del <b>miércoles 16 de diciembre</b></td></tr>
        <tr><td style="padding:8px 0;border-top:1px solid #dfe4ef;border-bottom:1px solid #dfe4ef;">Envío</td><td align="right" style="padding:8px 0;border-top:1px solid #dfe4ef;border-bottom:1px solid #dfe4ef;"><b>gratis</b> hasta el 6 de enero</td></tr>
      </table>
    </td></tr>

    <tr><td style="padding:24px 22px 8px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
        <tr>
          <td width="50%" valign="top" style="padding:6px;">
            <a href="https://www.acmmotorsport.com/tienda/camiseta-mas-barro-menos-asfalto?utm_source=email&utm_medium=email&utm_campaign=navidad-2026" style="text-decoration:none;color:#0a1a44;">
              <img src="https://files.cdn.printful.com/files/677/67729f7aa9c5adeaa12e781fdfe8c724_preview.png" width="266" alt="Camiseta Más Barro, Menos Asfalto" style="display:block;width:100%;height:auto;border:0;border-radius:6px;background:#f4f6fa;">
              <p style="margin:8px 0 0;font-size:15px;font-weight:bold;">Más Barro, Menos Asfalto</p>
            </a>
          </td>
          <td width="50%" valign="top" style="padding:6px;">
            <a href="https://www.acmmotorsport.com/tienda/camiseta-mas-gas-menos-drama?utm_source=email&utm_medium=email&utm_campaign=navidad-2026" style="text-decoration:none;color:#0a1a44;">
              <img src="https://files.cdn.printful.com/files/953/95318c3d46c258528582ea186f054d76_preview.png" width="266" alt="Camiseta Más Gas, Menos Drama" style="display:block;width:100%;height:auto;border:0;border-radius:6px;background:#f4f6fa;">
              <p style="margin:8px 0 0;font-size:15px;font-weight:bold;">Más Gas, Menos Drama</p>
            </a>
          </td>
        </tr>
        <tr>
          <td width="50%" valign="top" style="padding:6px;">
            <a href="https://www.acmmotorsport.com/tienda/f-alonso-world-champions?utm_source=email&utm_medium=email&utm_campaign=navidad-2026" style="text-decoration:none;color:#0a1a44;">
              <img src="https://files.cdn.printful.com/files/56d/56dcf4d417033328f3201c2f242d755b_preview.png" width="266" alt="Camiseta Blue Era" style="display:block;width:100%;height:auto;border:0;border-radius:6px;background:#f4f6fa;">
              <p style="margin:8px 0 0;font-size:15px;font-weight:bold;">Blue Era</p>
            </a>
          </td>
          <td width="50%" valign="top" style="padding:6px;">
            <a href="https://www.acmmotorsport.com/tienda/sudadera-overland-division-4x4?utm_source=email&utm_medium=email&utm_campaign=navidad-2026" style="text-decoration:none;color:#0a1a44;">
              <img src="https://files.cdn.printful.com/files/8ae/8ae24512ebbfdb1e25bb661b475fd2af_preview.png" width="266" alt="Sudadera Overland Division 4x4" style="display:block;width:100%;height:auto;border:0;border-radius:6px;background:#f4f6fa;">
              <p style="margin:8px 0 0;font-size:15px;font-weight:bold;">Sudadera Overland Division</p>
            </a>
          </td>
        </tr>
      </table>
    </td></tr>

    <tr><td align="center" style="padding:20px 28px 32px;">
      <a href="https://www.acmmotorsport.com/navidad?utm_source=email&utm_medium=email&utm_campaign=navidad-2026" style="display:inline-block;background:#e3141e;color:#ffffff;text-decoration:none;font-weight:bold;font-size:17px;padding:15px 30px;border-radius:6px;">Ver todos los regalos</a>
    </td></tr>

    <tr><td style="padding:0 28px 28px;font-size:16px;line-height:1.6;">
      <p style="margin:0 0 12px;">Cada pedido ayuda a llevar mi Pajero de 1989 un poco más cerca del Dakar, así que gracias por estar ahí desde antes.</p>
      <p style="margin:0;">Andrés Cubero<br><span style="color:#5b6a8f;">ACM Motorsport</span></p>
    </td></tr>

    <tr><td style="background:#f4f6fa;padding:18px 28px;font-size:12px;line-height:1.6;color:#5b6a8f;">
      ${why} Si no quieres recibir más correos, <a href="${unsubscribe}" style="color:#5b6a8f;">date de baja aquí</a> y no te volveremos a escribir.<br>
      ACM Motorsport · <a href="https://www.acmmotorsport.com" style="color:#5b6a8f;">acmmotorsport.com</a> · <a href="https://www.acmmotorsport.com/legal/privacidad" style="color:#5b6a8f;">Privacidad</a>
    </td></tr>

  </table>
</td></tr>
</table>
</body>
</html>
`;
  },
  text(audience: Audience, unsubscribe: string) {
    return [
      "Hola,",
      "",
      audience === "club"
        ? "Soy Andrés, de ACM Motorsport. Llega Navidad: camisetas y sudaderas del equipo, impresas para cada pedido, y envío gratis hasta Reyes."
        : "Soy Andrés, de ACM Motorsport. La tienda tiene web nueva y camisetas nuevas, y el envío es gratis hasta Reyes.",
      "",
      "Tu código: REYES10 (10 % hasta el 6 de enero). Escríbelo en la cesta antes de pagar.",
      "",
      "Para Navidad, pide antes del domingo 6 de diciembre. Para Reyes, antes del miércoles 16 de diciembre.",
      "",
      "Todos los regalos: https://www.acmmotorsport.com/navidad",
      "",
      "Andrés Cubero · ACM Motorsport",
      "",
      `Darte de baja: ${unsubscribe}`,
    ].join("\n");
  },
};
