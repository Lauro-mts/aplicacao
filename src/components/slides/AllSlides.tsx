'use client'
import React from 'react'
import { colors } from '../ui/tokens'
import {
  Slide, SlidePad, SlideLogo, Tag,
  CoverTitle, CoverAccent, CoverSub, CoverMeta,
  SectionTitle, SlideTitle, SlideBody, BigQuote,
  Card, CardDark, CardTitle, CardBody, CardNum,
  Cols2, Cols3, CheckList, StepRow, HighlightBox,
  ObjCard, AccentStat, AccentDivider,
  SplitLayout, SplitContent, SplitAccent, LexaLogo,
} from '../ui/SlideComponents'

// ─── Slide 1: Capa ───────────────────────────────────────────────────────────
export function Slide01() {
  return (
    <Slide variant="dark">

      <SlidePad center>
        <Tag variant="white">Congresso de IA para advocacia</Tag>
        <CoverTitle>
          Como construir uma <CoverAccent>máquina de contratos</CoverAccent> com IA no seu escritório
        </CoverTitle>
        <CoverSub>Atrair, qualificar e fechar clientes de forma previsível — sem depender de indicação</CoverSub>
        <CoverMeta items={['Advocacia + IA', 'Processo comercial', 'Resultados reais']} />
      </SlidePad>
      <SlideLogo onDark />
    </Slide>
  )
}

// ─── Slide 2: A Dor ──────────────────────────────────────────────────────────
export function Slide02() {
  return (
    <Slide variant="white">
      <SplitLayout>
        <SplitContent>
          <Tag variant="purple">O problema</Tag>
          <SlideTitle>Você trabalha muito.<br />O resultado não reflete.</SlideTitle>
          <SlideBody>Existe um gargalo invisível entre o lead que chega e o contrato que fecha.</SlideBody>
          <CheckList items={[
            'Leads desqualificados tomando seu tempo',
            'Sem processo comercial definido',
            'Trabalho manual repetitivo e cansativo',
            'Alta rotatividade na equipe comercial',
          ]} />
        </SplitContent>
        <SplitAccent>
          <AccentStat num="95%" label="dos escritórios não têm processo comercial estruturado" />
          <AccentDivider />
          <AccentStat num="5h" label="por dia gastos com leads que nunca vão fechar" />
        </SplitAccent>
      </SplitLayout>
      <SlideLogo />
    </Slide>
  )
}

// ─── Slide 3: O mercado mudou ─────────────────────────────────────────────────
export function Slide03() {
  return (
    <Slide variant="dark">

      <SlidePad center>
        <Tag variant="white">Contexto</Tag>
        <SectionTitle>O mercado mudou.<br /><span style={{ color: colors.violet }}>Três vezes.</span></SectionTitle>
        <StepRow steps={[
          { num: '1', title: 'Era da reputação', body: 'A demanda chegava até você. Bastava ser bom.' },
          { num: '2', title: 'Era do digital', body: 'Quem estava no Instagram saía na frente.' },
          { num: '3', title: 'Hoje', body: 'Antes do cliente perceber a dor, outro advogado já captou ele.' },
        ]} />
      </SlidePad>
      <SlideLogo onDark />
    </Slide>
  )
}

// ─── Slide 4: A Absolvição ────────────────────────────────────────────────────
export function Slide04() {
  return (
    <Slide variant="white">
      <SlidePad center>
        <Tag variant="violet">A verdade</Tag>
        <SlideTitle>A culpa não é sua.</SlideTitle>
        <SlideBody maxWidth={560}>
          Na faculdade ninguém te ensinou a vender. Ninguém te ensinou a construir processos comerciais. Ninguém te ensinou a treinar uma equipe.
        </SlideBody>
        <HighlightBox>
          Você foi preparado para ser um <strong>excelente advogado</strong> — e aí jogaram você num mercado que exige que você seja também um{' '}
          <strong style={{ color: colors.violet }}>empresário</strong>.
        </HighlightBox>
        <Cols2 mt={20}>
          <Card>
            <CardTitle>O que te ensinaram</CardTitle>
            <CardBody>Técnica jurídica, doutrina, jurisprudência, ética profissional</CardBody>
          </Card>
          <Card accent>
            <CardTitle>O que o mercado exige</CardTitle>
            <CardBody>Geração de leads, qualificação, processo de vendas, gestão comercial</CardBody>
          </Card>
        </Cols2>
      </SlidePad>
      <SlideLogo />
    </Slide>
  )
}

