const soap = require('soap');
const express = require('express');
const fs = require('fs');
const path = require('path');
const calculatorService = require('./Service/ServiceSoap'); // Importation du service
const app = express();
const PORT = 8000;

// Lire le fichier WSDL
const wsdlPath = path.join(__dirname, 'Soap', 'calculator.wsdl');
const wsdl = fs.readFileSync(wsdlPath, 'utf8');

// Démarrer le serveur
app.listen(PORT, function() {
  console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
  
  // Créer le service SOAP
  const server = soap.listen(app, '/calculator', calculatorService, wsdl);
  
  console.log(`🚀 WSDL disponible sur http://localhost:${PORT}/calculator?wsdl`);

  // Log des requêtes entrantes (debug)
  server.log = function(type, data) {
    console.log(`[${type}]`, data);
  };
});