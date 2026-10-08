using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PagueZero.Web.Models;
using PagueZero.Models;

namespace PagueZero.Controllers
{
    public class EstabelecimentosController : Controller
    {
        private readonly AppDbContext _context;

        public EstabelecimentosController(AppDbContext context)
        {
            _context = context;
        }

        // GET: ESTABELECIMENTOS
        public async Task<IActionResult> Index()
        {
            return View(await _context.Estabelecimentos.ToListAsync());
        }

        // GET: ESTABELECIMENTOS/Details/5
        public async Task<IActionResult> Details(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var estabelecimento = await _context.Estabelecimentos
                .FirstOrDefaultAsync(m => m.Id == id);
            if (estabelecimento == null)
            {
                return NotFound();
            }

            return View(estabelecimento);
        }

        // GET: ESTABELECIMENTOS/Create
        public IActionResult Create()
        {
            return View();
        }

        // POST: ESTABELECIMENTOS/Create
        // To protect from overposting attacks, enable the specific properties you want to bind to.
        // For more details, see http://go.microsoft.com/fwlink/?LinkId=317598.
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Create([Bind("Id,Perfil,NomeEstabelecimento,CNPJ,Email,Cep,Numero,Logradouro,Bairro,Cidade,Estado,Senha,SenhaConfirmacao")] Estabelecimento estabelecimento)
        {
            if (ModelState.IsValid)
            {
                estabelecimento.Senha = BCrypt.Net.BCrypt.HashPassword(estabelecimento.Senha);

                _context.Add(estabelecimento);
                await _context.SaveChangesAsync();
                return RedirectToAction(nameof(Index));
            }
            return View(estabelecimento);
        }

        // GET: ESTABELECIMENTOS/Edit/5
        public async Task<IActionResult> Edit(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var estabelecimento = await _context.Estabelecimentos.FindAsync(id);
            if (estabelecimento == null)
            {
                return NotFound();
            }
            return View(estabelecimento);
        }

        // POST: ESTABELECIMENTOS/Edit/5
        // To protect from overposting attacks, enable the specific properties you want to bind to.
        // For more details, see http://go.microsoft.com/fwlink/?LinkId=317598.
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Edit(int? id, [Bind("Id,Perfil,NomeEstabelecimento,CNPJ,Email,Cep,Numero,Logradouro,Bairro,Cidade,Estado,Senha,SenhaConfirmacao")] Estabelecimento estabelecimento)
        {
            if (id != estabelecimento.Id)
            {
                return NotFound();
            }

            if (ModelState.IsValid)
            {
                try
                {
                    // Busca o registo original no banco (AsNoTracking evita conflitos com o Update)
                    var estabelecimentoExistente = await _context.Estabelecimentos.AsNoTracking().FirstOrDefaultAsync(e => e.Id == id);
                    if (estabelecimentoExistente == null)
                    {
                        return NotFound();
                    }

                    // Se a senha veio vazia do formulário, mantém a senha antiga
                    if (string.IsNullOrEmpty(estabelecimento.Senha))
                    {
                        estabelecimento.Senha = estabelecimentoExistente.Senha;
                    }
                    else // Se digitou uma senha nova, encripta antes de salvar
                    {
                        estabelecimento.Senha = BCrypt.Net.BCrypt.HashPassword(estabelecimento.Senha);
                    }

                    _context.Update(estabelecimento);
                    await _context.SaveChangesAsync();
                }
                catch (DbUpdateConcurrencyException)
                {
                    if (!EstabelecimentoExists(estabelecimento.Id))
                    {
                        return NotFound();
                    }
                    else
                    {
                        throw;
                    }
                }
                return RedirectToAction(nameof(Index));
            }
            return View(estabelecimento);
        }

        // GET: ESTABELECIMENTOS/Delete/5
        public async Task<IActionResult> Delete(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var estabelecimento = await _context.Estabelecimentos
                .FirstOrDefaultAsync(m => m.Id == id);
            if (estabelecimento == null)
            {
                return NotFound();
            }

            return View(estabelecimento);
        }

        // POST: ESTABELECIMENTOS/Delete/5
        [HttpPost, ActionName("Delete")]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> DeleteConfirmed(int? id)
        {
            var estabelecimento = await _context.Estabelecimentos.FindAsync(id);
            if (estabelecimento != null)
            {
                _context.Estabelecimentos.Remove(estabelecimento);
            }

            await _context.SaveChangesAsync();
            return RedirectToAction(nameof(Index));
        }

        private bool EstabelecimentoExists(int? id)
        {
            return _context.Estabelecimentos.Any(e => e.Id == id);
        }
    }
}