// ─── Slide 5: Segredo 1 ───────────────────────────────────────────────────────
export function Slide05() {
  return (
    <Slide variant="dark">

      <SlidePad center>
        <Tag variant="white">Segredo 1 de 3</Tag>
        <SectionTitle>
          Advocacia é o setor<br />que mais tem a{' '}
          <span style={{ color: colors.violet }}>ganhar com processo</span>
        </SectionTitle>
        <BigQuote>
          &quot;O problema não era falta de lead — era o que acontecia depois que o lead chegava.&quot;
        </BigQuote>
        <p style={{ fontSize: 15, color: 'rgba(255,255,255,.6)', marginTop: 20, maxWidth: 520 }}>
          Escritório de direito trabalhista: de 3h/dia de triagem manual para 20 minutos — com ticket médio maior porque pararam de aceitar qualquer caso.
        </p>
      </SlidePad>
      <SlideLogo onDark />
    </Slide>
  )
}

// ─── Slide 6: Segredo 2 ───────────────────────────────────────────────────────
export function Slide06() {
  return (
    <Slide variant="white">
      <SlidePad center>
        <Tag variant="violet">Segredo 2 de 3</Tag>
        <SlideTitle>Você não precisa<br />aprender a vender.</SlideTitle>
        <SlideBody>Você precisa construir um sistema que vende por você.</SlideBody>
        <Cols2 mt={24}>
          <Card>
            <CardTitle><span style={{ color: colors.muted, fontWeight: 400 }}>Como advogado pensa</span></CardTitle>
            <div style={{ fontSize: 13, color: '#999', marginTop: 8, lineHeight: 1.6 }}>
              &quot;Tenho que virar vendedor&quot;<br />
              &quot;Não tenho perfil comercial&quot;<br />
              &quot;Isso não combina comigo&quot;
            </div>
          </Card>
          <Card accent>
            <CardTitle>Como funciona na prática</CardTitle>
            <CardBody>Processo + critérios + IA fazem a triagem antes de você entrar. Você só fala com quem já está qualificado.</CardBody>
          </Card>
        </Cols2>
        <HighlightBox>
          Assim como você tem <strong>modelos de petição</strong>, o processo comercial é um modelo que qualquer pessoa da sua equipe consegue operar.
        </HighlightBox>
      </SlidePad>
      <SlideLogo />
    </Slide>
  )
}

// ─── Slide 7: Segredo 3 ───────────────────────────────────────────────────────
export function Slide07() {
  return (
    <Slide variant="dark">

      <SlidePad center>
        <Tag variant="white">Segredo 3 de 3</Tag>
        <SectionTitle>
          O melhor momento é<br />
          <span style={{ color: colors.violet }}>exatamente agora.</span>
        </SectionTitle>
        <StepRow steps={[
          { num: '↑', title: 'Se você está ocupado, tem demanda', body: 'O problema não é falta de oportunidade.' },
          { num: '$', title: 'Cada lead não qualificado é dinheiro perdido', body: '1h com lead errado = 1 contrato bom que não fechou.' },
          { num: '✓', title: 'Você precisa de processo, não de equipe grande', body: 'IA faz o trabalho de cinco antes de qualquer humano entrar.' },
        ]} />
      </SlidePad>
      <SlideLogo onDark />
    </Slide>
  )
}

// ─── Slide 8: A Virada ────────────────────────────────────────────────────────
export function Slide08() {
  return (
    <Slide variant="white">
      <SlidePad center>
        <Tag variant="purple">A virada</Tag>
        <SlideTitle>Uma quinta-feira<br />à meia-noite.</SlideTitle>
        <SlideBody maxWidth={580}>
          Décimo WhatsApp do dia. Lead perguntou o preço, sumiu, nunca mais apareceu. Três horas gastas com pessoas que nunca iam fechar.
        </SlideBody>
        <BigQuote dark>
          &quot;O problema não era quantidade de lead. Era que eu não tinha nenhum filtro entre o lead e o meu tempo.&quot;
        </BigQuote>
        <HighlightBox>
          A solução foi estudar como empresas de fora do mercado jurídico estruturavam processo comercial — e aplicar a mesma lógica em escritórios.
        </HighlightBox>
      </SlidePad>
      <SlideLogo />
    </Slide>
  )
}

