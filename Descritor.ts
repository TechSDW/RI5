import type Empresa from "./Empresa.js";

export default class Descritor{
     public descricao: string = "";

     public descrever(empresa: Empresa){
          this.descricao = 
          `
          Razão Social: ${empresa.razaoSocial}
          Nome fantasia: ${empresa.nomeFantasia}
          CNPJ: ${empresa.cnpj}
          Endereco
          Rua: ${empresa.endereco.rua} Bairro: ${empresa.endereco.bairro} Cidade: ${empresa.endereco.cidade} Numero: ${empresa.endereco.numero}

          Funcionários:
          `
          empresa.funcionarios.forEach(e => {
               this.descricao += 
               `
               Nome: ${e.nome}
               Matricula: ${e.matricula}
               CPF: ${e.cpf}
               Rua: ${e.endereco.rua} Bairro: ${e.endereco.bairro} Cidade: ${e.endereco.cidade} Numero: ${e.endereco.numero}
               `
          });

          console.log(this.descricao);
     }
}