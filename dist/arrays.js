"use strict";

var alunos = [{
  nome: "Ana",
  nota: 7
}, {
  nome: "Bruno",
  nota: 5
}, {
  nome: "Carla",
  nota: 8
}, {
  nome: "Daniel",
  nota: 4
}, {
  nome: "Eduardo",
  nota: 6
}];
var alunosAprovados = function alunosAprovados(lista) {
  return lista.filter(function (aluno) {
    return aluno.nota >= 6;
  });
};
console.log(alunosAprovados(alunos));