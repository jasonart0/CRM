import { isDevMode } from '@angular/core';
import type { NavigatorConfig } from 'auto-navigator';

export const navigatorConfig: NavigatorConfig = {
  appId: 'mx-crm',
  openAiNarrationEndpoint: isDevMode() ? '/api/navigator/realtime' : undefined,
  announceOnFirstVisit: true,
  features: [{
    id: 'messages-inbox',
    name: 'Messages inbox',
    revision: '1',
    summary: 'Open conversations from the CRM sidebar.',
    benefit: 'Review recent conversations in one place.',
    steps: [
      { instruction: 'Select Messages in the sidebar to open the inbox.', control: 'messages-tab' },
      { instruction: 'Select a conversation to read its messages.' }
    ]
  }]
};
