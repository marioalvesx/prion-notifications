import React, { useEffect, useMemo, useState } from 'react';
import { Button, Input, Card, ConfirmModal } from '@grafana/ui';
import { loadTypes, saveTypes, removeTypeEverywhere, toKey } from '../state/repo';
import type { NotificationType } from '../types';

export const TypesPage: React.FC = () => {
  const [types, setTypes] = useState<NotificationType[]>([]);
  const [label, setLabel] = useState('');
  const [desc, setDesc] = useState<string>('');
  const [confirm, setConfirm] = useState<{ open: boolean; key?: string; label?: string }>({ open: false });

  useEffect(() => {
    setTypes(loadTypes());
  }, []);

  const canAdd = useMemo(() => label.trim().length >= 2, [label]);

  const addType = () => {
    const key = toKey(label);
    if (!key) {
      return;
    }
    if (types.some((t) => t.key === key)) {
      alert('Já existe um tipo com essa chave.');
      return;
    }
    const next: NotificationType = {
      id: crypto.randomUUID(),
      key,
      label: label.trim(),
      description: desc.trim() || undefined,
    };
    const updated = [...types, next];
    setTypes(updated);
    saveTypes(updated);
    setLabel('');
    setDesc('');
  };

  const askRemove = (t: NotificationType) => setConfirm({ open: true, key: t.key, label: t.label });

  const doRemove = () => {
    const updated = types.filter((t) => t.key !== confirm.key);
    setTypes(updated);
    saveTypes(updated);
    removeTypeEverywhere(confirm?.key || '');
    setConfirm({ open: false });
  };

  return (
    <div>
      <Card>
        <Card.Heading>Novo tipo</Card.Heading>
        <div style={{ display: 'flex', gap: 8, alignItems: 'start' }}>
          <div style={{ flex: 1 }}>
            <Input
              placeholder="Label (ex.: Relatórios)"
              value={label}
              onChange={(e) => setLabel(e.currentTarget.value)}
            />
          </div>
          <div style={{ flex: 1 }}>
            <Input placeholder="Descrição (opcional)" value={desc} onChange={(e) => setDesc(e.currentTarget.value)} />
          </div>
          <Button onClick={addType} disabled={!canAdd} variant="primary">
            Adicionar
          </Button>
        </div>
        {label && (
          <div style={{ marginTop: 6, color: '#6b6b6b' }}>
            Key sugerida: <code>{toKey(label)}</code>
          </div>
        )}
      </Card>

      <div style={{ height: 12 }} />

      <Card>
        <Card.Heading>Tipos de notificação</Card.Heading>
        <div style={{ overflowX: 'auto' }}>
          <table className="gf-form-group">
            <thead>
              <tr>
                <th style={{ textAlign: 'left' }}>Label</th>
                <th style={{ textAlign: 'left' }}>Key</th>
                <th style={{ textAlign: 'left' }}>Descrição</th>
                <th style={{ textAlign: 'center' }}>Ações</th>
              </tr>
            </thead>
            <tbody>
              {types.map((t) => (
                <tr key={t.key}>
                  <td>{t.label}</td>
                  <td>
                    <code>{t.key}</code>
                  </td>
                  <td>{t.description || '-'}</td>
                  <td style={{ textAlign: 'center' }}>
                    <Button variant="destructive" size="sm" onClick={() => askRemove(t)}>
                      Remover
                    </Button>
                  </td>
                </tr>
              ))}
              {types.length === 0 && (
                <tr>
                  <td colSpan={4} style={{ color: '#777' }}>
                    Nenhum tipo cadastrado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {confirm.open && (
        <ConfirmModal
          isOpen={confirm.open}
          title="Remover tipo?"
          body={`Tem certeza que deseja remover o tipo "${confirm.label}"? Isso também irá removê-lo das preferências dos usuários.`}
          confirmText="Remover"
          dismissText="Cancelar"
          onConfirm={doRemove}
          onDismiss={() => setConfirm({ open: false })}
        />
      )}
    </div>
  );
};
