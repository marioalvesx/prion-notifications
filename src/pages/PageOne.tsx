import React from 'react';
import { css } from '@emotion/css';
import { GrafanaTheme2 } from '@grafana/data';
import { LinkButton, useStyles2 } from '@grafana/ui';
import { prefixRoute } from '../utils/utils.routing';
import { ROUTES } from '../constants';
import { testIds } from '../components/testIds';
import { PluginPage } from '@grafana/runtime';

function PageOne() {
  const s = useStyles2(getStyles);

  // Fake users with different notification types
  const users = [
    { name: 'Alice Johnson', email: 'alice.johnson@example.com', notification: 'Email' },
    { name: 'Bruno Martins', email: 'bruno.martins@example.com', notification: 'SMS' },
    { name: 'Chloe Zhang', email: 'chloe.zhang@example.com', notification: 'Slack' },
  ];

  return (
    <PluginPage>
      <div data-testid={testIds.pageOne.container}>
        Lista de usuários
        <form onSubmit={(e) => e.preventDefault()}>
          <table className={s.table}>
            <thead className={s.thead}>
              <tr>
                <th className={s.cell}>Name</th>
                <th className={s.cell}>Email</th>
                <th className={s.cell}>Notification</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.email}>
                  <td className={s.cell}>{u.name}</td>
                  <td className={s.cell}>{u.email}</td>
                  <td className={s.cell}>
                    <select defaultValue={u.notification}>
                      <option value="Email">Email</option>
                      <option value="SMS">SMS</option>
                      <option value="Slack">Slack</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <button type="submit">Save</button>
        </form>
      </div>
    </PluginPage>
  );
}

export default PageOne;

const getStyles = (theme: GrafanaTheme2) => ({
  marginTop: css`
    margin-top: ${theme.spacing(2)};
  `,
  table: css`
    margin-top: ${theme.spacing(3)};
    width: 100%;
    border-collapse: collapse;
  `,
  thead: css`
    background: #111217;
  `,
  cell: css`
    border: 1px solid #ddd;
    padding: ${theme.spacing(1)} ${theme.spacing(2)};
    text-align: left;
  `,
});
