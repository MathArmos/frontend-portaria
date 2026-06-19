import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';
import { Mail, Lock, AlertCircle, Shield, Bell, Users, Eye } from 'lucide-react';
import { useAuthStore } from '@/store/auth';
import { Button, Input, InputWrapper, InputIcon } from '@/uikit';

/* ──────────────────────────── Component ──────────────────────────── */

export default function LoginPage() {
  const login = useAuthStore((s) => s.login);
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await login(email, password);
      navigate('/', { replace: true });
    } catch (err: unknown) {
      const status = (err as { response?: { status?: number } })?.response?.status;
      if (status === 401 || status === 403) {
        setError('E-mail ou senha incorretos.');
      } else if (status === 429) {
        setError('Muitas tentativas. Aguarde alguns minutos.');
      } else {
        setError('Erro ao conectar. Tente novamente.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Page data-theme="light">
      {/* ── Left: Art Panel ── */}
      <ArtPanel>
        {/* Decorative blobs */}
        <Blob $top="-80px" $left="-60px" $size="280px" $opacity={0.15} $delay="0s" />
        <Blob $top="60%" $left="70%" $size="200px" $opacity={0.1} $delay="2s" />
        <Blob $top="30%" $left="-20%" $size="160px" $opacity={0.08} $delay="4s" />

        {/* Floating shapes */}
        <FloatingDot
          $top="15%"
          $left="20%"
          $color="rgba(255,255,255,0.5)"
          $size="10px"
          $delay="0s"
        />
        <FloatingDot
          $top="25%"
          $left="75%"
          $color="rgba(251,191,36,0.7)"
          $size="12px"
          $delay="1s"
        />
        <FloatingDot $top="70%" $left="15%" $color="rgba(52,211,153,0.6)" $size="8px" $delay="2s" />
        <FloatingDot
          $top="80%"
          $left="80%"
          $color="rgba(255,255,255,0.35)"
          $size="14px"
          $delay="0.5s"
        />
        <FloatingDot $top="45%" $left="85%" $color="rgba(251,146,60,0.5)" $size="9px" $delay="3s" />
        <FloatingDot
          $top="55%"
          $left="10%"
          $color="rgba(167,139,250,0.5)"
          $size="11px"
          $delay="1.5s"
        />

        {/* Floating Cards */}
        <FloatingCardWrapper $top="12%" $left="8%" $delay="0s" $rotate="-6deg">
          <FloatingCard>
            <FloatingCardIcon $bg="rgba(52,211,153,0.15)" $color="#34d399">
              <Shield size={20} />
            </FloatingCardIcon>
            <FloatingCardContent>
              <FloatingCardTitle>Monitoramento 24h</FloatingCardTitle>
              <FloatingCardDesc>Vigilância contínua e automatizada</FloatingCardDesc>
            </FloatingCardContent>
          </FloatingCard>
        </FloatingCardWrapper>

        <FloatingCardWrapper $top="38%" $left="52%" $delay="1.2s" $rotate="4deg">
          <FloatingCard>
            <FloatingCardIcon $bg="rgba(251,191,36,0.15)" $color="#fbbf24">
              <Bell size={20} />
            </FloatingCardIcon>
            <FloatingCardContent>
              <FloatingCardTitle>Alertas em Tempo Real</FloatingCardTitle>
              <FloatingCardDesc>Notificações instantâneas</FloatingCardDesc>
            </FloatingCardContent>
          </FloatingCard>
        </FloatingCardWrapper>

        <FloatingCardWrapper $top="62%" $left="14%" $delay="2.4s" $rotate="-3deg">
          <FloatingCard>
            <FloatingCardIcon $bg="rgba(167,139,250,0.15)" $color="#a78bfa">
              <Users size={20} />
            </FloatingCardIcon>
            <FloatingCardContent>
              <FloatingCardTitle>Controle de Acesso</FloatingCardTitle>
              <FloatingCardDesc>Gestão inteligente de visitantes</FloatingCardDesc>
            </FloatingCardContent>
          </FloatingCard>
        </FloatingCardWrapper>

        {/* Bottom text */}
        <ArtContent>
          <ArtHeading>Portaria Virtual Inteligente</ArtHeading>
          <ArtSub>
            Segurança, controle e automação para o seu condomínio com tecnologia de ponta.
          </ArtSub>
        </ArtContent>
      </ArtPanel>

      {/* ── Right: Form Panel ── */}
      <FormPanel>
        <FormContainer>
          {/* Logo */}
          <LogoArea>
            <LogoMark>
              <svg viewBox="0 0 120 120" width="44" height="44" aria-hidden="true">
                <path
                  d="M 30 92 L 30 52 A 30 30 0 0 1 90 52 L 90 92"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="10"
                  strokeLinecap="square"
                />
                <circle cx="60" cy="62" r="6" fill="currentColor" />
              </svg>
            </LogoMark>
          </LogoArea>

          {/* Heading */}
          <HeaderArea>
            <Heading>Bem-vindo de volta!</Heading>
            <Subtitle>Acesse o painel de controle da sua portaria remota</Subtitle>
          </HeaderArea>

          {/* Form */}
          <Form onSubmit={handleSubmit}>
            <Field>
              <Label htmlFor="login-email">E-mail</Label>
              <InputWrapper>
                <InputIcon>
                  <Mail size={16} />
                </InputIcon>
                <Input
                  id="login-email"
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  $hasIcon
                  $size="lg"
                  required
                  autoComplete="email"
                />
              </InputWrapper>
            </Field>

            <Field>
              <LabelRow>
                <Label htmlFor="login-password">Senha</Label>
                <ForgotLink href="#">Esqueceu a senha?</ForgotLink>
              </LabelRow>
              <InputWrapper>
                <InputIcon>
                  <Lock size={16} />
                </InputIcon>
                <Input
                  id="login-password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  $hasIcon
                  $size="lg"
                  required
                  autoComplete="current-password"
                />
              </InputWrapper>
            </Field>

            {error && (
              <ErrorBox>
                <AlertCircle size={15} />
                <span>{error}</span>
              </ErrorBox>
            )}

            <Button type="submit" $size="lg" $fullWidth disabled={loading}>
              {loading ? 'Entrando…' : 'Entrar'}
            </Button>
          </Form>

          {/* Footer */}
          <FooterNote>
            <Eye size={14} />
            <span>Ambiente monitorado · Aetheris Guardian Agent</span>
          </FooterNote>
        </FormContainer>
      </FormPanel>
    </Page>
  );
}

/* ──────────────────────────── Animations ──────────────────────────── */

const float = keyframes`
  0%, 100% { transform: translateY(0); }
  50%      { transform: translateY(-14px); }
`;

const floatSlow = keyframes`
  0%, 100% { transform: translateY(0) scale(1); }
  50%      { transform: translateY(-8px) scale(1.05); }
`;

const shimmer = keyframes`
  0%   { opacity: 0.4; }
  50%  { opacity: 1; }
  100% { opacity: 0.4; }
`;

const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: translateY(0); }
`;

/* ──────────────────────────── Layout ──────────────────────────── */

const Page = styled.div`
  min-height: 100vh;
  display: flex;
  background: var(--color-surface);

  @media (max-width: 900px) {
    flex-direction: column;
  }
