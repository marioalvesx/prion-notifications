export type NotificationType = {
  id: string;
  key: string;      // ex.: 'incidents'
  label: string;    // ex.: 'Incidentes'
  description?: string;
};

export type User = {
  id: string;
  name: string;
  email: string;
  allowedTypes: string[]; // keys dos tipos permitidos
  channels?: {
    email?: boolean;
    webhookUrl?: string;
  };
};