import { Outlet, createRootRoute } from '@tanstack/react-router';
import Sidebar from '../components/Sidebar';

import { HiOutlineHomeModern } from 'react-icons/hi2';
import { LuLayoutDashboard } from 'react-icons/lu';
import { PiCalendarDuotone } from 'react-icons/pi';
import { FaTasks } from 'react-icons/fa';
import {
  TbHelpCircle,
  TbReportAnalytics,
  TbSettings,
  TbSticker2,
} from 'react-icons/tb';
import SidebarItem from '../components/Sidebar/SidebarItem';

export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  return (
    <>
      <div className='flex'>
        <Sidebar>
          <SidebarItem
            icon={<HiOutlineHomeModern size={20} />}
            text='Home'
            alert
          />
          <SidebarItem
            icon={<LuLayoutDashboard size={20} />}
            text='Dashboard'
          />
          <SidebarItem icon={<TbSticker2 size={20} />} text='Projects' alert />
          <SidebarItem icon={<PiCalendarDuotone size={20} />} text='Calendar' />
          <SidebarItem icon={<FaTasks size={20} />} text='Task' />
          <SidebarItem
            icon={<TbReportAnalytics size={20} />}
            text='Reporting'
          />
          <hr className='my-3' />
          <SidebarItem icon={<TbSettings size={20} />} text='Settings' />
          <SidebarItem icon={<TbHelpCircle size={20} />} text='Help' />
        </Sidebar>
      </div>
      <Outlet />
    </>
  );
}
