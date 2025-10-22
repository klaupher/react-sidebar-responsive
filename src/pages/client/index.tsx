import { createFileRoute, Link } from '@tanstack/react-router';
import {
  type ClientDetail,
  getClientList,
} from '../../services/client.service';
import clsx from 'clsx';

export const Route = createFileRoute('/client/')({
  component: ClientList,
  loader: getClientList,
});

function ClientList() {
  const clients = Route.useLoaderData();
  return (
    <div>
      {clients.map((client: ClientDetail) => (
        <div
          className={clsx(
            'py-2 px-2',
            'flex gap-2 items-center justify-between',
          )}
          key={client.idClient}
        >
          <Link
            to={'/client/$id'}
            params={{
              id: client.idClient.toString(),
            }}
          >
            {client.nameEnterprise}
          </Link>
        </div>
      ))}
    </div>
  );
}
