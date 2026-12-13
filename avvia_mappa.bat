@echo off
cd /d "%~dp0"

echo Avvio del server locale...
start /min "ServerMappa" cmd /c "python server.py"

timeout /t 2 /nobreak >nul

REM Apre la radice: il server mostrerà automaticamente index.html
echo Apertura del browser su http://localhost:8000/
start "" "http://localhost:8000/"

exit