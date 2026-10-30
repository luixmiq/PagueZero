using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

namespace PagueZero.Desktop
{
    public class JanelaPrincipal : Form
    {
        private const string Endereco = "https://paguezero.azurewebsites.net";

        private readonly WebView2 _navegador = new WebView2();

        public JanelaPrincipal()
        {
            Text = "Pague Zero";
            Icon = Icon.ExtractAssociatedIcon(Application.ExecutablePath);
            Width = 1200;
            Height = 800;
            MinimumSize = new Size(480, 600);
            StartPosition = FormStartPosition.CenterScreen;

            _navegador.Dock = DockStyle.Fill;
            Controls.Add(_navegador);

            Load += AoCarregar;
        }

        private async void AoCarregar(object? sender, EventArgs e)
        {
            try
            {
                var pasta = Path.Combine(
                    Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
                    "PagueZero");

                var ambiente = await CoreWebView2Environment.CreateAsync(null, pasta);
                await _navegador.EnsureCoreWebView2Async(ambiente);

                _navegador.CoreWebView2.Settings.AreDevToolsEnabled = false;
                _navegador.CoreWebView2.Navigate(Endereco);
            }
            catch (WebView2RuntimeNotFoundException)
            {
                MessageBox.Show(
                    "É preciso instalar o WebView2 Runtime da Microsoft para abrir o Pague Zero.\n\nBaixe em: https://go.microsoft.com/fwlink/p/?LinkId=2124703",
                    "Pague Zero",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Information);

                Close();
            }
        }
    }
}