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
}

export const OccurrenceCard: React.FC<OccurrenceCardProps> = ({ occurrence, onSelect }) => {
  const getIcon = (type: string) => {
    switch (type.toUpperCase()) {
      case 'SEGURANÇA':
        return <Siren size={20} strokeWidth={1.5} />
      case 'BLOQUEIO_EXCLUSAO':
        return <Lock size={20} strokeWidth={1.5} />
      case 'TAG_REQUEST':
        return <Nfc size={20} strokeWidth={1.5} />
      case 'BARULHO':
        return <VolumeX size={20} strokeWidth={1.5} />
      case 'MANUTENÇÃO':
        return <Hammer size={20} strokeWidth={1.5} />
      case 'IMAGE_REQUEST':
        return <Eye size={20} strokeWidth={1.5} />
      default:
        return <HelpCircle size={20} strokeWidth={1.5} />
    }
  }

  return (
    <GlassCard $status={occurrence.status} onClick={() => onSelect(occurrence.id)}>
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
