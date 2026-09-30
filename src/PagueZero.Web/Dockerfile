FROM mcr.microsoft.com/dotnet/sdk:8.0 AS compilacao
WORKDIR /origem
COPY PagueZero.Web.csproj .
RUN dotnet restore
COPY . .
RUN dotnet publish -c Release -o /publicado

FROM mcr.microsoft.com/dotnet/aspnet:8.0
WORKDIR /app
COPY --from=compilacao /publicado .
ENV ASPNETCORE_URLS=http://+:8080
ENV ConnectionStrings__Dashboard="Data Source=/dados/dashboard.db"
VOLUME /dados
EXPOSE 8080
ENTRYPOINT ["dotnet", "PagueZero.Web.dll"]
