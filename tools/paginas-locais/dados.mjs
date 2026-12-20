/*
 * Conteúdo das páginas locais por profissão (pilar de SEO local).
 * Depois de editar, gere de novo:  node tools/paginas-locais/gerar.mjs
 *
 * Regras de redação (as mesmas do configurador em assets/js/proposal/niches.js):
 * descrever entregáveis, nunca prometer resultado, número de contatos ou posição no Google,
 * e manter os limites de cada conselho de classe.
 */

export const site = {
    url: 'https://www.wisertech.com.br',
    whatsapp: '5531975095497',
    telefone: '+55-31-97509-5497',
    cidadeBase: 'Lavras',
    uf: 'MG',
    pasta: 'lavras',
    // Mesma área de atendimento cadastrada no Perfil da Empresa no Google
    cidades: ['Lavras', 'Ijaci', 'Ribeirão Vermelho', 'Perdões', 'Nepomuceno', 'Itumirim', 'Luminárias',
        'Carrancas', 'Ingaí', 'Itutinga', 'Bom Sucesso', 'Campo Belo', 'Varginha']
};

const buscaLocal = ['Busca local', 'Títulos, dados estruturados e conteúdo para Lavras e região, alinhados ao Perfil da Empresa no Google.'];

export const nichos = [
    {
        slug: 'advogados',
        icone: 'fa-scale-balanced',
        nome: 'Advocacia',
        publico: 'advogados',
        publicoLongo: 'advogados e escritórios de advocacia',
        conselho: 'OAB',
        norma: 'Provimento nº 205/2021 da OAB',
        h1: 'Site para advogados em Lavras, dentro das regras da OAB.',
        lead: 'Quem procura um advogado em Lavras normalmente começa pelo Google e decide pela clareza. A WiserTech cria a página do seu escritório com as áreas de atuação explicadas em linguagem simples e uma triagem que organiza o caso antes do WhatsApp, respeitando o Provimento nº 205/2021 da OAB.',
        descricao: 'Site e landing page para advogados e escritórios em Lavras-MG: áreas de atuação em linguagem clara, triagem antes do WhatsApp e publicidade dentro do Provimento nº 205/2021 da OAB.',
        conformidade: 'Conteúdo informativo e sóbrio, dentro do Provimento nº 205/2021 da OAB: sem promessa de resultado, sem valores de causa ou honorários e sem captação indevida.',
        dores: [
            'O cliente chega ao WhatsApp sem saber qual área do Direito resolve o problema dele.',
            'O perfil no Instagram não explica as áreas de atuação nem transmite a sobriedade que a profissão pede.',
            'Sem site, o escritório depende de indicação e do Google Maps para ser encontrado.'
        ],
        entregas: [
            ['Páginas por área de atuação', 'Trabalhista, família, previdenciário, consumidor ou as áreas que você atende, explicadas para quem não é da área.'],
            ['Triagem antes do WhatsApp', 'Assunto, prazo, cidade e modalidade (presencial ou online), sem emitir parecer pela página.'],
            ['Apresentação do advogado', 'Formação, inscrição na OAB e forma de atendimento, com fotos reais do escritório.'],
            buscaLocal
        ],
        triagem: [
            'Qual é o assunto: trabalho, família, aposentadoria, consumo?',
            'Existe prazo correndo ou audiência marcada?',
            'Prefere atendimento presencial em Lavras ou online?',
            'Qual o melhor horário para o retorno?'
        ],
        limites: [
            'Sem promessa de resultado ou de êxito na causa',
            'Sem divulgação de honorários ou valores de causa',
            'Sem captação de clientela ou linguagem mercantil',
            'Sem parecer jurídico pelo site ou pelo assistente'
        ],
        faq: [
            ['Advogado pode ter site?', 'Pode. O Provimento nº 205/2021 da OAB permite a publicidade informativa, como um site com áreas de atuação, formação e formas de contato, desde que sóbria e sem captação indevida de clientela.'],
            ['Posso colocar o valor da consulta ou dos honorários no site?', 'Não é o caminho: as regras de publicidade da OAB vedam a divulgação de valores de honorários. A página explica como funciona o primeiro atendimento e leva o contato para uma conversa.'],
            ['A triagem com IA dá orientação jurídica?', 'Não. Ela só organiza o pedido: assunto, prazos, cidade e preferência de atendimento. A orientação fica com o advogado, e o resumo chega ao seu WhatsApp.'],
            ['Quem revisa os textos?', 'A WiserTech escreve a partir do diagnóstico, e a aprovação final é sempre do advogado responsável.']
        ],
        demo: 'https://advocacia.wisertech.com.br/'
    },
    {
        slug: 'dentistas',
        icone: 'fa-tooth',
        nome: 'Odontologia',
        publico: 'dentistas',
        publicoLongo: 'dentistas e clínicas odontológicas',
        conselho: 'CFO',
        norma: 'normas de publicidade do CFO',
        h1: 'Site para dentistas em Lavras, dentro das normas do CFO.',
        lead: 'O paciente compara consultórios no Google antes de marcar. A WiserTech cria a página do seu consultório com os tratamentos explicados com clareza, o responsável técnico em destaque e uma triagem que separa urgência, avaliação e retorno antes do WhatsApp.',
        descricao: 'Site e landing page para dentistas e clínicas odontológicas em Lavras-MG: tratamentos explicados, responsável técnico e CRO em destaque, triagem antes do WhatsApp e publicidade dentro das normas do CFO.',
        conformidade: 'Texto e imagens dentro das regras de publicidade do CFO: sem preços ou promoções, sem “antes e depois” fora das normas e sem promessa de resultado.',
        dores: [
            'Pedidos de “quanto custa?” no WhatsApp que tomam o tempo da recepção.',
            'Urgências misturadas com dúvidas simples na mesma fila de mensagens.',
            'Instagram bonito, mas sem informação sobre tratamentos, convênios e localização.'
        ],
        entregas: [
            ['Páginas por tratamento', 'Clínica geral, ortodontia, implantes, estética ou as especialidades do consultório, em linguagem clara.'],
            ['Triagem antes do WhatsApp', 'Motivo, urgência, convênio ou particular e melhor período para a avaliação.'],
            ['Responsável técnico em destaque', 'Nome, número do CRO e especialidades registradas, como pedem as normas do conselho.'],
            buscaLocal
        ],
        triagem: [
            'O que motivou a consulta: dor, avaliação, manutenção ou estética?',
            'É uma urgência?',
            'Tem convênio ou será particular?',
            'Qual o melhor período para a avaliação?'
        ],
        limites: [
            'Sem preços ou promoções na página',
            'Sem “antes e depois” fora das normas do CFO',
            'Sem promessa de resultado',
            'Sem diagnóstico pelo site ou pelo assistente'
        ],
        faq: [
            ['Dentista pode divulgar preço no site?', 'As normas de publicidade do CFO restringem a divulgação de preços e promoções. Por isso a página explica os tratamentos e leva o paciente para a avaliação, onde o orçamento é feito.'],
            ['Posso mostrar fotos de antes e depois?', 'Só dentro do que as normas do CFO permitem. Na dúvida, a página usa fotos da estrutura, da equipe e do atendimento, e o responsável técnico revisa tudo antes da publicação.'],
            ['O assistente atende urgência?', 'Ele identifica a urgência e mostra o caminho mais rápido de contato com o consultório, sem orientar tratamento.'],
            ['O site precisa mostrar o CRO?', 'Sim. O responsável técnico e o número de inscrição no CRO aparecem na página.']
        ],
        demo: 'https://odonto.wisertech.com.br/'
    },
    {
        slug: 'psicologos',
        icone: 'fa-brain',
        nome: 'Psicologia',
        publico: 'psicólogos',
        publicoLongo: 'psicólogos e consultórios de psicologia',
        conselho: 'CFP',
        norma: 'Código de Ética do CFP',
        h1: 'Site para psicólogos em Lavras, dentro do Código de Ética do CFP.',
        lead: 'Quem procura terapia quer entender a abordagem e se sentir seguro antes de escrever. A WiserTech cria a sua página com apresentação, abordagem e público atendido, e um primeiro contato acolhedor que não pede relato clínico pelo site.',
        descricao: 'Site e landing page para psicólogos em Lavras-MG: apresentação, abordagem, atendimento presencial e online e primeiro contato acolhedor, dentro do Código de Ética do CFP.',
        conformidade: 'Comunicação dentro do Código de Ética do CFP: sem promessa de cura ou de resultado, sem preço como forma de propaganda e com atenção ao sigilo desde o primeiro contato.',
        dores: [
            'Pessoas que não sabem se a sua abordagem combina com o que procuram.',
            'Primeiras mensagens longas e delicadas chegando sem nenhum cuidado com o sigilo.',
            'Atendimento online e presencial sem explicação clara de como funciona cada um.'
        ],
        entregas: [
            ['Apresentação e abordagem', 'Formação, abordagem teórica, público atendido e número do CRP.'],
            ['Primeiro contato acolhedor', 'Modalidade (presencial em Lavras ou online) e disponibilidade, sem pedir relato clínico.'],
            ['Atendimento online explicado', 'Como funciona a sessão online, com o cadastro no e-Psi informado.'],
            buscaLocal
        ],
        triagem: [
            'O atendimento é para você, para criança ou adolescente, ou para casal?',
            'Prefere presencial em Lavras ou online?',
            'Quais dias e horários funcionam melhor?',
            'Como prefere ser contatado?'
        ],
        limites: [
            'Sem promessa de cura ou de resultado',
            'Sem preço como forma de propaganda',
            'Sem pedir relato clínico pelo site',
            'Sem orientação terapêutica pelo assistente'
        ],
        faq: [
            ['Psicólogo pode ter site?', 'Pode, com conteúdo informativo: formação, abordagem, público atendido, modalidade e CRP. O Código de Ética do CFP veda a previsão de resultados, o preço como propaganda e a divulgação sensacionalista.'],
            ['Posso usar depoimentos de pacientes?', 'Não recomendamos: depoimentos expõem o vínculo terapêutico e esbarram no sigilo. A confiança vem da apresentação clara do profissional e da abordagem.'],
            ['Atendo online. O que a página precisa informar?', 'Como funciona a sessão online e que você tem cadastro no e-Psi, exigido pelo CFP para o atendimento online. O assistente só pergunta modalidade e disponibilidade.'],
            ['O assistente conversa sobre o que a pessoa está sentindo?', 'Não. Ele acolhe, pergunta só o necessário para o agendamento e encaminha para você. Se a pessoa relatar uma crise, mostra contatos de emergência, como o CVV (188).']
        ]
    },
    {
        slug: 'fisioterapeutas',
        icone: 'fa-person-walking',
        nome: 'Fisioterapia',
        publico: 'fisioterapeutas',
        publicoLongo: 'fisioterapeutas e clínicas de fisioterapia',
        conselho: 'COFFITO',
        norma: 'normas do COFFITO',
        h1: 'Site para fisioterapeutas em Lavras, dentro das normas do COFFITO.',
        lead: 'O paciente chega com encaminhamento, dor ou indicação e quer saber se você atende o caso dele. A WiserTech cria a página com as áreas de atuação bem explicadas e uma triagem que organiza encaminhamento, convênio e horário antes do WhatsApp.',
        descricao: 'Site e landing page para fisioterapeutas e clínicas em Lavras-MG: áreas de atuação, CREFITO, atendimento em clínica ou domiciliar e triagem antes do WhatsApp, dentro das normas do COFFITO.',
        conformidade: 'Publicidade dentro das resoluções do COFFITO: informação sobre áreas de atuação, sem promessa de resultado e sem diagnóstico pela página.',
        dores: [
            'Pacientes que não sabem se a clínica atende a área de que precisam.',
            'Perguntas repetidas sobre convênio, encaminhamento e horários.',
            'Atendimento domiciliar ou em clínica sem área de cobertura clara.'
        ],
        entregas: [
            ['Páginas por área', 'Ortopédica, neurológica, pélvica, respiratória ou as áreas que você atende, com o número do CREFITO.'],
            ['Triagem antes do WhatsApp', 'Área, encaminhamento médico, convênio ou particular e melhor período.'],
            ['Atendimento domiciliar', 'Bairros e cidades atendidos em Lavras e região, quando houver.'],
            buscaLocal
        ],
        triagem: [
            'Qual a área: ortopédica, neurológica, pélvica, respiratória?',
            'Tem encaminhamento médico?',
            'Convênio ou particular?',
            'Prefere a clínica ou atendimento domiciliar?'
        ],
        limites: [
            'Sem promessa de resultado ou de prazo de recuperação',
            'Sem diagnóstico pelo site ou pelo assistente',
            'Sem orientação de exercícios pelo assistente',
            'Sem imagem de paciente sem autorização'
        ],
        faq: [
            ['Fisioterapeuta pode anunciar na internet?', 'Pode, com conteúdo informativo sobre as áreas de atuação, o número do CREFITO e as formas de atendimento, sem promessa de resultado.'],
            ['Preciso de site se já recebo encaminhamentos?', 'O encaminhamento muitas vezes vira uma busca no Google. A página confirma que você atende aquela área, mostra onde fica e facilita o primeiro contato.'],
            ['O assistente pode orientar exercícios?', 'Não. Ele organiza o pedido e encaminha para você. Avaliação e orientação ficam com o fisioterapeuta.'],
            ['Atendo em casa. A página mostra isso?', 'Sim. Listamos os bairros e as cidades atendidos, e o assistente pergunta o endereço aproximado para você confirmar.']
        ]
    },
    {
        slug: 'contadores',
        icone: 'fa-calculator',
        nome: 'Contabilidade',
        publico: 'contadores',
        publicoLongo: 'contadores e escritórios de contabilidade',
        conselho: 'CFC',
        norma: 'Código de Ética do CFC',
        h1: 'Site para contadores em Lavras, dentro do Código de Ética do CFC.',
        lead: 'Quem vai abrir empresa ou trocar de contador pesquisa no Google. A WiserTech cria a página do seu escritório com os serviços por perfil de cliente e uma triagem que já informa regime, faturamento e porte antes do WhatsApp.',
        descricao: 'Site e landing page para contadores e escritórios de contabilidade em Lavras-MG: serviços por perfil (MEI, Simples, Presumido), CRC e triagem antes do WhatsApp, dentro do Código de Ética do CFC.',
        conformidade: 'Publicidade dentro do Código de Ética do CFC: informação sobre serviços, sem promessa de economia tributária e sem depreciar concorrentes.',
        dores: [
            'Contatos que chegam sem informação de regime, faturamento ou número de funcionários.',
            'Dúvidas repetidas de MEI e de empresas do Simples tomando o tempo da equipe.',
            'Escritório conhecido por indicação, mas difícil de achar no Google.'
        ],
        entregas: [
            ['Serviços por perfil', 'MEI, Simples Nacional, Lucro Presumido, abertura de empresa e folha, com o número do CRC.'],
            ['Triagem antes do WhatsApp', 'Regime atual, faturamento aproximado, número de funcionários e o que o cliente precisa.'],
            ['Conteúdo de apoio', 'Explicações curtas sobre MEI e Simples, sem cálculo vinculante.'],
            buscaLocal
        ],
        triagem: [
            'Vai abrir empresa ou já tem CNPJ?',
            'Qual o regime: MEI, Simples ou Presumido?',
            'Qual o faturamento mensal aproximado e o número de funcionários?',
            'O que precisa: troca de contador, abertura, folha ou imposto de renda?'
        ],
        limites: [
            'Sem promessa de economia tributária',
            'Sem depreciar outros escritórios',
            'Sem cálculo vinculante pelo site ou pelo assistente',
            'Sem análise do caso fora do atendimento do contador'
        ],
        faq: [
            ['Contador pode fazer publicidade?', 'Pode, de forma informativa e sem concorrência desleal, como pede o Código de Ética do CFC: serviços oferecidos, registro no CRC e formas de contato.'],
            ['Posso ter um simulador de impostos no site?', 'Sim, como ferramenta informativa e com aviso claro de que o valor é estimado e depende da análise do escritório. A demonstração de contabilidade mostra um exemplo.'],
            ['O assistente responde dúvidas fiscais?', 'Responde dúvidas gerais aprovadas por você, como documentos para abrir empresa. A análise do caso fica com o contador.'],
            ['Meus clientes são de várias cidades. A página ajuda?', 'Sim. Além de Lavras, listamos as cidades da região que você atende, e o atendimento digital vale para qualquer lugar.']
        ],
        demo: 'https://contabilidade.wisertech.com.br/'
    },
    {
        slug: 'veterinarios',
        icone: 'fa-paw',
        nome: 'Medicina veterinária',
        publico: 'veterinários',
        publicoLongo: 'médicos-veterinários e clínicas veterinárias',
        conselho: 'CFMV',
        norma: 'normas do CFMV',
        h1: 'Site para veterinários em Lavras, dentro das normas do CFMV.',
        lead: 'O tutor com o pet doente procura rápido e decide por quem responde com clareza. A WiserTech cria a página da sua clínica com serviços, estrutura e um caminho direto para urgência, e uma triagem que organiza espécie, motivo e horário antes do WhatsApp.',
        descricao: 'Site e landing page para veterinários e clínicas veterinárias em Lavras-MG: serviços, responsável técnico e CRMV, caminho para urgência e triagem antes do WhatsApp, dentro das normas do CFMV.',
        conformidade: 'Comunicação dentro das normas do CFMV: sem diagnóstico ou indicação de medicamento pela página e orientação clara para casos de urgência.',
        dores: [
            'Urgências chegando misturadas com pedidos de banho e vacina.',
            'Perguntas sobre medicamento e dose que não podem ser respondidas por mensagem.',
            'Horário, emergência e localização da clínica espalhados em lugares diferentes.'
        ],
        entregas: [
            ['Serviços e estrutura', 'Consultas, vacinação, cirurgia, exames e o que a clínica oferece, com o responsável técnico e o CRMV.'],
            ['Caminho para urgência', 'Botão direto para emergência, com horário e telefone sempre visíveis.'],
            ['Triagem antes do WhatsApp', 'Espécie, motivo, urgência e melhor horário.'],
            buscaLocal
        ],
        triagem: [
            'Qual a espécie: cão, gato ou outra?',
            'Qual o motivo: consulta, vacina, exame ou retorno?',
            'É uma urgência?',
            'Qual o melhor horário?'
        ],
        limites: [
            'Sem diagnóstico pelo site ou pelo assistente',
            'Sem indicação de medicamento ou dose',
            'Orientação clara para casos de urgência',
            'Responsável técnico e CRMV identificados'
        ],
        faq: [
            ['O assistente pode orientar sobre medicamento?', 'Não. Diagnóstico e prescrição exigem o médico-veterinário. O assistente encaminha o pedido e, em urgência, mostra o contato direto da clínica.'],
            ['A página mostra plantão e emergência?', 'Sim, com horário e telefone em destaque e um botão de emergência que leva direto ao contato.'],
            ['Precisa aparecer o CRMV?', 'Sim. O responsável técnico e o número de inscrição no CRMV ficam identificados na página.'],
            ['Atendo em domicílio ou no campo. Dá para mostrar?', 'Sim. Listamos as cidades e áreas atendidas em Lavras e região, inclusive o atendimento rural, se você fizer.']
        ]
    }
];