`;

/* ── Art Panel (Left) ── */

const ArtPanel = styled.div`
  position: relative;
  flex: 1;
  min-height: 100vh;
  background: linear-gradient(160deg, #3b5eed 0%, #4f46e5 40%, #6366f1 100%);
  overflow: hidden;
  display: flex;
  align-items: flex-end;
  padding: 56px;

  @media (max-width: 900px) {
    min-height: 340px;
    padding: 36px 28px;
  }
`;

const Blob = styled.div<{
  $top: string;
  $left: string;
  $size: string;
  $opacity: number;
  $delay: string;
}>`
  position: absolute;
  top: ${(p) => p.$top};
  left: ${(p) => p.$left};
  width: ${(p) => p.$size};
  height: ${(p) => p.$size};
  border-radius: 50%;
  background: rgba(255, 255, 255, ${(p) => p.$opacity});
  filter: blur(60px);
  animation: ${floatSlow} 8s ease-in-out ${(p) => p.$delay} infinite;
  pointer-events: none;
`;

const FloatingDot = styled.div<{
  $top: string;
  $left: string;
  $color: string;
  $size: string;
  $delay: string;
}>`
  position: absolute;
  top: ${(p) => p.$top};
  left: ${(p) => p.$left};
  width: ${(p) => p.$size};
  height: ${(p) => p.$size};
  border-radius: 50%;
  background: ${(p) => p.$color};
  animation: ${shimmer} 3s ease-in-out ${(p) => p.$delay} infinite;
  pointer-events: none;
`;

/* ── Floating Cards ── */

const FloatingCardWrapper = styled.div<{
  $top: string;
  $left: string;
  $delay: string;
  $rotate: string;
}>`
  position: absolute;
  top: ${(p) => p.$top};
  left: ${(p) => p.$left};
  transform: rotate(${(p) => p.$rotate});
  animation: ${float} 6s ease-in-out ${(p) => p.$delay} infinite;
  z-index: 2;

  @media (max-width: 900px) {
    display: none;
  }
`;

const FloatingCard = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  padding: 16px 20px;
  min-width: 240px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
`;

const FloatingCardIcon = styled.div<{ $bg: string; $color: string }>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: ${(p) => p.$bg};
  color: ${(p) => p.$color};
  flex-shrink: 0;
`;

const FloatingCardContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

const FloatingCardTitle = styled.span`
  font-family: 'Outfit', sans-serif;
  font-size: 13px;
  font-weight: 600;
  color: #ffffff;
`;

const FloatingCardDesc = styled.span`
  font-family: 'Outfit', sans-serif;
  font-size: 11px;
  color: rgba(255, 255, 255, 0.65);
`;

/* ── Art Bottom Text ── */

const ArtContent = styled.div`
  position: relative;
  z-index: 3;
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 400px;
  animation: ${fadeInUp} 0.8s ease-out;
`;

const ArtHeading = styled.h2`
  font-family: 'Outfit', sans-serif;
  font-size: 32px;
  font-weight: 700;
  color: #ffffff;
  margin: 0;
  line-height: 1.2;
  letter-spacing: -0.5px;

  @media (max-width: 900px) {
    font-size: 24px;
  }
`;

const ArtSub = styled.p`
  font-family: 'Outfit', sans-serif;
  font-size: 15px;
  color: rgba(255, 255, 255, 0.7);
  margin: 0;
  line-height: 1.6;

  @media (max-width: 900px) {
    font-size: 13px;
  }
`;

/* ── Form Panel (Right) ── */

const FormPanel = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 48px 32px;
  background: var(--color-surface);
  min-height: 100vh;

  @media (max-width: 900px) {
    min-height: auto;
    padding: 40px 24px;
  }
`;

const FormContainer = styled.div`
  width: 100%;
  max-width: 400px;
  display: flex;
  flex-direction: column;
  gap: 32px;
  animation: ${fadeInUp} 0.6s ease-out;
`;

const LogoArea = styled.div`
  display: flex;
  justify-content: center;
`;

const LogoMark = styled.div`
  color: var(--color-primary);
  display: flex;
`;

const HeaderArea = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  text-align: center;
`;

const Heading = styled.h1`
  font-family: 'Outfit', sans-serif;
  font-size: 28px;
  font-weight: 700;
  color: var(--color-text);
  margin: 0;
  letter-spacing: -0.3px;
`;

const Subtitle = styled.p`
  font-family: 'Outfit', sans-serif;
  font-size: 14px;
  color: var(--color-text-muted);
  margin: 0;
  line-height: 1.5;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const LabelRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Label = styled.label`
  font-family: 'Outfit', sans-serif;
  font-size: 13px;
  font-weight: 500;
  color: var(--color-text-muted);
`;

const ForgotLink = styled.a`
  font-family: 'Outfit', sans-serif;
  font-size: 12px;
  font-weight: 500;
  color: var(--color-primary);
  text-decoration: none;
  transition: opacity 0.2s ease;

  &:hover {
    opacity: 0.8;
  }
`;

const ErrorBox = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  border-radius: var(--radius-sm);
  background: rgba(239, 68, 68, 0.08);
  color: var(--color-danger);
  font-family: 'Outfit', sans-serif;
  font-size: 13px;
`;

const FooterNote = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-family: 'Outfit', sans-serif;
  font-size: 12px;
  color: var(--color-text-subtle);
  margin-top: 8px;
`;
