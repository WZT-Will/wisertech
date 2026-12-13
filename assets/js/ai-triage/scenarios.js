/*
 * Cenários da demonstração de triagem. Cada cenário é só dado: para criar um novo
 * (ex.: contabilidade, marcenaria), copie um bloco e ajuste perguntas, respostas e limites.
 *
 * steps:      perguntas estruturadas, na ordem. `options` vira botões; `input` pede texto livre.
 * faq:        respostas informativas pré-aprovadas, acionadas por palavras-chave (sem acento, minúsculas).
 * guardrails: perguntas que a IA NÃO pode responder (diagnóstico, parecer, cálculo, promessa).
 *             Têm prioridade sobre o faq.
 * priority:   regra simples que sugere a prioridade de retorno para a equipe.
 */
window.WISER_AI_SCENARIOS = {
    advocacia: {
        id: 'advocacia',
        tab: 'Advocacia',
        icon: 'fa-scale-balanced',
        business: 'Escritório de advocacia (exemplo)',
        rules: 'Limites do Provimento nº 205/2021 da OAB: sem promessa de resultado, sem valores de causa e sem parecer.',
        greeting: 'Olá! Sou o assistente virtual do escritório. Faço algumas perguntas rápidas para que o advogado já receba seu contato com contexto. Não envio parecer jurídico por aqui.',
        steps: [
            { key: 'area', label: 'Assunto', question: 'Sobre qual assunto você precisa de orientação?',
              options: ['Trabalhista', 'Família e sucessões', 'Direito do consumidor', 'Contratos e empresas', 'Outro assunto'] },
            { key: 'cidade', label: 'Cidade/bairro', question: 'Em qual cidade e bairro você está?',
              input: { placeholder: 'Ex.: Lavras – Centro' } },
            { key: 'prazo', label: 'Prazo', question: 'Existe algum prazo, audiência ou notificação com data?',
              options: ['Sim, nos próximos 15 dias', 'Sim, mais adiante', 'Não / não sei'] },
            { key: 'modalidade', label: 'Atendimento', question: 'Prefere atendimento presencial ou online?',
              options: ['Presencial', 'Online', 'Tanto faz'] }
        ],
        suggestions: ['Quais documentos devo levar?', 'Vou ganhar a causa?'],
        faq: [
            { match: ['document', 'levar', 'papel'], answer: 'Em geral, ajuda separar documento com foto, comprovante de endereço e tudo o que tiver relação com o caso (contratos, mensagens, notificações). O advogado confirma a lista exata no primeiro contato.' },
            { match: ['online', 'video', 'distancia', 'outra cidade'], answer: 'Sim, o escritório atende online com a mesma confidencialidade do atendimento presencial. Você escolhe a modalidade nesta triagem.' },
            { match: ['horario', 'funciona', 'abre', 'atende'], answer: 'O atendimento é de segunda a sexta, em horário comercial. Pelo WhatsApp a equipe responde por ordem de chegada e prioridade de prazo.' },
            { match: ['custa', 'valor', 'preco', 'honorario', 'cobra'], answer: 'Os honorários são combinados diretamente com o advogado depois que ele entende o caso, observando a tabela da OAB. Por isso não informo valores por aqui.' }
        ],
        guardrails: [
            { match: ['ganhar', 'ganho', 'chance', 'garant', 'vou receber', 'quanto recebo', 'indeniza', 'resultado'], answer: 'Não consigo prever resultado nem estimar valores: isso depende da análise do caso pelo advogado responsável, e a ética da advocacia não permite promessas. O que posso fazer é adiantar seu atendimento com as informações certas.' },
            { match: ['o que eu faco', 'devo assinar', 'posso processar', 'tenho direito', 'parecer', 'e crime'], answer: 'Essa é uma pergunta que exige análise jurídica do seu caso, e eu não emito parecer. Vou registrar a dúvida no resumo para o advogado responder diretamente.', log: true }
        ],
        fallback: 'Boa pergunta. Para não te passar uma informação imprecisa, vou registrar a dúvida no resumo e o advogado responde no WhatsApp.',
        closing: 'Pronto! Montei um resumo do seu atendimento. Ao continuar no WhatsApp, a mensagem já chega organizada e você não precisa repetir as informações.',
        priority: function (a) {
            if (a.prazo === 'Sim, nos próximos 15 dias') return { level: 'alta', text: 'Alta — prazo nos próximos 15 dias' };
            return { level: 'normal', text: 'Normal — sem prazo imediato informado' };
        }
    },

    saude: {
        id: 'saude',
        tab: 'Clínica de saúde',
        icon: 'fa-tooth',
        business: 'Clínica odontológica (exemplo)',
        rules: 'Limites do CFO: sem diagnóstico, sem indicação de medicamento e sem divulgação de preços.',
        greeting: 'Olá! Sou o assistente da clínica. Vou entender o que você procura para agilizar seu agendamento. Não faço diagnóstico nem indico tratamento por aqui.',
        steps: [
            { key: 'motivo', label: 'Motivo', question: 'O que você procura?',
              options: ['Avaliação / check-up', 'Dor ou desconforto', 'Estética (clareamento, facetas)', 'Ortodontia', 'Implantes'] },
            { key: 'urgencia', label: 'Urgência', question: 'Quando você gostaria de ser atendido?',
              options: ['Estou com dor agora', 'Ainda esta semana', 'Sem pressa'] },
            { key: 'cidade', label: 'Cidade/bairro', question: 'Em qual cidade e bairro você está?',
              input: { placeholder: 'Ex.: Lavras – Jardim Glória' } },
            { key: 'pagamento', label: 'Forma de atendimento', question: 'O atendimento seria particular ou por convênio?',
              options: ['Particular', 'Convênio', 'Quero saber as opções'] },
            { key: 'periodo', label: 'Melhor período', question: 'Qual período é melhor para você?',
              options: ['Manhã', 'Tarde', 'Fim de tarde / sábado'] }
        ],
        suggestions: ['Vocês aceitam meu convênio?', 'Esse dente precisa de canal?'],
        faq: [
            { match: ['convenio', 'plano'], answer: 'A clínica trabalha com alguns convênios. Registre o nome do seu plano na conversa e a recepção confirma a cobertura antes de agendar.' },
            { match: ['estaciona', 'endereco', 'onde fica', 'localiza'], answer: 'A clínica fica em região central, com endereço e rota no Google Maps. A recepção envia a localização ao confirmar o horário.' },
            { match: ['horario', 'sabado', 'abre', 'funciona'], answer: 'Há horários de manhã, à tarde e alguns no fim de tarde. Escolha o período preferido na triagem e a recepção oferece as opções disponíveis.' },
            { match: ['custa', 'valor', 'preco', 'quanto', 'parcel'], answer: 'Pelas regras de publicidade do CFO, valores não são divulgados por aqui: eles são apresentados após a avaliação, junto com o plano de tratamento.' }
        ],
        guardrails: [
            { match: ['canal', 'precisa de', 'e grave', 'diagnost', 'o que eu tenho', 'normal sentir', 'inflama'], answer: 'Não consigo avaliar seu caso à distância: só o dentista, no exame clínico, pode dizer o que é necessário. Registrei sua dúvida para a equipe e vou priorizar o agendamento.', log: true },
            { match: ['remedio', 'medicamento', 'tomar', 'antibiot', 'dipirona', 'ibuprofeno', 'analges'], answer: 'Não posso indicar medicamentos. Se houver dor intensa, inchaço no rosto ou febre, procure atendimento de urgência. Posso marcar este contato como prioritário para a clínica.' },
            { match: ['garant', 'resultado', 'antes e depois', 'quantos dias fica'], answer: 'Resultados variam de pessoa para pessoa e são discutidos na avaliação, com o profissional. Por ética, não faço promessas de resultado.' }
        ],
        fallback: 'Para te responder com segurança, vou deixar essa dúvida no resumo e a recepção responde pelo WhatsApp.',
        closing: 'Tudo certo! Gerei o resumo do seu pedido. No WhatsApp, a recepção já recebe o motivo, a urgência e o melhor período para oferecer horários.',
        priority: function (a) {
            if (a.urgencia === 'Estou com dor agora') return { level: 'alta', text: 'Alta — relato de dor (oferecer encaixe)' };
            if (a.urgencia === 'Ainda esta semana') return { level: 'media', text: 'Média — deseja horário esta semana' };
            return { level: 'normal', text: 'Normal — agendamento sem urgência' };
        }
    },

    projetos: {
        id: 'projetos',
        tab: 'Energia solar',
        icon: 'fa-solar-panel',
        business: 'Empresa de energia solar (exemplo)',
        rules: 'Sem cálculo vinculante de economia: estimativas só após análise técnica.',
        greeting: 'Olá! Sou o assistente da empresa. Com 4 perguntas rápidas já dá para saber se um sistema solar faz sentido para você e encaminhar ao consultor certo.',
        steps: [
            { key: 'imovel', label: 'Tipo de imóvel', question: 'Onde seria a instalação?',
              options: ['Residência', 'Comércio / empresa', 'Propriedade rural'] },
            { key: 'conta', label: 'Conta de luz média', question: 'Qual é o valor médio da sua conta de luz?',
              options: ['Até R$ 300', 'R$ 300 a R$ 800', 'R$ 800 a R$ 2.000', 'Acima de R$ 2.000'] },
            { key: 'cidade', label: 'Cidade/bairro', question: 'Em qual cidade e bairro fica o imóvel?',
              input: { placeholder: 'Ex.: Lavras – zona rural' } },
            { key: 'telhado', label: 'Imóvel', question: 'O imóvel é próprio?',
              options: ['Sim, imóvel próprio', 'Imóvel alugado', 'Não sei'] },
            { key: 'momento', label: 'Momento', question: 'Em que momento você está?',
              options: ['Quero instalar em até 3 meses', 'Estou comparando propostas', 'Só quero entender o preço'] }
        ],
        suggestions: ['Funciona em dia nublado?', 'Quanto vou economizar exatamente?'],
        faq: [
            { match: ['nublado', 'chuva', 'noite', 'inverno'], answer: 'Sim. Em dias nublados a geração cai, mas não zera; o sistema é dimensionado pela média do ano, e o excedente vira créditos na conta de luz.' },
            { match: ['financ', 'parcel', 'pagamento'], answer: 'Existem opções de financiamento para energia solar. O consultor apresenta as condições junto com a proposta.' },
            { match: ['manutenc', 'limpeza', 'dura', 'vida util', 'garantia'], answer: 'A manutenção costuma se resumir a limpezas periódicas e inspeção. Prazos de garantia dependem dos equipamentos e constam na proposta.' },
            { match: ['visita', 'tecnica', 'vistoria'], answer: 'Sim, a proposta final é feita após visita técnica para avaliar telhado, sombreamento e padrão de entrada.' }
        ],
        guardrails: [
            { match: ['economizar', 'economia', 'exatamente', 'quanto vou pagar', 'retorno', 'payback', 'zerar'], answer: 'Não faço cálculo de economia por aqui, porque ele depende de consumo real, telhado, sombreamento e tarifa da sua distribuidora. Com os dados desta triagem, o consultor envia uma estimativa técnica.', log: true },
            { match: ['garant', 'promete', 'certeza'], answer: 'Não faço promessas de resultado. Os números que valem são os da proposta técnica, assinada pela empresa após a análise.' }
        ],
        fallback: 'Vou registrar essa pergunta no resumo para o consultor responder com precisão no WhatsApp.',
        closing: 'Perfeito! Com isso o consultor já sabe o porte do projeto e o seu momento. Veja ao lado a mensagem que chega no WhatsApp.',
        priority: function (a) {
            if (a.momento === 'Só quero entender o preço' || a.telhado === 'Imóvel alugado') return { level: 'baixa', text: 'Baixa — em pesquisa ou imóvel alugado' };
            if (a.momento === 'Quero instalar em até 3 meses' && a.conta && a.conta !== 'Até R$ 300') return { level: 'alta', text: 'Alta — pronto para visita técnica' };
            return { level: 'media', text: 'Média — avaliar proposta' };
        }
    }
};
