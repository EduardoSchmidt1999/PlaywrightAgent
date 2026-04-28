import type { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage.js';

/**
 * Tela de Configurações > Aparência do Twygo.
 * Contém três abas: "Kit de marca" (padrão), "Telas" e "Play".
 */
export class AppearancePage extends BasePage {
  readonly path = '/appearance';

  readonly tabList: Locator;
  readonly brandKitTab: Locator;
  readonly screensTab: Locator;
  readonly playTab: Locator;

  // Conteúdo da aba Kit de marca
  readonly brandKitPanel: Locator;
  readonly addBrandButton: Locator;
  readonly exportDataButton: Locator;
  readonly searchInput: Locator;
  readonly filterButton: Locator;

  constructor(page: Page) {
    super(page);
    this.tabList = page.getByRole('tablist');
    this.brandKitTab = page.getByRole('tab', { name: 'Kit de marca' });
    this.screensTab = page.getByRole('tab', { name: 'Telas' });
    this.playTab = page.getByRole('tab', { name: 'Play' });

    this.brandKitPanel = page.getByRole('tabpanel', { name: 'Kit de marca' });
    this.addBrandButton = page.getByRole('button', { name: /^Adicionar/ });
    this.exportDataButton = page.getByRole('button', { name: /Extrair dados/ });
    this.searchInput = page.getByRole('textbox', { name: 'Pesquise aqui' });
    this.filterButton = page.getByRole('button', { name: /Filtro/ });
  }

  async gotoForOrg(orgId: string): Promise<void> {
    await this.page.goto(`/o/${orgId}/appearance`);
  }
}
