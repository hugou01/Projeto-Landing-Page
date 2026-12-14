# Baixa as fotos dos exemplos para dentro do projeto (rodar uma vez no PowerShell, na pasta do projeto)
$ErrorActionPreference = "Stop"
$fotos = @(
  @("salao", "1560869713-7d0a29430803"),
  @("salao", "1580618672591-eb180b1a973f"),
  @("salao", "1595475884562-073c30d45670"),
  @("salao", "1599351431202-1e0f0137899a"),
  @("salao", "1600948836101-f9ffda59d250"),
  @("salao", "1605497788044-5a32c7078486"),
  @("salao", "1621605815971-fbc98d665033"),
  @("salao", "1633681926022-84c23e8cb2d6"),
  @("salao", "1634449571010-02389ed0f9b0"),
  @("mecanica", "1486262715619-67b85e0b08d3"),
  @("mecanica", "1498887960847-2a5e46312788"),
  @("mecanica", "1517026575980-3e1e2dedeab4"),
  @("mecanica", "1615906655593-ad0386982a0f"),
  @("mecanica", "1625047509248-ec889cbff17f"),
  @("mecanica", "1645445522156-9ac06bc7a767"),
  @("conveniencia", "1506617420156-8e4536971650"),
  @("conveniencia", "1515706886582-54c73c5eaf41"),
  @("conveniencia", "1578916171728-46686eac8d58"),
  @("conveniencia", "1601599561213-832382fd07ba"),
  @("conveniencia", "1601600576337-c1d8a0d1373c"),
  @("conveniencia", "1604719312566-8912e9227c6a"),
  @("capas", "1604719312566-8912e9227c6a"),
  @("capas", "1625047509248-ec889cbff17f"),
  @("capas", "1633681926022-84c23e8cb2d6")
)
foreach ($f in $fotos) {
  $pasta = "img\fotos\" + $f[0]
  New-Item -ItemType Directory -Force -Path $pasta | Out-Null
  $destino = "$pasta\" + $f[1] + ".jpg"
  $url = "https://images.unsplash.com/photo-" + $f[1] + "?auto=format&fit=crop&w=1600&q=70&fm=jpg"
  Write-Host "Baixando $destino"
  Invoke-WebRequest -Uri $url -OutFile $destino
}
Write-Host "Pronto! $($fotos.Count) fotos baixadas em img\fotos"
