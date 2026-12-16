/*
 * Dados do configurador "Montar proposta por nicho". Só dados: a interface fica em configurator.js.
 *
 * Para incluir um nicho: acrescente um item em `niches`. `specialties` é opcional e permite
 * refinar a conformidade (conselho de classe) e os entregáveis específicos.
 * Regras de redação: descrever entregáveis, nunca prometer resultado, número de contatos ou posição no Google.
 */
window.WISER_PROPOSAL = {
    niches: [
        {
            id: 'advocacia',
            label: 'Advocacia',
            hint: 'Escritórios e advogados autônomos',
            icon: 'fa-scale-balanced',
            council: 'OAB · Provimento nº 205/2021',
            compliance: 'Conteúdo informativo e sóbrio, dentro do Provimento nº 205/2021 da OAB: sem promessa de resultado, sem valores de causa ou honorários e sem captação indevida.',
            focus: [
                'Páginas por área de atuação, em linguagem clara para quem não é da área',
                'Triagem por assunto, prazo e modalidade (presencial ou online), sem parecer pela página'
            ]
        },
        {
            id: 'saude',
            label: 'Saúde',
            hint: 'Odontologia, psicologia, fisioterapia',
            icon: 'fa-stethoscope',
            specialties: [
                {
                    id: 'odonto', label: 'Odontologia', council: 'CFO',
                    compliance: 'Texto e imagens dentro das regras de publicidade do CFO: sem preços ou promoções, sem “antes e depois” fora das normas e sem promessa de resultado.',
                    focus: ['Apresentação do responsável técnico, CRO e especialidades', 'Triagem por motivo, urgência, convênio ou particular e melhor período']
                },
                {
                    id: 'psico', label: 'Psicologia', council: 'CFP',
                    compliance: 'Comunicação dentro do Código de Ética do CFP: sem promessa de cura ou de resultado, sem depoimentos de pacientes e com atenção ao sigilo desde o primeiro contato.',
                    focus: ['Apresentação da abordagem, público atendido e CRP', 'Primeiro contato acolhedor: modalidade (presencial ou online) e disponibilidade, sem pedir relato clínico']
                },
                {
                    id: 'fisio', label: 'Fisioterapia', council: 'COFFITO',
                    compliance: 'Publicidade dentro das resoluções do COFFITO: informação sobre áreas de atuação, sem promessa de resultado e sem diagnóstico pela página.',
                    focus: ['Páginas por área (ortopédica, neurológica, pélvica etc.) e CREFITO', 'Triagem por área, encaminhamento médico, convênio e melhor período']
                }
            ],
            focus: ['Apresentação do profissional, registro no conselho e áreas de atuação', 'Triagem para agendamento sem diagnóstico pela página']
        },
        {
            id: 'projetos',
            label: 'Engenharia & Projetos',
            hint: 'Energia solar, marcenaria e planejados',
            icon: 'fa-compass-drafting',
            specialties: [
                {
                    id: 'solar', label: 'Energia solar',
                    focus: ['Orçamento guiado: tipo de imóvel, faixa da conta de luz, cidade e momento de compra', 'Explicação de créditos de energia e etapas até a homologação, sem cálculo de economia antes da análise técnica']
                },
                {
                    id: 'marcenaria', label: 'Marcenaria e planejados',
                    focus: ['Galeria de projetos executados organizada por ambiente', 'Orçamento guiado: ambientes, medidas aproximadas ou planta, prazo e faixa de investimento']
                }
            ],
            focus: ['Galeria de projetos executados e etapas do serviço', 'Orçamento guiado com porte do projeto, região e prazo']
        },
        {
            id: 'servicos',
            label: 'Automotivo, Pet ou Contabilidade',
            hint: 'Estética automotiva, veterinária, contábil',
            icon: 'fa-briefcase',
            specialties: [
                {
                    id: 'automotivo', label: 'Estética automotiva',
                    focus: ['Galeria de serviços por tipo (polimento, vitrificação, higienização)', 'Agendamento guiado por veículo, serviço desejado e disponibilidade']
                },
                {
                    id: 'pet', label: 'Medicina veterinária', council: 'CFMV',
                    compliance: 'Comunicação dentro das normas do CFMV: sem diagnóstico ou indicação de medicamento pela página e orientação clara para casos de urgência.',
                    focus: ['Serviços, responsável técnico (CRMV) e estrutura da clínica', 'Triagem por espécie, motivo e urgência, com caminho direto para emergência']
                },
                {
                    id: 'contabil', label: 'Contabilidade', council: 'CFC',
                    compliance: 'Publicidade dentro do Código de Ética do CFC: informação sobre serviços, sem promessa de economia tributária e sem depreciar concorrentes.',
                    focus: ['Serviços por perfil (MEI, Simples Nacional, Lucro Presumido) e CRC', 'Triagem por regime, faturamento aproximado e número de funcionários']
                }
            ],
            focus: ['Páginas por serviço com fotos reais e área de atendimento', 'Agendamento ou orçamento guiado antes do WhatsApp']
        },
        {
            id: 'outro',
            label: 'Outro segmento',
            hint: 'Conte no WhatsApp',
            icon: 'fa-ellipsis',
            focus: ['Estrutura definida no diagnóstico, a partir das perguntas que mais chegam hoje']
        }
    ],

    situations: [
        {
            id: 'sem-site',
            label: 'Ainda não tenho site',
            hint: 'Dependo de Google Maps, Instagram ou página de links',
            summary: 'Sem site (Google Maps, Instagram ou página de links)',
            start: 'Criar o endereço oficial do negócio, para onde o Google Maps, o Instagram e a página de links passam a apontar.'
        },
        {
            id: 'tem-site',
            label: 'Já tenho site',
            hint: 'Quero que ele gere mais contatos qualificados',
            summary: 'Já tem site e quer melhorar a conversão',
            start: 'Revisar o site atual (velocidade no celular, clareza da oferta e caminho até o contato) antes de propor mudanças.'
        }
    ],

    modules: [
        {
            id: 'landing',
            label: 'Landing page sob medida',
            hint: 'Página rápida, com seus serviços e próximos passos',
            icon: 'fa-display',
            items: ['Página sob medida, feita primeiro para o celular e leve no 4G', 'Textos escritos para o seu nicho e aprovados por você']
        },
        {
            id: 'ia',
            label: 'Triagem com IA antes do WhatsApp',
            hint: 'Responde dúvidas iniciais e organiza o pedido',
            icon: 'fa-robot',
            items: ['Assistente com respostas aprovadas por você e perguntas de triagem do seu nicho', 'Resumo estruturado entregue ao seu WhatsApp, com limites para o que exige o profissional']
        },
        {
            id: 'seo',
            label: 'SEO local e domínio próprio',
            hint: 'Ser encontrado na busca da sua cidade',
            icon: 'fa-location-dot',
            items: ['Domínio registrado em seu nome', 'Títulos, dados estruturados e conteúdo por serviço e cidade, alinhados ao Perfil da Empresa no Google']
        }
    ],

    /* Sempre incluídos, em qualquer proposta */
    base: [
        'Botões de contato para WhatsApp, telefone e rota no mapa',
        'Publicação com HTTPS e conteúdo sob sua titularidade'
    ]
};
