type Aluno = {
    nome: string;
    cursos: string[];
    idade: number;
}

const alunos: Aluno[] = [
    {
        nome: "Carlos",
        cursos: ["Front-end", "UX/UI"],
        idade: 27,
    },
    {
        nome: "Ana",
        cursos: ["Front-end", "Python"],
        idade: 23,
    },
];

alunos.push({
    nome: "Julia",
    cursos: ["Arquitetura"],
    idade: 29,
});

const novoAluno: Aluno = {
    nome: "Lucas",
    cursos: [],
    idade: 32,
}

function exibeAluno(aluno: Aluno) {
    console.log(aluno.nome);
}