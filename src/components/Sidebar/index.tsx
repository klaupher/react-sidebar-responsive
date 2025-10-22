import logo from '../../assets/logo-white.png';
import { useEffect, useState } from 'react';
import { TbChevronLeftPipe, TbChevronRightPipe } from 'react-icons/tb';
import useMediaQuery from '../../hooks/useMediaQuery';
import { SidebarContext } from './context';

type SidebarProps = {
  children?: React.ReactNode;
};

export default function Sidebar({ children }: Readonly<SidebarProps>) {
  const isSmallScreen = useMediaQuery('(min-width: 1024px)');
  const [expanded, setExpanded] = useState<boolean>(false);

  useEffect(() => {
    setExpanded(isSmallScreen);
  }, [isSmallScreen]);

  return (
    <aside className='h-screen'>
      <nav className='h-full flex flex-col bg-blue-500 border-r border-slate-400 shadow-lg'>
        <div className='p-4 pb-2 flex gap-1 justify-center items-center'>
          <img
            src={logo}
            className={`overflow-hidden transition-all duration-800 ${expanded ? 'w-42' : 'w-0'}`}
            alt='Backoffice'
            title='Logo Backoffice'
            aria-label='Imagem do logo do Backoffice'
          />
          <button
            onClick={() => setExpanded(curr => !curr)}
            className='p-1.5 rounded-lg bg-blue-300 hover:bg-blue-100'
          >
            {expanded ? <TbChevronLeftPipe /> : <TbChevronRightPipe />}
          </button>
        </div>
        <SidebarContext.Provider value={expanded}>
          <ul className='flex-1 px-3'>{children}</ul>
        </SidebarContext.Provider>
      </nav>
    </aside>
  );
}
