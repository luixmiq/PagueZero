using PagueZero.Web.Data;
using PagueZero.Web.Services;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddDbContext<DashboardDbContext>(opcoes =>
{
    var conexao = builder.Configuration.GetConnectionString("Dashboard");

    switch (builder.Configuration["BancoDeDados:Provedor"])
    {
        case "Postgres":
            opcoes.UseNpgsql(conexao);
            break;
        case "SqlServer":
            opcoes.UseSqlServer(conexao);
            break;
        default:
            opcoes.UseSqlite(conexao);
            break;
    }
});
builder.Services.AddScoped<ImportacaoService>();
builder.Services.AddScoped<ArmazenamentoService>();
builder.Services.AddScoped<UsuariosService>();
builder.Services.AddScoped<AcessosService>();
builder.Services.AddScoped<RelatoriosService>();

builder.Services.AddAuthentication(CookieAuthenticationDefaults.AuthenticationScheme)
    .AddCookie(opcoes =>
    {
        opcoes.Cookie.Name = "dashboard.sessao";
        opcoes.Cookie.HttpOnly = true;
        opcoes.Cookie.SameSite = SameSiteMode.Strict;
        opcoes.ExpireTimeSpan = TimeSpan.FromHours(8);
        opcoes.SlidingExpiration = true;
        opcoes.Events.OnRedirectToLogin = contexto =>
        {
            contexto.Response.StatusCode = StatusCodes.Status401Unauthorized;
            return Task.CompletedTask;
        };
        opcoes.Events.OnRedirectToAccessDenied = contexto =>
        {
            contexto.Response.StatusCode = StatusCodes.Status403Forbidden;
            return Task.CompletedTask;
        };
    });
builder.Services.AddAuthorization();
builder.Services.AddControllers();

var origensPermitidas = builder.Configuration.GetSection("Cors:OrigensPermitidas").Get<string[]>() ?? [];
builder.Services.AddCors(opcoes => opcoes.AddDefaultPolicy(politica =>
{
    if (origensPermitidas.Length > 0)
    {
        politica.WithOrigins(origensPermitidas).AllowAnyHeader().AllowAnyMethod().AllowCredentials();
    }
}));

builder.Services.AddHealthChecks();
builder.Services.AddHttpLogging(opcoes =>
    opcoes.LoggingFields = Microsoft.AspNetCore.HttpLogging.HttpLoggingFields.RequestMethod
        | Microsoft.AspNetCore.HttpLogging.HttpLoggingFields.RequestPath
        | Microsoft.AspNetCore.HttpLogging.HttpLoggingFields.ResponseStatusCode
        | Microsoft.AspNetCore.HttpLogging.HttpLoggingFields.Duration);

builder.WebHost.ConfigureKestrel(servidor =>
    servidor.Limits.MaxRequestBodySize = 50 * 1024 * 1024);

var app = builder.Build();

using (var escopo = app.Services.CreateScope())
{
    var contexto = escopo.ServiceProvider.GetRequiredService<DashboardDbContext>();
    contexto.Database.EnsureCreated();
    await escopo.ServiceProvider.GetRequiredService<UsuariosService>().PrepararAsync();
}

if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler(erro => erro.Run(async contexto =>
    {
        contexto.Response.StatusCode = StatusCodes.Status500InternalServerError;
        await contexto.Response.WriteAsJsonAsync(new { erro = "Erro interno no servidor." });
    }));
    app.UseHsts();
}

if (builder.Configuration.GetValue<bool>("ForcarHttps"))
{
    app.UseHttpsRedirection();
}

app.UseHttpLogging();
app.UseDefaultFiles();
app.UseStaticFiles();
app.UseCors();
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();
app.MapGet("/", () => Results.Redirect("/front/dashboard.html"));
app.MapHealthChecks("/saude");

app.Run();
