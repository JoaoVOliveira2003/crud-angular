import {v4 as uuid} from 'uuid'

export class Cliente{
   id?:string;
   nome?:string;
   cpf?:string;
   dataNascimento?:string;
   email?:string;

   static newClient(){
      const client = new Cliente();
      client.id = uuid();
      return client;
   }
}