// ─── Slide 9: O que você recebe ───────────────────────────────────────────────
export function Slide09() {
  return (
    <Slide variant="dark">
      <SlidePad center>
        <Tag variant="white">O que você recebe</Tag>
        <SectionTitle size={34}>
          Tudo que você precisa<br />para{' '}
          <span style={{ color: colors.violet }}>implementar agora</span>
        </SectionTitle>
        <Cols2 mt={20}>
          <CardDark>
            <CardTitle dark>Sistema de aquisição</CardTitle>
            <CardBody dark>Processo completo de qualificação, triagem e fechamento — adaptado para sua área</CardBody>
          </CardDark>
          <CardDark>
            <CardTitle dark>Implementação acompanhada</CardTitle>
            <CardBody dark>Configuração junto com sua equipe — ninguém implementa sozinho</CardBody>
          </CardDark>
          <CardDark>
            <CardTitle dark>Playbooks + scripts</CardTitle>
            <CardBody dark>Templates de qualificação, proposta, follow-up com IA e criativos</CardBody>
          </CardDark>
          <CardDark>
            <CardTitle dark>Comunidade exclusiva</CardTitle>
            <CardBody dark>Grupo fechado de advogados + acesso direto durante a implementação</CardBody>
          </CardDark>
        </Cols2>
      </SlidePad>
      <SlideLogo onDark />
    </Slide>
  )
}

// ─── Slide 10: Diagnóstico ────────────────────────────────────────────────────
export function Slide10() {
  return (
    <Slide variant="white">
      <SlidePad center>
        <Tag variant="violet">Ponto de partida</Tag>
        <SlideTitle>Antes de tudo:<br />diagnóstico individual.</SlideTitle>
        <SlideBody>Antes de implementar qualquer peça do sistema, analisamos juntos o seu escritório.</SlideBody>
        <Cols3 mt={24}>
          <Card>
            <div style={{ textAlign: 'center' }}>
              <CardNum>01</CardNum>
              <CardTitle><div style={{ marginTop: 8 }}>Processo atual</div></CardTitle>
              <CardBody>Mapeamos o que existe hoje — gargalos, pontos de perda</CardBody>
            </div>
          </Card>
          <Card accent>
            <div style={{ textAlign: 'center' }}>
              <CardNum>02</CardNum>
              <CardTitle><div style={{ marginTop: 8 }}>3 maiores gargalos</div></CardTitle>
              <CardBody>Identificamos onde estão as maiores perdas de contrato</CardBody>
            </div>
          </Card>
          <Card>
            <div style={{ textAlign: 'center' }}>
              <CardNum>03</CardNum>
              <CardTitle><div style={{ marginTop: 8 }}>Plano de 30 dias</div></CardTitle>
              <CardBody>Um plano de ação personalizado para o seu caso</CardBody>
            </div>
          </Card>
        </Cols3>
        <HighlightBox>
          Essa sessão é o ponto de partida de tudo. É também a{' '}
          <strong style={{ color: colors.violet }}>sua aplicação para trabalhar com a Lexa</strong>.
        </HighlightBox>
      </SlidePad>
      <SlideLogo />
    </Slide>
  )
}

// ─── Slide 11: Para quem é ────────────────────────────────────────────────────
export function Slide11() {
  return (
    <Slide variant="dark">
      <SlidePad center>
        <Tag variant="white">Critério de seleção</Tag>
        <SectionTitle size={36}>
          Isso não é<br />para{' '}
          <span style={{ color: colors.violet }}>todo escritório.</span>
        </SectionTitle>
        <p style={{ fontSize: 16, color: 'rgba(255,255,255,.65)', marginTop: 12, maxWidth: 520 }}>
          Funciona para quem:
        </p>
        <CheckList dark items={[
          'Querem investir para ter volume de leads chegando',
          'Está disposto a estruturar um processo — mesmo que pequeno',
          'Entende que resultado exige implementação, não só conhecimento',
          'Quer crescer de forma previsível, sem depender de indicação',
        ]} />
      </SlidePad>
      <SlideLogo onDark />
    </Slide>
  )
}

