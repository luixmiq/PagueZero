
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PagueZero.Models;
using PagueZero.Web.Models;

public class BeneficiariosController : Controller
{
    private readonly AppDbContext _context;

    public BeneficiariosController(AppDbContext context)
    {
        _context = context;
    }

    // GET: Beneficiarios
    public async Task<IActionResult> Index()    
    {
        return View(await _context.Beneficiarios.ToListAsync());
    }

    // GET: Beneficiarios/Details/5
    public async Task<IActionResult> Details(int? id)
    {
        if (id == null)
        {
            return NotFound();
        }

        var beneficiario = await _context.Beneficiarios
            .FirstOrDefaultAsync(m => m.Id == id);
        if (beneficiario == null)
        {
            return NotFound();
        }

        return View(beneficiario);
    }

    // GET: Beneficiarios/Create
    public IActionResult Create()
    {
        return View();
    }

    // POST: Beneficiarios/Create
    // To protect from overposting attacks, enable the specific properties you want to bind to.
    // For more details, see http://go.microsoft.com/fwlink/?LinkId=317598.
    [HttpPost]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Create([Bind("Id,NomeCompleto,Nomebeneficiario,Emailbeneficiario,Senhalbeneficiario")] Beneficiario beneficiario)
    {
        if (ModelState.IsValid)
        {
            _context.Add(beneficiario);
            await _context.SaveChangesAsync();
            return RedirectToAction(nameof(Index));
        }
        return View(beneficiario);
    }

    // GET: Beneficiarios/Edit/5
    public async Task<IActionResult> Edit(int? id)
    {
        if (id == null)
        {
            return NotFound();
        }

        var beneficiario = await _context.Beneficiarios.FindAsync(id);
        if (beneficiario == null)
        {
            return NotFound();
        }
        return View(beneficiario);
    }

    // POST: Beneficiarios/Edit/5
    // To protect from overposting attacks, enable the specific properties you want to bind to.
    // For more details, see http://go.microsoft.com/fwlink/?LinkId=317598.
    [HttpPost]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Edit(int? id, [Bind("Id,NomeCompleto,Nomebeneficiario,Emailbeneficiario,Senhalbeneficiario")] Beneficiario beneficiario)
    {
        if (id != beneficiario.Id)
        {
            return NotFound();
        }

        if (ModelState.IsValid)
        {
            try
            {
                _context.Update(beneficiario);
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!beneficiarioExists(beneficiario.Id))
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
        return View(beneficiario);
    }

    // GET: Beneficiarios/Delete/5
    public async Task<IActionResult> Delete(int? id)
    {
        if (id == null)
        {
            return NotFound();
        }

        var beneficiario = await _context.Beneficiarios
            .FirstOrDefaultAsync(m => m.Id == id);
        if (beneficiario == null)
        {
            return NotFound();
        }

        return View(beneficiario);
    }

    // POST: Beneficiarios/Delete/5
    [HttpPost, ActionName("Delete")]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> DeleteConfirmed(int? id)
    {
        var beneficiario = await _context.Beneficiarios.FindAsync(id);
        if (beneficiario != null)
        {
            _context.Beneficiarios.Remove(beneficiario);
        }

        await _context.SaveChangesAsync();
        return RedirectToAction(nameof(Index));
    }

    private bool beneficiarioExists(int? id)
    {
        return _context.Beneficiarios.Any(e => e.Id == id);
    }
}
