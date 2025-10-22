import { useContext } from 'react';
import clsx from 'clsx';
import { SidebarContext } from './context';

type SidebarItemProps = {
  icon: React.ReactNode;
  text: string;
  active?: boolean;
  alert?: boolean;
};

export default function SidebarItem({
  icon,
  text,
  active,
  alert,
}: Readonly<SidebarItemProps>) {
  const expanded = useContext(SidebarContext);
  console.log('Contexto Recebido', expanded);
  return (
    <li
      className={clsx(
        'relative flex items-center py-2 px-3 my-1 ',
        'font-medium rounded-md cursor-pointer transition-colors group',
        `${active ? 'bg-linear-to-tr from-indigo-200 to-indigo-100 text-slate-800' : 'hover:bg-indigo-100 hover:text-slate-500 text-slate-100'}`,
      )}
    >
      {icon}
      <span
        className={`overflow-hidden transition-all duration-800 ${expanded ? 'w-48 ml-3' : 'w-0'}`}
      >
        {text}
      </span>
      {alert && (
        <div
          className={`absolute right-2 w-2 h-2 rounded bg-slate-100 ${expanded ? '' : 'top-1'}`}
        ></div>
      )}
    </li>
  );
}
