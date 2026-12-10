# Instalador del Sistema de Adquisicion - Rostagnol Media (Windows 10 y 11)
# Se usa una sola vez. Despues el sistema se actualiza solo cada vez que se abre.
# Sin tildes a proposito: asi se lee bien en cualquier Windows.
& {
  $repo = 'https://github.com/mathias193/sistema-adquisicion.git'
  # Fuera de Documentos: ahi suele meterse OneDrive y traba los programas
  $destino = Join-Path $env:USERPROFILE 'Sistema de Adquisicion'

  function Refrescar {
    $env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User')
  }
  function TienePython {
    foreach ($c in @('py','python')) {
      if (Get-Command $c -ErrorAction SilentlyContinue) {
        & $c -c 'import sys; sys.exit(sys.version_info < (3,9))' 2>$null
        if ($LASTEXITCODE -eq 0) { return $true }
      }
    }
    return $false
  }
  function Tiene($c) { if ($c -eq 'python') { return (TienePython) } ; return [bool](Get-Command $c -ErrorAction SilentlyContinue) }

  Write-Host ''
  Write-Host '  Sistema de Adquisicion - Rostagnol Media' -ForegroundColor Cyan
  Write-Host '  Tarda unos 10 minutos. Si Windows pregunta algo, toca "Si".'
  Write-Host ''

  if (-not (Get-Command winget -ErrorAction SilentlyContinue)) {
    Write-Host '  Falta el instalador de Windows. Se abre la tienda: toca "Obtener" o "Actualizar".' -ForegroundColor Yellow
    Write-Host '  Cuando termine, volve a pegar la misma linea.'
    Start-Process 'ms-windows-store://pdp/?ProductId=9NBLGGH4NNS1'
    return
  }

  $programas = @(
    @('git',    'Git.Git',            'lo que mantiene el sistema al dia'),
    @('python', 'Python.Python.3.12', 'lo que hace andar las herramientas'),
    @('node',   'OpenJS.NodeJS.LTS',  'lo que arma videos e imagenes'),
    @('ffmpeg', 'Gyan.FFmpeg',        'lo que corta y une los videos')
  )
  $n = 0
  foreach ($p in $programas) {
    $n++
    if (Tiene $p[0]) { Write-Host "  $n de 4. Listo: $($p[2])"; continue }
    Write-Host "  $n de 4. Instalando $($p[2])..."
    winget install --id $p[1] -e --silent --accept-package-agreements --accept-source-agreements | Out-Null
    Refrescar
    if (-not (Tiene $p[0])) { Write-Host "     No quedo instalado ($($p[1]))." -ForegroundColor Yellow }
  }
  if (-not (Tiene 'git') -or -not (Tiene 'python')) {
    Write-Host ''
    Write-Host '  Falto instalar algo. Reinicia la computadora y volve a pegar la misma linea.' -ForegroundColor Yellow
    Write-Host '  Si sigue igual, saca una foto de esta pantalla y mandala a la comunidad.'
    return
  }

  Write-Host '  Bajando el sistema...'
  if (Test-Path (Join-Path $destino '.git')) { git -C $destino pull -q --ff-only origin main }
  else { git clone -q $repo $destino }
  if ($LASTEXITCODE -ne 0) { Write-Host '  No se pudo bajar. Revisa internet y volve a pegar la misma linea.' -ForegroundColor Yellow; return }

  # La oficina, con un acceso en el escritorio
  $env:PYTHONUTF8 = '1'
  $armar = Join-Path $destino 'herramientas\panel\armar.py'
  if (Get-Command py -ErrorAction SilentlyContinue) { py -3 $armar | Out-Null } else { python $armar | Out-Null }
  $acceso = (New-Object -ComObject WScript.Shell).CreateShortcut((Join-Path ([Environment]::GetFolderPath('Desktop')) 'Mi oficina.lnk'))
  $acceso.TargetPath = Join-Path $destino 'panel\index.html'
  $acceso.Save()

  Write-Host ''
  Write-Host '  LISTO' -ForegroundColor Green
  Write-Host ''
  Write-Host '  1. Abri la app de Claude. Si ya estaba abierta, cerrala y abrila de nuevo.'
  Write-Host '     Si no la tenes: https://claude.ai/download'
  Write-Host '  2. Entra en "Code" y elegi esta carpeta:'
  Write-Host "     $destino"
  Write-Host '  3. Escribi: hola'
  Write-Host ''
}
