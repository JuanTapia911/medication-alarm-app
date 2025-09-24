@echo off
REM Usa Node 20 si tienes nvm
where nvm >nul 2>nul
IF %ERRORLEVEL%==0 (
  nvm use 20.11.1 >nul 2>nul
)

echo Limpiando instalaciones previas...
IF EXIST node_modules rmdir /s /q node_modules
IF EXIST package-lock.json del /f /q package-lock.json

echo Instalando CLI y builder compatibles...
npm install -D @angular/cli@17.3.8 @angular-devkit/build-angular@17.3.8 || goto :fail

echo Instalando dependencias del proyecto...
npm install || goto :fail

echo Iniciando servidor de desarrollo...
npx ng serve --open || goto :fail

goto :eof

:fail
echo.
echo *** Ocurrio un error. Verifica que Node sea v20.x (nvm use 20.11.1) y tu conexion a npm. ***
pause