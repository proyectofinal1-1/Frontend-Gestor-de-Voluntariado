import { jsPDF } from "jspdf";

// CARGAR PLANTILLA
async function cargarPlantilla() {
    const imagen = new Image();

    imagen.src = "/images/certificado-plantilla.png";

    await imagen.decode();

    return imagen;
}

// GENERAR CERTIFICADO
export async function generateCertificate(participante, actividad) {
    const plantilla = await cargarPlantilla();

    const doc = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: "a4",
    });

    const ancho = doc.internal.pageSize.getWidth();
    const alto = doc.internal.pageSize.getHeight();
    const centro = ancho / 2;

    // IMAGEN ORIGINAL DEL CERTIFICADO
    doc.addImage(plantilla, "PNG", 0, 0, ancho, alto);

    // FUNCIÓN PARA AJUSTAR EL TEXTO
    const escribirTexto = (
        texto,
        x,
        y,
        tamano,
        anchoMaximo,
        estilo = "normal",
        color = "#020100"
    ) => {
        const contenido = String(texto ?? "").trim() || "—";

        doc.setFont("helvetica", estilo);
        doc.setTextColor(color);
        doc.setFontSize(tamano);

        while (
            doc.getTextWidth(contenido) > anchoMaximo &&
            tamano > 5
        ) {
            tamano -= 0.5;
            doc.setFontSize(tamano);
        }

        doc.text(contenido, x, y, {
            align: "center",
        });
    };

    // NOMBRE Y APELLIDOS
    escribirTexto(
        participante.nombre,
        centro,
        87,
        28,
        210,
        "bold"
    );

    // NOMBRE DE LA ACTIVIDAD
    escribirTexto(
        actividad.nombre,
        centro,
        106.5,
        17,
        200,
        "bold",
        "#FF4700"
    );

    // DURACIÓN
    const horas = Number(participante.horas);

    escribirTexto(
        `${horas.toLocaleString("es-ES")} ${horas === 1 ? "hora" : "horas"
        }`,
        69,
        137,
        10,
        47,
        "normal"
    );

    // FORMATEAR FECHA
    const fechaOriginal = String(actividad.fecha ?? "");

    const fecha = /^\d{4}-\d{2}-\d{2}$/.test(fechaOriginal)
        ? fechaOriginal.split("-").reverse().join("/")
        : fechaOriginal;

    // FECHA DE PARTICIPACIÓN
    escribirTexto(
        fecha,
        143,
        136.5,
        11,
        47,
        "bold"
    );

    // CÓDIGO DEL CERTIFICADO
    const codigo = `F5-${actividad.id}-${participante.id}`;

    escribirTexto(
        codigo,
        220,
        137,
        10,
        47,
        "normal"
    );

    // NOMBRE DEL ARCHIVO
    const nombreArchivo = participante.nombre
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-");

    // DESCARGAR PDF
    doc.save(`certificado-${nombreArchivo}.pdf`);
}