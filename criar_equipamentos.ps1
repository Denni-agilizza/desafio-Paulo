# Script para criar equipamentos de teste com UTF-8

$equipamentos = @(
  @{tipo='Notebook'; modelo='Dell Inspiron 15'; colaborador='Pedro Costa'; setor='TI'},
  @{tipo='Monitor'; modelo='LG 24 polegadas'; colaborador='Maria Santos'; setor='RH'},
  @{tipo='Mouse'; modelo='Logitech MX Master 3'; colaborador='João Silva'; setor='Comercial'},
  @{tipo='Teclado'; modelo='Mecânico Corsair K95'; colaborador='Ana São Paulo'; setor='Financeiro'},
  @{tipo='Computador'; modelo='HP EliteDesk 800'; colaborador='Carlos Eduardo'; setor='Operacional'},
  @{tipo='Headset'; modelo='Sony WH-1000XM5'; colaborador='Fernanda Rodrigues'; setor='Marketing'},
  @{tipo='Webcam'; modelo='Logitech C920'; colaborador='Pietro Gênova'; setor='Administrativo'},
  @{tipo='Impressora'; modelo='HP LaserJet Pro'; colaborador='Henrique Pérez'; setor='Jurídico'},
  @{tipo='Scanner'; modelo='Xerox DocuMate'; colaborador='Camila Açúcar'; setor='TI'},
  @{tipo='Notebook'; modelo='MacBook Pro 14'; colaborador='Débora Núñez'; setor='Design'}
)

Write-Host "Criando equipamentos..." -ForegroundColor Yellow

$count = 0
foreach ($eq in $equipamentos) {
  $json = $eq | ConvertTo-Json
  try {
    $result = Invoke-RestMethod -Uri 'http://localhost:3000/api/equipamentos' `
      -Method POST `
      -ContentType 'application/json; charset=utf-8' `
      -Body ([System.Text.Encoding]::UTF8.GetBytes($json))
    
    Write-Host "✅ ID $($result.id): $($eq.colaborador) - $($eq.modelo)" -ForegroundColor Green
    $count++
  } catch {
    Write-Host "❌ Erro: $($_.Exception.Message)" -ForegroundColor Red
  }
}

Write-Host "`n✨ Total criado: $count equipamentos" -ForegroundColor Cyan
Write-Host "Acesse http://localhost:3000 para visualizar" -ForegroundColor Magenta
