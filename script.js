// Função para gerar um CPF válido
function gerarCpf() {
    let n = [];
    
    // Gerar 9 primeiros dígitos aleatórios
    for (let i = 0; i < 9; i++) {
        n.push(Math.floor(Math.random() * 10));
    }
    
    // Calcular o 1º dígito verificador
    let d1 = calcularDigitoVerificador(n, 10);
    
    // Calcular o 2º dígito verificador
    let d2 = calcularDigitoVerificador(n.concat(d1), 11);
    
    // Formatar o CPF no formato XXX.XXX.XXX-XX
    let cpf = `${n[0]}${n[1]}${n[2]}.${n[3]}${n[4]}${n[5]}.${n[6]}${n[7]}${n[8]}-${d1}${d2}`;
    return cpf;
}

// Função para calcular o dígito verificador
function calcularDigitoVerificador(numeros, peso) {
    let soma = 0;
    for (let i = 0; i < numeros.length; i++) {
        soma += numeros[i] * (peso - i);
    }
    let resto = soma % 11;
    return resto < 2 ? 0 : 11 - resto;
}

// Função para validar o CPF gerado
function validarCpf(cpf) {
    // Remover qualquer caracter não numérico
    cpf = cpf.replace(/[^\d]+/g, '');
    
    // Verificar se o CPF tem 11 dígitos
    if (cpf.length !== 11) {
        return false;
    }
    
    // Verificar se o CPF é uma sequência repetida (ex: 111.111.111-11)
    if (/^(\d)\1{10}$/.test(cpf)) {
        return false;
    }
    
    // Validar os dois dígitos verificadores
    let n = cpf.substring(0, 9);
    let d1 = calcularDigitoVerificador(n.split(''), 10);
    let d2 = calcularDigitoVerificador(n.concat(d1).split(''), 11);
    
    return cpf === `${n}${d1}${d2}`;
}

// Ação do botão para gerar o CPF
document.getElementById('gerar-cpf').addEventListener('click', () => {
    let cpfGerado = gerarCpf();
    document.getElementById('cpf').value = cpfGerado;
    
    // Validar o CPF gerado
    let status = validarCpf(cpfGerado) ? "CPF válido!" : "CPF inválido!";
    document.getElementById('status').textContent = status;
});