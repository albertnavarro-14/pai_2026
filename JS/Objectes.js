// EXERCICIS D'OBJECTES 
// 1. Exemple inicial: funció constructora Cotxe (corregit)
// function Cotxe(m, c, cc) {
//   // Propietats
//   this.marca = m;
//   this.color = c;
//   this.cc = cc;
//
//   // Mètodes
//   this.potent = function () {
//     let text = "";
//     if (this.cc > 1500) {
//       text = "Molt potent!";
//     } else {
//       text = "Normalet";
//     }
//     return text;
//   };
// }
//
// const cotxe1 = new Cotxe("Seat", "groc", 1500);
// const cotxe2 = new Cotxe("Opel", "blanc", 1800);
//
// document.write(cotxe1.cc);
// document.write("<br>");
// document.write(cotxe1.potent());
// document.write("<br>");
// document.write(cotxe2.potent());
//
// // 2. Exemple amb sintaxi ES6: class Cotxe (corregit)
// class Cotxe {
//   constructor(m, c, cc) {
//     // Propietats
//     this.marca = m;
//     this.color = c;
//     this.cc = cc;
//   }
//
//   // Mètode
//   potent() {
//     let text = "";
//     if (this.cc > 1500) {
//       text = "Molt potent!";
//     } else {
//       text = "Normalet";
//     }
//     return text;
//   }
// }
//
// const cotxe = new Cotxe("Opel", "blanc", 1500);
// document.write("Marca: " + cotxe.marca + "<br>");
// document.write("Potència: " + cotxe.potent());
//
// // 3. Programa complet i resolució dels dos exercicis (Empresa i Paquet)
// // 1. Definició de les classes
// class Empresa {
//   constructor(nom, adreca) {
//     this.nom = nom;
//     this.adreca = adreca;
//     this.deute = 0; // Quan creem l'empresa té deute 0
//   }
//
//   incrementaDeute(n) {
//     this.deute += n;
//   }
//
//   totPagat() {
//     this.deute = 0;
//   }
// }
//
// class Paquet {
//   constructor(origen, destinacio, cost) {
//     this.origen = origen;         // Objecte Empresa
//     this.destinacio = destinacio; // Objecte Empresa
//     this.cost = cost;
//     this.lliurat = false;
//   }
//
//   lliuramentFet() {
//     if (!this.lliurat) {
//       this.origen.incrementaDeute(this.cost);
//       this.lliurat = true;
//     }
//   }
// }
//
// // 2. Funcions de llistat base
// function llistarEmpreses(empreses) {
//   document.write("<h3>Llistat de totes les empreses</h3>");
//   for (let i = 0; i < empreses.length; i++) {
//     const emp = empreses[i];
//     document.write(
//       `Nom: ${emp.nom} | Adreça: ${emp.adreca} | Deute: ${emp.deute} €<br>`
//     );
//   }
// }
//
// function llistarPaquets(paquets) {
//   document.write("<h3>Llistat de tots els paquets</h3>");
//   for (let i = 0; i < paquets.length; i++) {
//     const p = paquets[i];
//     document.write(
//       `Origen: ${p.origen.nom} | Destinació: ${p.destinacio.nom} | Cost: ${p.cost} € | Lliurat: ${p.lliurat ? "Sí" : "No"}<br>`
//     );
//   }
// }
//
// // --- RESOLUCIÓ DELS EXERCICIS ---
//
// // Exercici 1: Llistat de les empreses que tenen deutes pendents
// function llistarEmpresesAmbDeute(empreses) {
//   document.write("<h3>Exercici 1: Empreses amb deutes pendents</h3>");
//   let hiHaDeutes = false;
//
//   for (let i = 0; i < empreses.length; i++) {
//     const emp = empreses[i];
//     if (emp.deute > 0) {
//       document.write(
//         `Empresa: ${emp.nom} | Deute pendent: ${emp.deute} €<br>`
//       );
//       hiHaDeutes = true;
//     }
//   }
//
//   if (!hiHaDeutes) {
//     document.write("No hi ha cap empresa amb deutes pendents.<br>");
//   }
// }
//
// // Exercici 2: Llistat dels paquets pendents de ser lliurats
// function llistarPaquetsPendents(paquets) {
//   document.write("<h3>Exercici 2: Paquets pendents de lliurar</h3>");
//   let hiHaPendents = false;
//
//   for (let i = 0; i < paquets.length; i++) {
//     const p = paquets[i];
//     if (!p.lliurat) {
//       document.write(
//         `Origen: ${p.origen.nom} | Destinació: ${p.destinacio.nom} | Cost: ${p.cost} €<br>`
//       );
//       hiHaPendents = true;
//     }
//   }
//
//   if (!hiHaPendents) {
//     document.write("No hi ha cap paquet pendent de lliurar.<br>");
//   }
// }
//
// // 3. Definició de les dades (3 empreses i 4 paquets)
// const emp1 = new Empresa("Logística Nord", "C/ Indústria, 12");
// const emp2 = new Empresa("Comercial Soler", "Av. Diagonal, 240");
// const emp3 = new Empresa("Serveis Mediterrani", "C/ Marina, 88");
//
// const empreses = [emp1, emp2, emp3];
//
// const p1 = new Paquet(emp1, emp2, 45);
// const p2 = new Paquet(emp2, emp3, 30);
// const p3 = new Paquet(emp1, emp3, 60);
// const p4 = new Paquet(emp3, emp1, 25);
//
// const paquets = [p1, p2, p3, p4];
//
// // 4. Execució del programa
// llistarEmpreses(empreses);
// llistarPaquets(paquets);
//
// // Lliurament de dos paquets
// p1.lliuramentFet();
// p2.lliuramentFet();
//
// document.write("<hr>");
// document.write("<em>S'han lliurat dos paquets (p1 i p2).</em>");
//
// // Llistar de nou les empreses per veure l'impacte en els deutes
// llistarEmpreses(empreses);
//
// // Crida als dos exercicis
// llistarEmpresesAmbDeute(empreses);
// llistarPaquetsPendents(paquets);