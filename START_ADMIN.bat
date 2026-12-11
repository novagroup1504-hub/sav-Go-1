@echo off
echo ========================================
echo   SAV GO — Panel Administration
echo   Demarrage du serveur de developpement
echo ========================================
echo.
cd /d "%~dp0apps\admin"
echo Demarrage sur http://localhost:3000
echo Identifiants de test : admin@savgo.ci / admin123
echo.
npm run dev
pause
