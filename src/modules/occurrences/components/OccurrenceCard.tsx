import React from 'react'
import { 
  GlassCard, 
  CardHeader, 
  CardIconWrapper, 
  CardTitleGroup, 
  CardTitle, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  DataRow 
} from '../style'
import { 
  Siren, 
  Lock, 
  Nfc, 
  VolumeX, 
  Hammer, 
  Eye, 
  User, 
  HelpCircle 
} from 'lucide-react'
import { formatType } from '@/shared/utils/occurrences'
import type { Occurrence } from '@/shared/types/domain'

interface OccurrenceCardProps {
  occurrence: Occurrence
  onSelect: (id: string) => void
  justCreated?: boolean
}

export const OccurrenceCard: React.FC<OccurrenceCardProps> = ({ occurrence, onSelect, justCreated }) => {
  const getIcon = (type: string) => {
    switch (type) {
      case 'solic-controle':
      case 'solic-tag':
      case 'TAG_REQUEST':
        return <Nfc size={20} strokeWidth={1.5} />
      case 'prob-controle':
      case 'prob-tag':
        return <Hammer size={20} strokeWidth={1.5} />
      case 'bloqueio-exclusao':
      case 'BLOQUEIO_EXCLUSAO':
        return <Lock size={20} strokeWidth={1.5} />
      case 'barulho':
      case 'BARULHO':
        return <VolumeX size={20} strokeWidth={1.5} />
      case 'chamado-tecnico':
      case 'MANUTENÇÃO':
        return <Hammer size={20} strokeWidth={1.5} />
      case 'imagens':
      case 'IMAGE_REQUEST':
        return <Eye size={20} strokeWidth={1.5} />
      case 'SEGURANÇA':
        return <Siren size={20} strokeWidth={1.5} />
      default:
        return <HelpCircle size={20} strokeWidth={1.5} />
    }
  }

  return (
    <GlassCard $status={occurrence.status} $justCreated={justCreated} onClick={() => onSelect(occurrence.id)}>
      <CardHeader>
        <CardTitleGroup>
          <CardIconWrapper>
            {getIcon(occurrence.type)}
          </CardIconWrapper>
          <CardTitle>{occurrence.reason || formatType(occurrence.type)}</CardTitle>
        </CardTitleGroup>
      </CardHeader>

      <CardContent>
        {occurrence.description && (
          <CardDescription title={occurrence.description}>
            {occurrence.description}
          </CardDescription>
        )}
      </CardContent>

      <CardFooter>
        <DataRow>
          <span className="label">Morador</span>
          <span className="value">
            <User size={12} style={{ marginRight: 4, verticalAlign: 'middle', opacity: 0.6 }} />
            {occurrence.resident}
          </span>
        </DataRow>
        <DataRow>
          <span className="label">Local</span>
          <span className="value">{occurrence.apartment ? `Apto ${occurrence.apartment}` : occurrence.condominium}</span>
        </DataRow>
        <DataRow>
          <span className="label">Data</span>
          <span className="value">{new Date(occurrence.createdAt).toLocaleDateString()}</span>
        </DataRow>
      </CardFooter>
    </GlassCard>
  )
}

export default OccurrenceCard
