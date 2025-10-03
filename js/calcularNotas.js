//Esperando o carregamento do HTML (não obrigatório)
document.addEventListener('DOMContentLoaded', () => {
    //recuperar o formulário
    const form = document.querySelector('#dados');
    
    //recuperar o elemento tbody
    const historico = document.querySelector('.historico');

    //cancelando o evento padrão e criando a função
    form.addEventListener('submit', (e) => {
        //cancelar o envio
        e.preventDefault();

        const nomeAluno = document.querySelector('#nomeAluno').value.trim();
        const disciplina = document.querySelector('#disciplina').value;
    

    //validando a disciplina
    if(disciplina === '0'){
        alert('Selecione uma disciplina válida');
        document.querySelector('#disciplina').focus();
        return;
    }

    //pegando os checkpoints
    const ckp = [
        Number(document.querySelector('#ckp01').value),
        Number(document.querySelector('#ckp02').value),
        Number(document.querySelector('#ckp03').value),
    ]

    //pegando as sprints e a gs
    const sprint01 = Number(document.querySelector('#sprint01').value);
    const sprint02 = Number(document.querySelector('#sprint02').value);
    const globalSolution = Number(document.querySelector('#globalSolution').value);
    

    //definir as duas maiores sprints
    //no sort passamos dois parâmetros (a,b)
    //depois fizemos uma conta b - a
    //se b - a for positivo == b vem antes do a
    //se b - a for negativo == a vem antes do b
    const [maior, segundo] = [...ckp].sort((a, b) => b - a);
    const mediaCheckpoint = ((maior + segundo) / 2)*.4;
    const mediaSprint = ((sprint01 + sprint02) / 2)*.6;
    
    const mediaSemestral = (((mediaCheckpoint + mediaSprint)*.4) + globalSolution * .6)

    //criar a tr
    const tr = document.createElement('tr');

    //inserir os dados dentro da tr
    tr.innerHTML = `
        <td>${nomeAluno}</td>
        <td>${disciplina}</td>
        <td>${ckp[0].toFixed(1)}</td>
        <td>${ckp[1].toFixed(1)}</td>
        <td>${mediaCheckpoint.toFixed(1)}</td>
        <td>${sprint01.toFixed(1)}</td>
        <td>${sprint02.toFixed(1)}</td>
        <td>${mediaSprint.toFixed(1)}</td>
        <td>${globalSolution.toFixed(1)}</td>
        <td>${mediaSemestral.toFixed(1)}</td>
    `

    //inserir a tr no tbody
    historico.prepend(tr)

    //limpar o formulário
    form.reset();

    //foco no campo nome
    form.nomeAluno.focus();
    })
})

