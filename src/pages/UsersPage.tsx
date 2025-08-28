import React, { useEffect, useMemo, useState } from 'react';
import { Button, Checkbox, Input, Card, Icon } from '@grafana/ui';
import type { User, NotificationType } from '../types';
import { loadUsers, saveUsers, loadTypes } from '../state/repo';

export const UsersPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [users, setUsers] = useState<User[]>([]);
  const [types, setTypes] = useState<NotificationType[]>([]);

  useEffect(() => {
    setUsers(loadUsers());
    setTypes(loadTypes());
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return users;
    }
    return users.filter((u) => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q));
  }, [users, query]);

  const toggle = (userId: string, typeKey: string) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id !== userId
          ? u
          : {
              ...u,
              allowedTypes: u.allowedTypes.includes(typeKey)
                ? u.allowedTypes.filter((k) => k !== typeKey)
                : [...u.allowedTypes, typeKey],
            }
      )
    );
  };

  const toggleAllForType = (typeKey: string, checked: boolean) => {
    setUsers((prev) =>
      prev.map((u) => ({
        ...u,
        allowedTypes: checked
          ? Array.from(new Set([...u.allowedTypes, typeKey]))
          : u.allowedTypes.filter((k) => k !== typeKey),
      }))
    );
  };

  const save = () => {
    saveUsers(users);
  };

  const resetFromStorage = () => {
    setUsers(loadUsers());
  };

  const sendTest = (u: User) => {
    console.log('[TEST NOTIFICATION]', {
      to: u.email,
      allowedTypes: u.allowedTypes,
      at: new Date().toISOString(),
    });
    // Futuro: fetch('https://<function-url>/send-test', { method:'POST', body: JSON.stringify({ userId: u.id }) })
  };

  return (
    <div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <Input placeholder="Buscar por nome ou email" value={query} onChange={(e) => setQuery(e.currentTarget.value)} />
        <Button onClick={save} variant="primary">
          <Icon name="save" /> Salvar
        </Button>
        <Button onClick={resetFromStorage} variant="secondary">
          <Icon name="repeat" /> Recarregar
        </Button>
      </div>

      <Card>
        <Card.Heading>Usuários</Card.Heading>
        <Card.Description>Gerencie quais tipos de notificação cada usuário pode receber.</Card.Description>
        <div style={{ overflowX: 'auto' }}>
          <table className="gf-form-group">
            <thead>
              <tr>
                <th style={{ textAlign: 'left' }}>Nome</th>
                <th style={{ textAlign: 'left' }}>Email</th>
                {types.map((t) => (
                  <th key={t.key} style={{ textAlign: 'center' }}>
                    {t.label}
                    <div style={{ marginTop: 4 }}>
                      <small style={{ color: '#6b6b6b' }}>
                        <a
                          href="#"
                          onClick={(e) => {
                            e.preventDefault();
                            toggleAllForType(t.key, true);
                          }}
                        >
                          marcar
                        </a>
                        {' / '}
                        <a
                          href="#"
                          onClick={(e) => {
                            e.preventDefault();
                            toggleAllForType(t.key, false);
                          }}
                        >
                          desmarcar
                        </a>
                      </small>
                    </div>
                  </th>
                ))}
                <th style={{ textAlign: 'center' }}>Ações</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u) => (
                <tr key={u.id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  {types.map((t) => (
                    <td key={t.key} style={{ textAlign: 'center' }}>
                      <Checkbox value={u.allowedTypes.includes(t.key)} onChange={() => toggle(u.id, t.key)} />
                    </td>
                  ))}
                  <td style={{ textAlign: 'center' }}>
                    <Button size="sm" onClick={() => sendTest(u)}>
                      Enviar teste
                    </Button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={2 + types.length + 1} style={{ color: '#777' }}>
                    Nenhum usuário encontrado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
