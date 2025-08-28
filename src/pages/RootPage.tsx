import React, { useState } from 'react';
import { TabsBar, TabContent } from '@grafana/ui';
import { UsersPage } from './UsersPage';
import { TypesPage } from './TypesPage';
import { ConfigPage } from './ConfigPage';

export const RootPage: React.FC = () => {
  const [tab, setTab] = useState<'users' | 'types' | 'config'>('users');

  return (
    <div style={{ padding: 16 }}>
      <TabsBar>
        <a className={`tab-item ${tab === 'users' ? 'active' : ''}`} onClick={() => setTab('users')}>
          Usuários
        </a>
        <a className={`tab-item ${tab === 'types' ? 'active' : ''}`} onClick={() => setTab('types')}>
          Tipos
        </a>
        <a className={`tab-item ${tab === 'config' ? 'active' : ''}`} onClick={() => setTab('config')}>
          Configuração
        </a>
      </TabsBar>
      <TabContent>
        {tab === 'users' && <UsersPage />}
        {tab === 'types' && <TypesPage />}
        {tab === 'config' && <ConfigPage />}
      </TabContent>
    </div>
  );
};
