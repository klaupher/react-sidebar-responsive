export type ClientDetail = {
  idClient: number;
  nameEnterprise: string;
  userAccountId: string;
  documentNumber: string;
  branchNumber: number;
  accountNumber: number;
  active: boolean;
  closeAccountAt?: string;
};

export async function getClientList(): Promise<ClientDetail[]> {
  const response = await fetch(`http://localhost:5147/teste`).then(response =>
    response.json(),
  );

  return response.result;
}

export async function getClient(id: number): Promise<ClientDetail> {
  const result = await getClientList();
  const client = result.find(client => client.idClient === id);
  if (!client) {
    throw new Error(`Client with id ${id} not found`);
  }
  console.log('Retorno da função getCliente', client);
  return client;
}
