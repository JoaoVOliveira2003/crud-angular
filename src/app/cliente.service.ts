import { Injectable } from '@angular/core';
import { Cliente } from './cadastro/cliente';

@Injectable({
  providedIn: 'root',
})
export class ClienteService {
  static REPO_CLIENTES = '_CLIENTES';

  constructor() {}

  salvar(client: Cliente) {
    const storage = this.obterStorage();
    storage.push(client)
    localStorage.setItem(ClienteService.REPO_CLIENTES,JSON.stringify(storage))
  }

  pesquisarCliente(nome:string):Cliente[]{
    return this.obterStorage();
  }

private obterStorage(): Cliente[] {
  const repositorioClientes = localStorage.getItem(
    ClienteService.REPO_CLIENTES
  );

  if (repositorioClientes) {
    return JSON.parse(repositorioClientes);
  }

  const clientes: Cliente[] = [];
  localStorage.setItem(
    ClienteService.REPO_CLIENTES,
    JSON.stringify(clientes)
  );

  return clientes;
}
}
