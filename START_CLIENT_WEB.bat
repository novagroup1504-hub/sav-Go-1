@echo off
echo ========================================
echo   SAV GO — App Web Client (PWA)
echo   Demarrage du serveur de developpement
echo ========================================
echo.
cd /d "%~dp0apps\client-web"
echo Demarrage sur http://localhost:3001
echo.
echo Pour installer sur votre telephone :
echo   1. Ouvrez http://[votre-ip]:3001 dans Chrome
echo   2. Menu > "Ajouter a l'ecran d'accueil"
echo.
npm run dev
pause
