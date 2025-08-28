# Prion Notifications - Grafana Plugin

![Header](./src/assets/background-prion-notifications.png)

## 🪙 Sobre

Prion Notifications é um plugin para o Grafana construído em React que permite o envio de notificações personalizadas e integradas.

> ⚠️ Obs: Projeto meramente ilustrativo com fins de estudo e **não deve ser utilizado em produção**.

---

## 🚀 Tecnologias

Esse projeto foi construído :

- Grafana [https://grafana.com/]
- React [https://reactjs.org/]
- Docker [https://www.docker.com/]

---

## 🔧 Como executar

- Git clone -project_url-
- cd /project
- npm i
- npm run dev

- Importante: execute o projeto em um ambiente Linux. Caso esteja no Windows, utilize Docker e baixe a imagem do Grafana para criar um ambiente Linux e rodar o projeto dentro do container Dockerizado.
- **Windows (com Docker Desktop)**
  - Baixe a imagem do Grafana: docker pull grafana/grafana:latest
  - Inicie um container em segundo plano, montando a pasta do projeto e expondo a porta 3000:
    - PowerShell: docker run -d --name projeto-linux --user root -p 3000:3000 -v ${PWD}:/workspace -w /workspace --entrypoint sleep grafana/grafana:latest infinity
    - CMD: docker run -d --name projeto-linux --user root -p 3000:3000 -v %cd%:/workspace -w /workspace --entrypoint sleep grafana/grafana:latest infinity
  - Instale o Node.js dentro do container: docker exec -it projeto-linux bash -lc "apt-get update && apt-get install -y curl gnupg && curl -fsSL https://deb.nodesource.com/setup_20.x | bash - && apt-get install -y nodejs"
  - Execute o projeto dentro do container: docker exec -it projeto-linux bash -lc "npm i && npm run dev"
- Observação: o container permanecerá em segundo plano (-d) enquanto o projeto executa dentro dele.

- Acesse http://localhost:3000 no navegador para visualizar o projeto em execução.
