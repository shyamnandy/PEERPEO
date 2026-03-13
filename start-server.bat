@echo off
echo Starting PeerPro Local Server...
echo.
echo Opening browser at http://localhost:8000
echo.
echo To stop the server, press Ctrl+C
echo.
start http://localhost:8000
python -m http.server 8000