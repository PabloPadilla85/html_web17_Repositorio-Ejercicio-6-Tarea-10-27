import {superheroe,usuario} from "./helpers.js";

/*
console.log(`Mi nombre es ${superheroe.nombre} y soy ${superheroe.alias}`)
console.log(`Usuario: ${usuario.username}`)
console.log(`Email: ${usuario.email}`)
console.log(`Compañia: ${usuario.company.name}`)
*/

const {nombre,alias} = superheroe;
const {username,email,company} = usuario;


console.log(`Mi nombre es ${nombre} y soy ${alias}`)
console.log(`Usuario: ${username}`);
console.log(`Email: ${email}`);
console.log(`Compañia: ${company.name}`);