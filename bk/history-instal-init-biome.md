# history of commands in the terminal

## desabilitar extensões no vscode

editorconfig.editorconfig
sonarsource.sonarlint-vscode
stivo.tailwind-fold
dbaeumer.vscode-eslint
esbenp.prettier-vscode
foxundermoon.shell-format

## habilitar as seguintes extensões no workspace

biomejs.biome
davidanson.vscode-markdownlint

## reload do vsconde

```html
<Ctrl><Shift><P>
Developer: Reload Window
```

## rodar no diretório do projeto

```zsh

git clone https://github.com/Arvindkr123/tanstack-router-course_exercise
cd tanstack-router-course_exercise
git remote add upstream https://github.com/alialaa/tanstack-router-course
git fetch --all --prune

cd tanstack-router-course_exercise
ls
git fetch --all --prune
git status
git lola
ln -s ~/Downloads/udemy/configurar-biome.md
git checkout -B app-init-meu upstream/app-init
git status
git lola
code-insiders .
mkdir bk
mv ./eslint.config.js ./bk/
cp -ai package.json bk
rm -i package-lock.json
vim package.json
npm install
npm i -D @biomejs/biome
npx biome init
cp -ai biome.json bk
cp -ai ~/Downloads/udemy/biome.json .
mkdir .vscode
cp -ai ~/Downloads/udemy/.vscode/extensions.json .vscode
cp -ai ~/Downloads/udemy/.vscode/settings.json .vscode
history > bk/history-instal-init-biome.md
git add bk/history-instal-init-biome.md
git add .
git commit -am 'changed eslint/prettier to biome to do a better formating...'

```
