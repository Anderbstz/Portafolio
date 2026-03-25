const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
    // 1. Evitar solicitud de favicon.ico
    if (req.url === '/favicon.ico') {
        res.writeHead(204);
        res.end();
        return;
    }

    // 2. Determinar el nombre del archivo
    let fileName = req.url;
    // Remove query parameters or hash from requested URL if present
    const questionMarkIndex = fileName.indexOf('?');
    if (questionMarkIndex !== -1) {
        fileName = fileName.substring(0, questionMarkIndex);
    }
    const hashIndex = fileName.indexOf('#');
    if (hashIndex !== -1) {
        fileName = fileName.substring(0, hashIndex);
    }

    if (fileName === '/') {
        fileName = '/index.html';
    } else if (!path.extname(fileName)) {
        // Enforce Next.js default behavior for clean URLs (if any exist)
        fileName += '.html';
    }

    // 3. Obtener la ruta absoluta del archivo en la carpeta 'out' (generada por Next.js)
    const filePath = path.join(__dirname, 'out', fileName);

    // 4. Leer el archivo solicitado y responder
    fs.readFile(filePath, (err, content) => {
        if (err) {
            if (err.code === 'ENOENT') {
                res.writeHead(404, { 'Content-Type': 'text/html' });
                res.end('<h1>404 - Archivo no encontrado</h1>');
            } else {
                res.writeHead(500, { 'Content-Type': 'text/html' });
                res.end('<h1>500 - Error del servidor</h1>');
            }
        } else {
            // Determinar el Content-Type basado en la extensión
            const ext = path.extname(filePath);
            let contentType = 'text/html';

            switch (ext) {
                case '.js':
                    contentType = 'text/javascript';
                    break;
                case '.css':
                    contentType = 'text/css';
                    break;
                case '.json':
                    contentType = 'application/json';
                    break;
                case '.png':
                    contentType = 'image/png';
                    break;
                case '.jpg':
                case '.jpeg':
                    contentType = 'image/jpeg';
                    break;
                case '.svg':
                    contentType = 'image/svg+xml';
                    break;
                case '.ico':
                    contentType = 'image/x-icon';
                    break;
                case '.woff':
                    contentType = 'font/woff';
                    break;
                case '.woff2':
                    contentType = 'font/woff2';
                    break;
                case '.txt':
                    contentType = 'text/plain';
                    break;
                case '.pdf':
                    contentType = 'application/pdf';
                    break;
            }

            // 5. Enviar la respuesta al cliente
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content);
        }
    });
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Servidor en funcionamiento en http://localhost:${PORT}`);
});
