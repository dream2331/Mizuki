@echo off
cd /d "%~dp0"
set "PATH=C:\Users\Administrator\Documents\deepseek-harness\default-workspace\tools\git\cmd;%PATH%"
set "TEMP=C:\Users\Administrator\Documents\deepseek-harness\default-workspace\tools\temp"
set "TMP=C:\Users\Administrator\Documents\deepseek-harness\default-workspace\tools\temp"
if not exist "%TEMP%" mkdir "%TEMP%"
set HTTP_PROXY=http://127.0.0.1:7877
set HTTPS_PROXY=http://127.0.0.1:7877
echo.
echo  Pushing to GitHub: https://github.com/dream2331/Mizuki
echo  If a browser window opens, sign in with your GitHub account.
echo.
git -c http.proxy=http://127.0.0.1:7877 -c https.proxy=http://127.0.0.1:7877 push -u origin master
echo.
echo  Exit code: %ERRORLEVEL%
echo  If you saw "master -> master", push succeeded.
pause
