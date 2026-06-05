import { formatCpf, isValidCpf, validarCpf } from "../src/index.js";

const cpf = "529.982.247-25";

console.log(isValidCpf(cpf)); // true
console.log(validarCpf("52998224725")); // true
console.log(formatCpf("52998224725")); // "529.982.247-25"
