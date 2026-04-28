import { test, expect } from '../../src/fixtures/custom-fixtures.js';
import { credentials, expectedTabs } from '../../src/fixtures/test-data.js';

/**
 * Suite XML: "[Kit de marca] QA 1.1 - Config-Aparência > Kit de marca - Listagem"
 *
 * Mapeamento dos passos em linguagem natural do XML para ações Playwright,
 * usando seletores reais capturados via `playwright-cli snapshot` no ambiente
 * staging (eduapi.stage.twygoead.com).
 */
test.describe('[Kit de marca] QA 1.1 - Listagem', () => {
  test('Validar submenu "Aparência" no menu Configurações', async ({
    page,
    loginPage,
    adminHeader,
    adminSidebar,
    appearancePage,
  }) => {
    // Precondição: usuário logado como administrador + feature flag habilitada.
    await loginPage.goto();
    await loginPage.login(credentials.admin.email, credentials.admin.password);
    await adminHeader.switchToAdmin();

    // Passo 1: "Acessar o menu 'Configurações' no painel administrativo"
    // Expected: "Menu 'Configurações' é expandido exibindo os submenus"
    // → No Twygo admin, o grupo "Configurações" já fica visível com os submenus
    //   ao carregar o painel. Validamos presença do grupo.
    await expect(adminSidebar.settingsGroup).toBeVisible();

    // Passo 2: "Verificar se o submenu 'Aparência' está visível na lista de submenus"
    await expect(adminSidebar.appearanceLink).toBeVisible();

    // Passo 3: "Ícone exibido é o 'palette' da biblioteca Google Material Icons"
    // O Material Icons renderiza o nome do ícone como texto da fonte ligadura
    // dentro de um span filho do link. Validamos a presença desse span com
    // texto "palette" — sobrevive a headless/headed (onde o accessible name
    // do link pode ou não incluir o glyph do ícone).
    await expect(adminSidebar.appearanceLink.getByText('palette', { exact: true })).toBeVisible();

    // Passo 4: "Clicar no submenu 'Aparência'" → redireciona para tela de Aparência
    await adminSidebar.openAppearance();
    await expect(page).toHaveURL(/\/o\/\d+\/appearance/);

    // Passo 5: "Três abas são exibidas: 'Kit de Marca', 'Telas' e 'Play'"
    await expect(appearancePage.tabList).toBeVisible();
    const tabs = appearancePage.tabList.getByRole('tab');
    await expect(tabs).toHaveCount(expectedTabs.length);
    for (const label of expectedTabs) {
      await expect(
        appearancePage.tabList.getByRole('tab', { name: label }),
      ).toBeVisible();
    }

    // Passo 6: "Aba 'Kit de Marca' está ativa/selecionada"
    await expect(appearancePage.brandKitTab).toHaveAttribute('aria-selected', 'true');
  });

  // TC002 "Login com feature flag desabilitada" do XML exige desligar a flag
  // `habilitar_kit_de_marca` no backend — sem acesso via UI do admin, pulamos
  // até haver um endpoint/fixture para manipular feature flags em staging.
  test.skip(
    'Validar submenu "Aparência" com feature flag desabilitada — pendente de hook de feature flag',
    async () => {},
  );
});
