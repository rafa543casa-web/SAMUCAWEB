# Samuel Monitoramento Terapeutico

Primeira versao navegavel em PWA para acompanhamento terapeutico entre sessoes.

## O que esta incluido

- Painel do psicologo com metricas, alertas, agenda e graficos.
- Cadastro/listagem de pacientes com sinalizacao de risco.
- Registro diario de humor, ansiedade, estresse, energia, sono e observacoes.
- Diario emocional com suporte previsto para texto e audio.
- Atividades terapeuticas com prazo, status e comentarios.
- Questionarios personalizaveis por tipo de pergunta.
- Relatorios de humor, ansiedade, estresse, sono e conclusao de atividades.
- Assistente IA com limites clinicos explicitos.
- Area de seguranca e privacidade alinhada a LGPD.
- Modo claro/escuro e layout responsivo para celular, tablet e desktop.

## Como abrir

Abra `index.html` no navegador ou sirva a pasta `outputs` em um servidor local. Para recursos PWA como service worker, use `http://localhost` ou hospedagem HTTPS.

## Modelo Firebase sugerido

Colecoes principais:

- `users/{uid}`: perfil, papel (`psychologist` ou `patient`), nome, email, status.
- `psychologists/{psychologistId}/patients/{patientId}`: vinculo clinico e dados administrativos.
- `dailyRecords/{recordId}`: paciente, psicologo, humor, ansiedade, estresse, energia, sono, observacoes, anexos, data.
- `emotionalDiary/{entryId}`: paciente, psicologo, texto, sentimentos, audio, criadoEm.
- `activities/{activityId}`: paciente, psicologo, titulo, descricao, prazo, status, comentarios.
- `questionnaires/{questionnaireId}`: psicologo, titulo, perguntas, pacientesAlvo.
- `questionnaireResponses/{responseId}`: questionario, paciente, psicologo, respostas, criadoEm.
- `materials/{materialId}`: psicologo, paciente, tipo, url, titulo, criadoEm.
- `alerts/{alertId}`: paciente, psicologo, tipo, severidade, status, criadoEm.

## Regras de acesso

- Psicologo cria e edita pacientes vinculados a ele.
- Paciente le apenas seus proprios registros, atividades, materiais e respostas.
- Psicologo le apenas dados dos pacientes vinculados.
- Registros clinicos nao devem ser publicos.
- Uploads devem usar Firebase Storage com caminhos por paciente e psicologo.
- Dados sensiveis devem ter criptografia em transito, regras de acesso rigorosas e logs de auditoria.

## Limites clinicos

O sistema e uma ferramenta de apoio ao acompanhamento psicologico. Ele nao realiza diagnostico, nao prescreve medicamentos, nao substitui psicoterapia e nao emite parecer clinico.

## Proximos passos recomendados

1. Migrar a interface para Flutter com rotas separadas para psicologo e paciente.
2. Integrar Firebase Authentication com controle de perfil.
3. Implementar Firestore, Storage e Cloud Messaging.
4. Criar Cloud Functions para alertas emocionais e ausencia de registros.
5. Adicionar consentimento LGPD, politica de retencao e exportacao/exclusao de dados.
