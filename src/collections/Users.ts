import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'email',
  },
  // API keys let unattended jobs (the weekly blog publisher) authenticate
  // without a browser session. Enable the key per-user in the admin panel;
  // requests then send `Authorization: users API-Key <key>`.
  auth: {
    useAPIKey: true,
  },
  fields: [
    // Email added by default
    // Add more fields as needed
  ],
}
