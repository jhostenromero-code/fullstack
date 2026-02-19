const http = require("http");

http.createServer((req, res) => {

    if (req.url === "/aprendiz") {

        const aprendiz = {
            nombre: "JEEY.EZZ",
            formacion: "ADSO",
            centro: "industria y construccion"
        };

        const data = JSON.stringify(aprendiz);

        res.writeHead(200, {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*"
        });
                                                                                
        res.end(data);

    } else if(req.url === "/usuario"){
    
        const usuario = {
            nombre: "JEEY.EZZ",
            rol: "ingeniero",
            activo: true
        };

        const data = JSON.stringify(usuario);

        res.writeHead(200, {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*"
        });

        res.end(data);
    }

}).listen(3000);

console.log("Backend corriendo en http://localhost:3003");