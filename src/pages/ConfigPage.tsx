import React, { useEffect, useState } from 'react';
import { Button, Input, Card } from '@grafana/ui';

const CFG_KEY = 'prion_api_base';

export const ConfigPage: React.FC = () => {
  const [base, setBase] = useState('');

  useEffect(() => {
    setBase(localStorage.getItem(CFG_KEY) || '');
  }, []);

  const save = () => {
    localStorage.setItem(CFG_KEY, base.trim());
  };

  return (
    <Card>
      <Card.Heading>Configuração</Card.Heading>
      <Card.Description>
        Base URL da API (para futura integração com AWS). No MVP, os dados são mocks no navegador.
      </Card.Description>
      <div style={{ display: 'flex', gap: 8 }}>
        <Input
          placeholder="https://xxxx.lambda-url.region.on.aws"
          value={base}
          onChange={(e) => setBase(e.currentTarget.value)}
        />
        <Button onClick={save} variant="primary">
          Salvar
        </Button>
      </div>
    </Card>
  );
};
