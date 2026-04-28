import type { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage.js';

/**
 * Menu lateral do painel administrativo Twygo.
 * A seção "Configurações" no Twygo é um grupo cujo sublist já fica visível
 * quando o admin é carregado (não há ação de "expandir"); a interação se dá
 * clicando diretamente nos itens filhos (Organização, Integrações, Aparência…).
 */
export class AdminSidebar extends BasePage {
  readonly path = '';

  readonly settingsGroup: Locator;
  readonly appearanceLink: Locator;

  constructor(page: Page) {
    super(page);
    // "Configurações" é um label em um listitem-container (sem link próprio).
    // O ícone Material entra como text node antes do rótulo, então usamos match
    // de substring e pegamos o primeiro resultado para evitar o listitem-raiz
    // que também contém "Configurações" como descendente.
    this.settingsGroup = page.getByText('Configurações', { exact: true }).first();
    // O link de Aparência vive dentro do grupo Configurações. Em headless o
    // accessible name vem como "palette Aparência" (ícone Material + rótulo);
    // em headed o glyph do ícone às vezes não conta como nome acessível e o
    // link aparece sem name. Filtramos pelo texto visível "Aparência" e pelo
    // href para sobreviver aos dois modos. Pegamos o primeiro pois o sidebar
    // expõe versão colapsada e expandida do mesmo link.
    this.appearanceLink = page
      .getByRole('link')
      .filter({ has: page.locator(':scope[href*="/appearance"]') })
      .filter({ hasText: 'Aparência' })
      .first();
  }

  async openAppearance(): Promise<void> {
    // O sidebar do Twygo admin está em um container com overflow interno e
    // posicionamento fixo; o bounding box do link fica fora do viewport da
    // janela mesmo após scrollIntoView, o que barra `click()` (incluindo
    // `force: true`, que só ignora actionability). Disparamos o evento de
    // click programaticamente — a navegação resultante é idêntica à do
    // usuário e é o que o passo de teste valida ("redireciona para Aparência").
    await this.appearanceLink.dispatchEvent('click');
    await this.page.waitForURL(/\/o\/\d+\/appearance/, { timeout: 15_000 });
  }
}
