import type Endereco from "./Endereco.js"
import type Funcionario from "./Funcionario.js"
import type Telefone from "./Telefone.js"


export default class Empresa{
     public razaoSocial : string
     public nomeFantasia : string
     public cnpj : string
     public endereco : Endereco
     public funcionarios : Funcionario[]
     public telefones: Telefone[]

     constructor(razaoSocial: string, nomeFantasia: string, cnpj: string, endereco: Endereco, funcionarios: Funcionario[], telefones: Telefone[]){
          this.razaoSocial = razaoSocial
          this.nomeFantasia = nomeFantasia
          this.cnpj = cnpj
          this.endereco = endereco
          this.funcionarios = funcionarios
          this.telefones = telefones
     }

     public addFuncionario(funcionario : Funcionario){
          this.funcionarios.push(funcionario)
     }
}