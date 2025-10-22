import { createFileRoute, redirect } from '@tanstack/react-router';
import { getClient } from '../../services/client.service';

export const Route = createFileRoute('/client/$id')({
  component: ClientDetail,
  loader: async ({ params }) => {
    if (Number.isNaN(Number(params.id))) {
      alert('Invalid Pokemon ID');
      throw redirect({
        to: '/client',
      });
    }

    return await getClient(Number(params.id));
  },
});

function ClientDetail() {
  const client = Route.useLoaderData();
  console.log(client);

  return (
    <div>
      {JSON.stringify(client, null, 2)}
      <span>{`Nome: ${client.nameEnterprise} - User Account ID: ${client.userAccountId}`}</span>
    </div>
  );
}
