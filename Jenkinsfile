pipeline {
    // Define que pode rodar em qualquer agente disponível (no seu caso, o Ubuntu com Jenkins)
    agent any

    // Variáveis de ambiente disponíveis durante toda a pipeline
    environment {
        // Indica para o Playwright que está rodando em ambiente de CI
        CI = 'true'
    }

    stages {

        stage('Checkout') {
            steps {
                // Faz o clone do repositório configurado no Jenkins (GitHub/GitLab)
                checkout scm
            }
        }

        stage('Show environment') {
            steps {
                // Executa comandos no shell do Linux (Ubuntu)
                sh '''
                    echo "Current directory:"
                    pwd

                    echo "Files:"
                    ls -la

                    echo "Node version:"
                    node -v || true

                    echo "NPM version:"
                    npm -v || true
                '''
                // OBS:
                // "|| true" evita que a pipeline quebre se node/npm não estiverem instalados
            }
        }

        stage('Install dependencies') {
            steps {
                // Instala as dependências do projeto com base no package-lock.json
                // Mais confiável que npm install para CI
                sh 'npm ci'
            }
        }

        stage('Install Playwright browsers') {
            steps {
                // Instala o Chromium + dependências do sistema (Linux)
                // "--with-deps" resolve libs necessárias automaticamente
                sh 'npx playwright install --with-deps chromium'
            }
        }

        stage('Run tests') {
            steps {
                // Executa os testes Playwright usando o projeto "chromium"
                // Definido no playwright.config.ts
                sh 'npx playwright test --project=chromium'
            }
        }
    }

    post {

        always {
            // Esse bloco SEMPRE roda, independente de sucesso ou falha

            echo 'Archiving artifacts and reports...'

            // Salva o relatório HTML do Playwright como artefato do build
            archiveArtifacts artifacts: 'playwright-report/**', allowEmptyArchive: true

            // Salva os resultados de teste (incluindo traces, screenshots, etc)
            archiveArtifacts artifacts: 'test-results/**', allowEmptyArchive: true

            // Publica os resultados no formato JUnit para o Jenkins interpretar
            // Isso permite ver testes passando/falhando na UI do Jenkins
            junit testResults: 'test-results/*.xml', allowEmptyResults: true

            // Limpa o workspace após execução (boa prática em CI)
            cleanWs()
        }

        success {
            // Executa apenas se TODOS os stages passaram
            echo 'Build OK - testes executados com sucesso.'
        }

        failure {
            // Executa se algum stage falhou (teste ou pipeline)
            echo 'Build FAILED - houve falha na pipeline ou nos testes.'
        }
    }
}