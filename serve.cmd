@echo off
cd /d "%~dp0"
echo Serving Go Learning Path at http://localhost:8080
echo Press Ctrl+C to stop.
where py >nul 2>nul
if %ERRORLEVEL%==0 (
  py -3 -m http.server 8080
) else (
  python -m http.server 8080
)