// ─── Slide 12: Objeções Q&A ───────────────────────────────────────────────────
export function Slide12() {
  return (
    <Slide variant="white">
      <SlidePad center>
        <Tag variant="purple">Perguntas frequentes</Tag>
        <SlideTitle>O que costumam perguntar.</SlideTitle>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginTop: 20 }}>
          <ObjCard question='"Funciona para minha área?"' answer="Sim. O mecanismo é o mesmo — a linguagem e os critérios mudam para cada área." />
          <ObjCard question='"Não tenho equipe comercial."' answer="Você precisa de processo, não de headcount. A IA faz a triagem antes do humano entrar." />
          <ObjCard question='"Quanto tempo para ver resultado?"' answer="Quem tem volume de lead e falta processo: 2 a 4 semanas. O diagnóstico define o prazo real." />
          <ObjCard question='"Já tentei outras coisas."' answer="A maioria falhou porque não havia processo comercial do outro lado. É isso que resolvemos primeiro." />
        </div>
      </SlidePad>
      <SlideLogo />
    </Slide>
  )
}

// ─── Slide 13: Urgência ───────────────────────────────────────────────────────
export function Slide13() {
  return (
    <Slide variant="white">
      <SplitLayout>
        <SplitContent>
          <Tag variant="violet">Vagas limitadas</Tag>
          <SlideTitle>Capacidade real<br />por mês.</SlideTitle>
          <SlideBody>
            Cada diagnóstico exige preparação e atenção individual. Não é possível fazer isso bem com número ilimitado de escritórios.
          </SlideBody>
          <CheckList items={[
            'Vagas abertas apenas neste webinar',
            'Aplicação leva menos de 3 minutos',
          ]} />
        </SplitContent>
        <SplitAccent>
          <div style={{ textAlign: 'center', padding: '0 20px' }}>
            <div style={{ fontSize: 72, fontWeight: 800, color: 'white', lineHeight: 1 }}>8</div>
            <div style={{ fontSize: 13, color: 'rgba(255,255,255,.4)', marginTop: 8 }}>limitadas</div>
            <div style={{ marginTop: 28, fontSize: 13, color: 'rgba(255,255,255,.5)', lineHeight: 1.6 }}>
              O momento certo<br />para aplicar é agora.
            </div>
          </div>
        </SplitAccent>
      </SplitLayout>
      <SlideLogo />
    </Slide>
  )
}

// ─── Slide 14: CTA ────────────────────────────────────────────────────────────
export function Slide14() {
  return (
    <Slide variant="dark">
      <div style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        justifyContent: 'center', height: '100%', textAlign: 'center',
        padding: 40, position: 'relative', zIndex: 1,
      }}>
        <Tag variant="white">Próximo passo</Tag>
        <h2 style={{ fontSize: 40, fontWeight: 800, color: 'white', lineHeight: 1.15, letterSpacing: '-.02em' }}>
          Pronto para construir sua<br />
          <span style={{ color: colors.violet }}>máquina de contratos?</span>
        </h2>
        <p style={{ fontSize: 17, color: 'rgba(255,255,255,.65)', marginTop: 16, maxWidth: 500, lineHeight: 1.55 }}>
          Preencha a aplicação agora. Leva menos de 3 minutos. Se o seu perfil fizer sentido, entramos em contato para agendar seu diagnóstico.
        </p>
        <div style={{
          marginTop: 32, background: colors.violet, color: 'white',
          padding: '14px 36px', borderRadius: 50, fontSize: 16, fontWeight: 600,
          letterSpacing: '.01em', cursor: 'pointer',
        }}>
          Quero aplicar agora (link no chat e grupo) →
        </div>
      </div>
      <SlideLogo onDark />
    </Slide>
  )
}

// ─── Slide 15: Encerramento ───────────────────────────────────────────────────
export function Slide15() {
  return (
    <Slide variant="dark">
      <div style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        justifyContent: 'center', height: '100%', textAlign: 'center',
        padding: 40, position: 'relative', zIndex: 1,
      }}>
        <LexaLogo variant="white" size={32} />
        <div style={{ marginTop: 32 }}>
          <SectionTitle size={32}>Obrigado por estar aqui.</SectionTitle>
        </div>
        <p style={{ fontSize: 17, color: 'rgba(255,255,255,.6)', marginTop: 16, maxWidth: 440, lineHeight: 1.6 }}>
          O link de aplicação está na tela. Qualquer dúvida, nossa equipe está disponível.
        </p>
        <p style={{ fontSize: 14, color: 'rgba(255,255,255,.3)', marginTop: 40 }}>lexa.com.br</p>
      </div>
    </Slide>
  )
}

// ─── All slides export ────────────────────────────────────────────────────────
export const ALL_SLIDES = [
  Slide01, Slide02, Slide03, Slide04, Slide05,
  Slide06, Slide07, Slide08, Slide09, Slide10,
  Slide11, Slide12, Slide13, Slide14, Slide15,
]
