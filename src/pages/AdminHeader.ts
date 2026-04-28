import type { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage.js';

/**
 * Cabeçalho compartilhado entre dashboard de aluno e painel admin.
 * Expõe o menu de perfil que permite alternar entre "Administrador" e "Colaborador".
 */
export class AdminHeader extends BasePage {
  readonly path = '';

  // Botão do perfil ativo. No Twygo, o texto visível é o nome do perfil atual
  // (ex.: "Colaborador G", "Administrador G"), então usamos match parcial.
  readonly profileMenuButton: Locator;
  readonly profileHeading: Locator;
  readonly switchToAdminLink: Locator;
  readonly switchToCollaboratorLink: Locator;

  constructor(page: Page) {
    super(page);
    this.profileMenuButton = page
      .getByRole('button')
      .filter({ hasText: /Colaborador|Administrador|Gestor|Aluno/ })
      .first();
    this.profileHeading = page.getByRole('heading', { name: /Perfil/ });
    this.switchToAdminLink = page.getByRole('link', { name: /Administrador/ });
    this.switchToCollaboratorLink = page.getByRole('link', { name: /Colaborador/ });
  }

  /**
   * Troca o perfil ativo para Administrador e aguarda a navegação para
   * o painel admin (URL com `/o/<orgId>/`).
   */
  async switchToAdmin(): Promise<string> {
    await this.profileMenuButton.click();
    await this.switchToAdminLink.click();
    await this.page.waitForURL(/\/o\/\d+\//, { timeout: 15_000 });
    const match = new URL(this.page.url()).pathname.match(/\/o\/(\d+)\//);
    if (!match) {
      throw new Error('Não foi possível extrair o organization ID da URL.');
    }
    return match[1]!;
  }
}
